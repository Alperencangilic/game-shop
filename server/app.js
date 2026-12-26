//This is Back-end.
const express = require('express');
const app = express();
const cors = require('cors');
const dotenv = require('dotenv');
dotenv.config();

//connect with dbService.js
const dbService = require('./dbService');

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

//sending data to front-end
function sendResult(response, result) {
    result
        .then(data => {
            if (data && data.error) {
                response.json({ error: data.error });
            } else {
                response.json({ data: data });
            }
        })
        .catch(err => {
            console.log(err.message);
            response.json({ error: 'Database error, please try again' });
        });
}

//USERS

//register
app.post('/register', (request, response) => {
    const { name, email, password } = request.body;
    if (!name || !email || !password) {
        return response.json({ error: 'Please fill all fields' });
    }
    const db = dbService.getDbServiceInstance();
    sendResult(response, db.registerUser(name, email, password));
});

//login
app.post('/login', (request, response) => {
    const { email, password } = request.body;
    if (!email || !password) {
        return response.json({ error: 'Please fill all fields' });
    }
    const db = dbService.getDbServiceInstance();
    sendResult(response, db.loginUser(email, password));
});

//GAMES

//read all games
app.get('/getAllGames', (request, response) => {
    const db = dbService.getDbServiceInstance();
    sendResult(response, db.getAllGames());
});

//read one game
app.get('/getGame/:id', (request, response) => {
    const { id } = request.params;
    const db = dbService.getDbServiceInstance();
    sendResult(response, db.getGameById(id));
});

//create game
app.post('/insertGame', (request, response) => {
    const { userId, game } = request.body;
    const db = dbService.getDbServiceInstance();
    sendResult(response, db.insertNewGame(userId, game || {}));
});

//update price and stock
app.patch('/updateGame', (request, response) => {
    const { userId, id, price, stock } = request.body;
    const db = dbService.getDbServiceInstance();
    sendResult(response, db.updateGame(userId, id, price, stock));
});

//delete game
app.delete('/deleteGame/:id/:userId', (request, response) => {
    const { id, userId } = request.params;
    const db = dbService.getDbServiceInstance();
    sendResult(response, db.deleteGameById(userId, id));
});

//PURCHASE

//buy game
app.post('/buyGame', (request, response) => {
    const { userId, gameId, coupon } = request.body;
    const db = dbService.getDbServiceInstance();
    sendResult(response, db.buyGame(userId, gameId, coupon));
});

//purchased games
app.get('/getLibrary/:userId', (request, response) => {
    const { userId } = request.params;
    const db = dbService.getDbServiceInstance();
    sendResult(response, db.getLibrary(userId));
});

//DOWNLOADS

//download game
app.post('/insertDownload', (request, response) => {
    const { userId, gameId } = request.body;
    const db = dbService.getDbServiceInstance();
    sendResult(response, db.insertDownload(userId, gameId));
});

//download history
app.get('/getDownloads/:userId', (request, response) => {
    const { userId } = request.params;
    const db = dbService.getDbServiceInstance();
    sendResult(response, db.getDownloads(userId));
});

//PROMOTIONS

//read promotions
app.get('/getAllPromotions', (request, response) => {
    const db = dbService.getDbServiceInstance();
    sendResult(response, db.getAllPromotions());
});

//create promotion
app.post('/insertPromotion', (request, response) => {
    const { userId, title, gameId, discount, endDate } = request.body;
    const db = dbService.getDbServiceInstance();
    sendResult(response, db.insertPromotion(userId, title, gameId, discount, endDate));
});

//delete promotion
app.delete('/deletePromotion/:id/:userId', (request, response) => {
    const { id, userId } = request.params;
    const db = dbService.getDbServiceInstance();
    sendResult(response, db.deletePromotionById(userId, id));
});

//REPORTS

//best-selling report
app.get('/getReports/:userId', (request, response) => {
    const { userId } = request.params;
    const db = dbService.getDbServiceInstance();
    sendResult(response, db.getReports(userId));
});

app.listen(process.env.PORT, () => console.log('app is running on port ' + process.env.PORT));
