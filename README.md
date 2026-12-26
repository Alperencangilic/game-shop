# Game Shop – Digital Game Purchase Management System

CENG 475 term project (Project 5). Game Shop is a web store for digital games. Customers browse the game
catalog, buy games and download them immediately. The admin adds games, updates prices and stock, manages
promotions and sees the best-selling report.

The project uses only the topics of the course: React components, props, state, events, forms, lists,
`useEffect` and `axios` on the front-end; Node.js, Express and MySQL (`app.js` + `dbService.js`) on the back-end.

**Team**

| Student number | Name | Responsible for |
|----------------|------|-----------------|
| 210201008 | Alperen Çangılıç | Database (`database.sql`), back-end (`app.js`, `dbService.js`), `api.js`, admin game table (`GameTable.js`, `GameRow.js`), best-selling report (`Reports.js`) |
| 220205051 | Azra İdiz | React side: app flow (`App.js`, `index.js`), sign up / sign in (`Login.js`, `Register.js`), game list, search and filter logic (`GameList.js`), game page and purchase (`GameDetail.js`), library, downloads and recommendations (`Library.js`, `Downloads.js`, `Recommendations.js`), promotions (`Promotions.js`) |
| 240201010 | Sudenaz Balcı | HTML/CSS design (`index.html`, all `.css` files), menu (`Header.js`), `Card.js`, game card, price and stock (`GameItem.js`, `GamePrice.js`, `StockInfo.js`), system requirements (`Requirements.js`), search box and filters (`GamesFilter.js`), add game form (`GameForm.js`), admin panel menu (`AdminPanel.js`) |

---

## 1. How to run

Requirements: **Node.js** (18 or newer), **MySQL 8** with MySQL Workbench, and **Chrome or Edge**.

### Step 1 – Database

Open MySQL Workbench, open `database.sql` (File > Open SQL Script) and run it (lightning button).
It creates the `gameshop` database, the tables and the demo data (26 real games, 16 game codes, 5 users,
demo orders and promotions). Running it again resets all data.

### Step 2 – Back-end (port 5000)

```bash
cd server
npm install
```

Copy `server/.env.example` to `server/.env` and write your MySQL password:

```
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=gameshop
DB_PORT=3306
```

```bash
npm start
```

The console shows `app is running on port 5000` and `gameshop db in MySQL is connected`.

### Step 3 – Front-end (port 3000)

Open a second terminal:

```bash
cd client
npm install
npm start
```

The store opens at **http://localhost:3000**.

### Demo accounts

The login page has two buttons that fill these in.

| Role     | Email                     | Password    |
|----------|---------------------------|-------------|
| Customer | customer@gameshop.local   | customer123 |
| Admin    | admin@gameshop.local      | admin123    |

`elif@`, `mert@` and `selin@gameshop.local` are also customers (password `customer123`).

---

## 2. Features

| Project requirement | Where |
|---------------------|-------|
| **Game catalog** – games with prices, genres and system requirements | Store page: search by name, filter by type and genre. Details page: description, price, stock and the minimum system requirements table. |
| **Purchase system** – buy and download immediately, real-time inventory | "Buy now" saves the order, decreases the stock and shows the license key with a "Download now" button. The store reloads the stock every 5 seconds. |
| **User accounts** – purchased games, download history, recommendations | My Library page: purchased games with license keys, download history table, and games recommended from the genres the user owns. |
| **Admin panel** – add games, update prices, promotions, best-selling report | Admin Panel page: games table (edit price and stock, delete), add game form, promotions (add / delete), best-selling report with totals and a bar chart. |

Games are bought once. Game codes (Valorant Points, LoL RP, PUBG UC, V-Bucks, Steam Wallet...) can be bought
again and again.

**Coupon code:** on the game page the customer can write the coupon `STUDENT10` before buying and gets 10% off
(after the promotion price). A wrong code shows "This coupon code is not valid".

### Roles

| Role     | Can do |
|----------|--------|
| Guest    | Browse the catalog and game pages. Must log in to buy. |
| Customer | Buy games and codes, download, see My Library. |
| Admin    | Everything in the Admin Panel. Cannot buy games. |

The menu shows only the pages of the user's role. The server also checks the role in the database before
every admin action (`isAdmin` in `dbService.js`), so a customer cannot add, edit or delete games.

### Warnings

- Form checks with messages: empty fields, short name, wrong email format, short password, passwords do not match, price/stock/discount values, past end date.
- Messages from the server: wrong email or password, email already registered, already owned game, out of stock, sold game cannot be deleted, only admin can do this, coupon code is not valid.
- `window.confirm` before buying and deleting, success messages after every action.
- Stock warnings on cards: "Only 3 left!" and "Out of stock".
- "Server is not running" when the back-end is closed.

---

## 3. Database

| Table        | Columns |
|--------------|---------|
| `users`      | id, name, email, password, role (customer / admin), dateEntered |
| `games`      | id, name, type (game / epin), genre, developer, releaseYear, price, stock, image, description, os, cpu, gpu, ram, storage |
| `promotions` | id, title, gameId, discount (%), endDate |
| `orders`     | id, userId, gameId, price, licenseKey, dateEntered |
| `downloads`  | id, userId, gameId, dateEntered |

A promotion is active until its end date; the biggest active discount of a game is used.

### API (server/app.js)

| Method | Route | Does |
|--------|-------|------|
| POST   | `/register` | sign up (new customer) |
| POST   | `/login` | sign in |
| GET    | `/getAllGames` | all games with active discount |
| GET    | `/getGame/:id` | one game |
| POST   | `/insertGame` | add game (admin) |
| PATCH  | `/updateGame` | update price and stock (admin) |
| DELETE | `/deleteGame/:id/:userId` | delete game (admin) |
| POST   | `/buyGame` | buy a game (with optional coupon code) |
| GET    | `/getLibrary/:userId` | purchased games |
| POST   | `/insertDownload` | save a download |
| GET    | `/getDownloads/:userId` | download history |
| GET    | `/getAllPromotions` | promotions |
| POST   | `/insertPromotion` | add promotion (admin) |
| DELETE | `/deletePromotion/:id/:userId` | delete promotion (admin) |
| GET    | `/getReports/:userId` | best-selling report (admin) |

Every route answers `{ data: ... }` or `{ error: "message" }`.

---

## 4. Project structure

```
database.sql                 creates the database, tables and demo data
server/
  app.js                     Express routes
  dbService.js               MySQL connection and queries (DbService class)
  .env.example               database settings
client/
  public/index.html
  public/images/             game pictures
  src/
    index.js                 starts React
    App.js                   user and page state, shows the pages
    api.js                   axios with the server address
    components/
      UI/Card.js             white box used by many components
      Header/Header.js       menu by role
      Games/GameList.js      catalog, search and filters
      Games/GamesFilter.js   search box and select boxes
      Games/GameItem.js      one game card
      Games/GamePrice.js     price with discount
      Games/StockInfo.js     stock warning
      Games/GameDetail.js    game page, buy and download
      Games/Requirements.js  system requirements table
      Auth/Login.js          sign in form
      Auth/Register.js       sign up form with checks
      Library/Library.js     purchased games
      Library/Downloads.js   download history
      Library/Recommendations.js  recommended games
      Admin/AdminPanel.js    admin menu
      Admin/GameTable.js     games table
      Admin/GameRow.js       one row with edit / save
      Admin/GameForm.js      add game form
      Admin/Promotions.js    promotions form and table
      Admin/Reports.js       best-selling report
```

Game facts (price, developer, year, requirements, pictures) come from the Steam store; descriptions are our own.
