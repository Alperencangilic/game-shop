//This is Database part.
const mysql = require('mysql2');
const dotenv = require('dotenv');
dotenv.config();

let instance = null; //globally

//connect with MySQL
const connection = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: process.env.DB_PORT,
    decimalNumbers: true, //prices as number
    allowPublicKeyRetrieval: true //MySQL 8 password login
});

connection.connect((err) => {
    if (err) {
        console.log(err.message);
    } else {
        console.log('gameshop db in MySQL is connected');
    }
});

//sending query to database
function runQuery(query, values) {
    return new Promise((resolve, reject) => {
        connection.query(query, values, (err, results) => {
            if (err) reject(new Error(err.message));
            resolve(results);
        });
    });
}

//random license key like GS-AB12C-3DE45
function createLicenseKey() {
    const part1 = Math.random().toString(36).substring(2, 7).toUpperCase();
    const part2 = Math.random().toString(36).substring(2, 7).toUpperCase();
    return 'GS-' + part1 + '-' + part2;
}

//games with active promotion
const GAME_QUERY = "SELECT games.*, (SELECT MAX(discount) FROM promotions WHERE promotions.gameId = games.id AND promotions.endDate >= CURDATE()) AS discount FROM games";

//coupon code for 10% off
const COUPON_CODE = 'STUDENT10';
const COUPON_DISCOUNT = 10;

class DbService {
    static getDbServiceInstance() {
        return instance ? instance : new DbService();
    }

    //USERS

    //sign up
    async registerUser(name, email, password) {
        //check email
        const users = await runQuery("SELECT id FROM users WHERE email = ?;", [email]);
        if (users.length > 0) {
            return { error: 'This email is already registered' };
        }
        const dateEntered = new Date();
        const result = await runQuery(
            "INSERT INTO users (name, email, password, role, dateEntered) VALUES (?,?,?,?,?);",
            [name, email, password, 'customer', dateEntered]
        );
        return {
            id: result.insertId,
            name: name,
            email: email,
            role: 'customer'
        };
    }

    //sign in
    async loginUser(email, password) {
        const users = await runQuery(
            "SELECT id, name, email, role FROM users WHERE email = ? AND password = ?;",
            [email, password]
        );
        if (users.length === 0) {
            return { error: 'Wrong email or password' };
        }
        return users[0];
    }

    //role of user
    async getUserRole(userId) {
        const users = await runQuery("SELECT role FROM users WHERE id = ?;", [userId]);
        if (users.length === 0) return null;
        return users[0].role;
    }

    //admin check
    async isAdmin(userId) {
        const role = await this.getUserRole(userId);
        return role === 'admin';
    }

    //GAMES

    //get all games
    async getAllGames() {
        return await runQuery(GAME_QUERY + " ORDER BY games.id;", []);
    }

    //get one game
    async getGameById(id) {
        const games = await runQuery(GAME_QUERY + " WHERE games.id = ?;", [id]);
        if (games.length === 0) {
            return { error: 'Game not found' };
        }
        return games[0];
    }

    //add new game (admin)
    async insertNewGame(userId, game) {
        const admin = await this.isAdmin(userId);
        if (!admin) return { error: 'Only admin can add games' };

        //check fields
        if (!game.name || !game.genre) return { error: 'Name and genre are required' };
        if (!(Number(game.price) > 0)) return { error: 'Price must be greater than 0' };
        if (!(Number(game.stock) >= 0)) return { error: 'Stock cannot be negative' };

        const result = await runQuery(
            "INSERT INTO games (name, type, genre, developer, releaseYear, price, stock, image, description, os, cpu, gpu, ram, storage) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?);",
            [game.name, game.type === 'epin' ? 'epin' : 'game', game.genre, game.developer, game.releaseYear || null, game.price, game.stock,
                game.image, game.description, game.os, game.cpu, game.gpu, game.ram, game.storage]
        );
        return { id: result.insertId, name: game.name };
    }

    //update price and stock (admin)
    async updateGame(userId, id, price, stock) {
        const admin = await this.isAdmin(userId);
        if (!admin) return { error: 'Only admin can update games' };

        if (!(Number(price) > 0)) return { error: 'Price must be greater than 0' };
        if (!(Number(stock) >= 0)) return { error: 'Stock cannot be negative' };

        const result = await runQuery("UPDATE games SET price = ?, stock = ? WHERE id = ?;", [price, stock, id]);
        return { updated: result.affectedRows === 1 };
    }

    //delete game (admin)
    async deleteGameById(userId, id) {
        const admin = await this.isAdmin(userId);
        if (!admin) return { error: 'Only admin can delete games' };

        //sold games stay for reports
        const orders = await runQuery("SELECT COUNT(*) AS total FROM orders WHERE gameId = ?;", [id]);
        if (orders[0].total > 0) {
            return { error: 'This game was sold before, it cannot be deleted. Set its stock to 0 instead.' };
        }
        const result = await runQuery("DELETE FROM games WHERE id = ?;", [id]);
        return { deleted: result.affectedRows === 1 };
    }

    //PURCHASE

    //buy game
    async buyGame(userId, gameId, coupon) {
        const role = await this.getUserRole(userId);
        if (role !== 'customer') return { error: 'Please login as a customer to buy games' };

        const game = await this.getGameById(gameId);
        if (game.error) return game;
        if (game.stock <= 0) return { error: 'Sorry, this game is out of stock' };

        //a game can be bought only once
        if (game.type === 'game') {
            const owned = await runQuery("SELECT id FROM orders WHERE userId = ? AND gameId = ?;", [userId, gameId]);
            if (owned.length > 0) return { error: 'You already own this game. You can download it from My Library.' };
        }

        //checking coupon code
        let couponDiscount = 0;
        if (coupon) {
            if (coupon.toUpperCase() !== COUPON_CODE) return { error: 'This coupon code is not valid' };
            couponDiscount = COUPON_DISCOUNT;
        }

        //price after promotion
        const discount = game.discount ? game.discount : 0;
        let price = Math.round(game.price * (100 - discount)) / 100;
        //price after coupon
        price = Math.round(price * (100 - couponDiscount)) / 100;

        //decrease stock
        const update = await runQuery("UPDATE games SET stock = stock - 1 WHERE id = ? AND stock > 0;", [gameId]);
        if (update.affectedRows === 0) return { error: 'Sorry, this game is out of stock' };

        //save order
        const licenseKey = createLicenseKey();
        const dateEntered = new Date();
        const result = await runQuery(
            "INSERT INTO orders (userId, gameId, price, licenseKey, dateEntered) VALUES (?,?,?,?,?);",
            [userId, gameId, price, licenseKey, dateEntered]
        );
        return {
            id: result.insertId,
            gameId: game.id,
            name: game.name,
            type: game.type,
            price: price,
            licenseKey: licenseKey,
            dateEntered: dateEntered
        };
    }

    //purchased games of user
    async getLibrary(userId) {
        return await runQuery(
            "SELECT orders.id, orders.gameId, orders.price, orders.licenseKey, orders.dateEntered, games.name, games.type, games.genre, games.image FROM orders JOIN games ON games.id = orders.gameId WHERE orders.userId = ? ORDER BY orders.id DESC;",
            [userId]
        );
    }

    //DOWNLOADS

    //save download
    async insertDownload(userId, gameId) {
        const owned = await runQuery("SELECT id FROM orders WHERE userId = ? AND gameId = ?;", [userId, gameId]);
        if (owned.length === 0) return { error: 'You must buy this game before downloading' };

        const dateEntered = new Date();
        const result = await runQuery(
            "INSERT INTO downloads (userId, gameId, dateEntered) VALUES (?,?,?);",
            [userId, gameId, dateEntered]
        );
        return { id: result.insertId, gameId: gameId, dateEntered: dateEntered };
    }

    //download history
    async getDownloads(userId) {
        return await runQuery(
            "SELECT downloads.id, downloads.dateEntered, games.name FROM downloads JOIN games ON games.id = downloads.gameId WHERE downloads.userId = ? ORDER BY downloads.id DESC;",
            [userId]
        );
    }

    //PROMOTIONS

    //get all promotions
    async getAllPromotions() {
        return await runQuery(
            "SELECT promotions.*, games.name AS gameName, (promotions.endDate >= CURDATE()) AS active FROM promotions JOIN games ON games.id = promotions.gameId ORDER BY promotions.endDate;",
            []
        );
    }

    //add promotion (admin)
    async insertPromotion(userId, title, gameId, discount, endDate) {
        const admin = await this.isAdmin(userId);
        if (!admin) return { error: 'Only admin can add promotions' };

        if (!title || !gameId || !endDate) return { error: 'Please fill all fields' };
        if (!(Number(discount) >= 1 && Number(discount) <= 90)) return { error: 'Discount must be between 1 and 90' };

        const result = await runQuery(
            "INSERT INTO promotions (title, gameId, discount, endDate) VALUES (?,?,?,?);",
            [title, gameId, discount, endDate]
        );
        return { id: result.insertId, title: title };
    }

    //delete promotion (admin)
    async deletePromotionById(userId, id) {
        const admin = await this.isAdmin(userId);
        if (!admin) return { error: 'Only admin can delete promotions' };

        const result = await runQuery("DELETE FROM promotions WHERE id = ?;", [id]);
        return { deleted: result.affectedRows === 1 };
    }

    //REPORTS

    //best-selling games and totals (admin)
    async getReports(userId) {
        const admin = await this.isAdmin(userId);
        if (!admin) return { error: 'Only admin can see reports' };

        const bestSellers = await runQuery(
            "SELECT games.name, games.genre, COUNT(orders.id) AS sold, SUM(orders.price) AS revenue FROM orders JOIN games ON games.id = orders.gameId GROUP BY games.id, games.name, games.genre ORDER BY sold DESC, revenue DESC LIMIT 10;",
            []
        );
        const totals = await runQuery("SELECT COUNT(*) AS totalOrders, SUM(price) AS totalRevenue FROM orders;", []);
        const customers = await runQuery("SELECT COUNT(*) AS totalCustomers FROM users WHERE role = 'customer';", []);

        return {
            bestSellers: bestSellers,
            totalOrders: totals[0].totalOrders,
            totalRevenue: totals[0].totalRevenue || 0,
            totalCustomers: customers[0].totalCustomers
        };
    }
}

module.exports = DbService;
