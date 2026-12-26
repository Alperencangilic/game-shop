-- Game Shop database
-- Run this file in MySQL Workbench (File > Open SQL Script > Execute)

-- Creating Database
DROP DATABASE IF EXISTS gameshop;
CREATE DATABASE gameshop;
USE gameshop;

-- Creating users table
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) NOT NULL UNIQUE,
  password VARCHAR(100) NOT NULL,
  role VARCHAR(20) NOT NULL DEFAULT 'customer',
  dateEntered DATETIME
);

-- Creating games table
CREATE TABLE games (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  type VARCHAR(10) NOT NULL DEFAULT 'game',
  genre VARCHAR(50) NOT NULL,
  developer VARCHAR(100),
  releaseYear INT,
  price DECIMAL(10,2) NOT NULL,
  stock INT NOT NULL DEFAULT 0,
  image VARCHAR(255),
  description TEXT,
  os VARCHAR(100),
  cpu VARCHAR(150),
  gpu VARCHAR(150),
  ram VARCHAR(20),
  storage VARCHAR(20)
);

-- Creating promotions table
CREATE TABLE promotions (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(100) NOT NULL,
  gameId INT NOT NULL,
  discount INT NOT NULL,
  endDate DATE NOT NULL,
  FOREIGN KEY (gameId) REFERENCES games(id) ON DELETE CASCADE
);

-- Creating orders table (purchased games)
CREATE TABLE orders (
  id INT AUTO_INCREMENT PRIMARY KEY,
  userId INT NOT NULL,
  gameId INT NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  licenseKey VARCHAR(30) NOT NULL,
  dateEntered DATETIME,
  FOREIGN KEY (userId) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (gameId) REFERENCES games(id)
);

-- Creating downloads table (download history)
CREATE TABLE downloads (
  id INT AUTO_INCREMENT PRIMARY KEY,
  userId INT NOT NULL,
  gameId INT NOT NULL,
  dateEntered DATETIME,
  FOREIGN KEY (userId) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (gameId) REFERENCES games(id)
);

-- Demo users
INSERT INTO users (name, email, password, role, dateEntered) VALUES
('Ada Yildiz', 'admin@gameshop.local', 'admin123', 'admin', NOW()),
('Deniz Kaya', 'customer@gameshop.local', 'customer123', 'customer', NOW()),
('Elif Demir', 'elif@gameshop.local', 'customer123', 'customer', NOW()),
('Mert Aydin', 'mert@gameshop.local', 'customer123', 'customer', NOW()),
('Selin Acar', 'selin@gameshop.local', 'customer123', 'customer', NOW());

-- Games and game codes
INSERT INTO games (name, type, genre, developer, releaseYear, price, stock, image, description, os, cpu, gpu, ram, storage) VALUES
('Grand Theft Auto V Enhanced', 'game', 'Action', 'Rockstar North', 2025, 44.99, 40, '/images/grand-theft-auto-v-enhanced.jpg', 'Open-world crime game set in Los Santos. Follow three criminals through a story full of heists, or play GTA Online with friends.', 'Windows 10 (latest service pack)', 'Intel Core i7-4770 | AMD FX-9590', 'NVIDIA GeForce GTX 1630 (4GB VRAM) | AMD Radeon RX 6400 (4GB VRAM)', '8 GB', '105 GB'),
('Red Dead Redemption 2', 'game', 'Adventure', 'Rockstar Games', 2019, 59.99, 30, '/images/red-dead-redemption-2.jpg', 'Arthur Morgan and the Van der Linde gang try to survive at the end of the Wild West era. Huge open world and a long story.', 'Windows 10 - 64-bit', 'Intel Core i5-2500K / AMD FX-6300', 'Nvidia GeForce GTX 770 2GB / AMD Radeon R9 280 3GB', '8 GB', '150 GB'),
('ELDEN RING', 'game', 'RPG', 'FromSoftware, Inc.', 2022, 59.99, 4, '/images/elden-ring.jpg', 'Action RPG by FromSoftware set in the Lands Between. Explore an open world, fight hard bosses and build your own character.', 'Windows 10', 'INTEL CORE I5-8400 or AMD RYZEN 3 3300X', 'NVIDIA GEFORCE GTX 1060 3 GB or AMD RADEON RX 580 4 GB', '12 GB', '60 GB'),
('Cyberpunk 2077', 'game', 'RPG', 'CD PROJEKT RED', 2020, 59.99, 25, '/images/cyberpunk-2077.jpg', 'Open-world RPG in Night City. Play as V, a mercenary with a dangerous implant, and decide how the story ends.', '64-bit Windows 10', 'Core i7-6700 or Ryzen 5 1600', 'GeForce GTX 1060 6GB or Radeon RX 580 8GB or Arc A380', '12 GB', '70 GB'),
('The Witcher 3: Wild Hunt', 'game', 'RPG', 'CD PROJEKT RED', 2015, 49.99, 35, '/images/the-witcher-3-wild-hunt.jpg', 'Play as monster hunter Geralt of Rivia and search for Ciri in a big fantasy world. Includes the next-gen update.', '64-bit Windows 11', 'Core i5-8400 / Ryzen 5 2600', 'GeForce GTX 1660 / Radeon RX 5500 XT 8GB / Arc A580', '12 GB', '50 GB'),
('Baldur''s Gate 3', 'game', 'RPG', 'Larian Studios', 2023, 59.99, 20, '/images/baldur-s-gate-3.jpg', 'Story-heavy party RPG based on Dungeons & Dragons. Turn-based combat, lots of choices and co-op for up to 4 players.', 'Windows 10 64-bit', 'Intel I5 4690 / AMD FX 8350 / Snapdragon X Elite', 'Nvidia GTX 970 / RX 480 / Intel Arc A380 / Qualcomm Adreno X1 (4GB+ of VRAM)', '8 GB', '150 GB'),
('Hogwarts Legacy', 'game', 'Adventure', 'Avalanche Software', 2023, 59.99, 28, '/images/hogwarts-legacy.jpg', 'Open-world adventure in the wizarding world of the 1800s. Attend classes at Hogwarts, learn spells and explore the castle.', '64-bit Windows 10', 'Intel Core i5-6600 (3.3Ghz) or AMD Ryzen 5 1400 (3.2Ghz)', 'NVIDIA GeForce GTX 960 4GB or AMD Radeon RX 470 4GB', '16 GB', '85 GB'),
('Forza Horizon 5', 'game', 'Racing', 'Playground Games', 2021, 59.99, 22, '/images/forza-horizon-5.jpg', 'Open-world racing in Mexico with hundreds of cars. Race alone or online and join seasonal festival events.', 'Windows 10 version 18362.0 or higher', 'Intel i5-4460 or AMD Ryzen 3 1200', 'NVidia GTX 970, AMD RX 470, OR Intel Arc A380', '8 GB', '110 GB'),
('EA SPORTS FC 26', 'game', 'Sports', 'EA Canada, EA Romania', 2025, 69.99, 50, '/images/ea-sports-fc-26.jpg', 'Football game with real clubs, leagues and players. Includes Career Mode, Ultimate Team and online matches.', 'Windows 10/11 - 64-Bit (Latest Update).', 'AMD Ryzen 5 1600 or Intel Core i5 6600k', 'AMD RX 570 or Nvidia GTX 1050 Ti', '8 GB', '100 GB'),
('Stardew Valley', 'game', 'Simulation', 'ConcernedApe', 2016, 14.99, 60, '/images/stardew-valley.jpg', 'Farming life sim. Grow crops, raise animals, go fishing and make friends in a small town. Supports co-op.', 'Windows Vista or greater', '2 Ghz', '256 mb video memory, shader model 3.0+', '2 GB', '1 GB'),
('Hollow Knight', 'game', 'Indie', 'Team Cherry', 2017, 14.99, 45, '/images/hollow-knight.jpg', 'Hand-drawn 2D action adventure in a ruined underground kingdom of insects, with tough boss fights.', 'Windows 10 version 21H1 (build 19043) or newer', 'Intel Core i3-3240, AMD FX-4300', 'GeForce GTX 560 Ti (1GB), Radeon HD 7750 (1GB)', '4 GB', '9 GB'),
('Terraria', 'game', 'Indie', 'Re-Logic', 2011, 9.99, 80, '/images/terraria.jpg', '2D sandbox game about digging, building and fighting. Craft items and beat bosses alone or with friends.', 'Windows 7 / 8 / 10', 'Dual core 2.0 GHz', '128 MB video memory, Shader Model 2.0+', '3 GB', '1 GB'),
('It Takes Two', 'game', 'Adventure', 'Hazelight Studios', 2021, 39.99, 18, '/images/it-takes-two.jpg', 'Co-op only adventure for two players with new mechanics in every level. A friend can join for free with Friend''s Pass.', 'Windows 8.1 64-bit or Windows 10 64-bit', 'Intel Core i3-2100T or AMD FX 6100', 'Nvidia GeForce GTX 660 or AMD R7 260x', '8 GB', '50 GB'),
('Euro Truck Simulator 2', 'game', 'Simulation', 'SCS Software', 2012, 19.99, 55, '/images/euro-truck-simulator-2.jpg', 'Drive trucks across Europe, deliver cargo and grow your own transport company.', 'Windows 10 64-bit', 'Intel Core i5-6400 or AMD Ryzen 3 1200 or similar', 'NVIDIA GeForce GTX 660 or AMD Radeon RX 460 or Intel HD 630 (2GB VRAM)', '8 GB', '25 GB'),
('Rust', 'game', 'Survival', 'Facepunch Studios', 2018, 39.99, 33, '/images/rust.jpg', 'Multiplayer survival game. Gather resources, build a base and defend it against other players.', 'Windows 11 64bit', 'AMD Ryzen 5 1400 or Intel Core i5-6600', 'AMD Radeon RX 470, NVIDIA GeForce GTX 1060, Intel Arc A580', '12 GB', '45 GB'),
('Sea of Thieves', 'game', 'Adventure', 'Rare Ltd', 2020, 39.99, 26, '/images/sea-of-thieves.jpg', 'Pirate adventure with your crew. Sail ships, dig up treasure and fight skeletons and other players.', 'Windows 10 version 18362.0 or higher', 'Intel i3 4170 @ 3.7 GHz or AMD FX-6300 @ 3.5 GHz', 'Nvidia GeForce GTX 660 or AMD Radeon R9 270', '8 GB', '100 GB'),
('Black Myth: Wukong', 'game', 'Action', 'Game Science', 2024, 59.99, 0, '/images/black-myth-wukong.jpg', 'Action RPG based on Chinese mythology and Journey to the West. Play as the Destined One and fight huge bosses.', 'Windows 10 64-bit', 'Intel Core i5-8400 / AMD Ryzen 5 1600', 'NVIDIA GeForce GTX 1060 6GB / AMD Radeon RX 580 8GB', '16 GB', '130 GB'),
('Palworld', 'game', 'Survival', 'Pocketpair', 2026, 29.99, 38, '/images/palworld.jpg', 'Survival crafting game where you catch creatures called Pals and use them to fight, build and work at your base.', 'Windows 10 (64-Bit)', 'Intel Core i5-9400F', 'GeForce GTX 1660', '16 GB', '40 GB'),
('Dead by Daylight', 'game', 'Horror', 'Behaviour Interactive Inc.', 2016, 19.99, 40, '/images/dead-by-daylight.jpg', 'Asymmetric multiplayer horror: one killer hunts four survivors who try to escape.', 'Windows 10 64-bit Operating System', 'Intel Core i3-4170 or AMD FX-8120', 'DX11 Compatible GeForce GTX 460 1GB or AMD HD 6850 1GB', '8 GB', '50 GB'),
('Hades', 'game', 'Indie', 'Supergiant Games', 2020, 24.99, 2, '/images/hades.jpg', 'Roguelike dungeon crawler. Play as Zagreus and try to escape the Underworld; every run is different.', 'Windows 7 SP1', 'Dual Core 2.4 GHz', '1GB VRAM / DirectX 10+ support', '4 GB', '15 GB'),
('Among Us', 'game', 'Casual', 'Innersloth', 2018, 4.99, 100, '/images/among-us.jpg', 'Party game for 4-15 players. Crewmates finish tasks while impostors try to sabotage the ship.', 'Windows 10 x32bit', 'INTEL i3-4330', 'INTEL HD Graphics 4600', '1 GB', '1 GB'),
('Resident Evil 4', 'game', 'Horror', 'CAPCOM Co., Ltd.', 2023, 39.99, 0, '/images/resident-evil-4.jpg', 'Remake of the 2005 survival horror classic. Leon S. Kennedy travels to rural Europe to rescue the president''s daughter.', 'Windows 10 (64 bit)', 'AMD Ryzen 3 1200 / Intel Core i5-7500', 'AMD Radeon RX 560 with 4GB VRAM / NVIDIA GeForce GTX 1050 Ti with 4GB VRAM', '8 GB', '67 GB'),
('Marvel''s Spider-Man Remastered', 'game', 'Action', 'Insomniac Games, Nixxes Software', 2022, 59.99, 24, '/images/marvel-s-spider-man-remastered.jpg', 'Swing through Marvel''s New York as Peter Parker. Includes the main story and The City That Never Sleeps DLC.', 'Windows 10 64-bit', 'Intel Core i3-4160, 3.6 GHz or AMD equivalent', 'NVIDIA GTX 950 or AMD Radeon RX 470', '8 GB', '75 GB'),
('Sekiro: Shadows Die Twice', 'game', 'Action', 'FromSoftware, Inc.', 2019, 59.99, 15, '/images/sekiro-shadows-die-twice.jpg', 'Action adventure by FromSoftware set in Sengoku-era Japan, with precise sword fights and difficult bosses.', 'Windows 7 64-bit | Windows 8 64-bit | Windows 10 64-bit', 'Intel Core i3-2100 | AMD FX-6300', 'NVIDIA GeForce GTX 760 | AMD Radeon HD 7950', '4 GB', '25 GB'),
('The Elder Scrolls V: Skyrim Special Edition', 'game', 'RPG', 'Bethesda Game Studios', 2016, 39.99, 30, '/images/the-elder-scrolls-v-skyrim-special-edition.jpg', 'Open-world fantasy RPG. Explore Skyrim, fight dragons and choose your own path. Includes the official add-ons.', 'Windows 7/8.1/10 (64-bit Version)', 'Intel i5-750/AMD Phenom II X4-945', 'NVIDIA GTX 470 1GB /AMD HD 7870 2GB', '8 GB', '12 GB'),
('Minecraft: Java & Bedrock Edition', 'game', 'Survival', 'Mojang Studios', 2011, 29.99, 65, '/images/minecraft-java-bedrock-edition.png', 'Sandbox game about building with blocks. Mine resources, survive the night and build anything. Includes Java and Bedrock editions for PC.', 'Windows 10', 'Intel Core i3-3210 / AMD A8-7600', 'Intel HD Graphics 4000 / AMD Radeon R5', '4 GB', '4 GB'),
('Valorant 475 VP', 'epin', 'Game Currency', 'Riot Games', 2020, 4.99, 120, '/images/valorant-475-vp.png', '475 Valorant Points for your Riot account. Use VP to buy weapon skins and the battle pass.', NULL, NULL, NULL, NULL, NULL),
('Valorant 1000 VP', 'epin', 'Game Currency', 'Riot Games', 2020, 9.99, 90, '/images/valorant-1000-vp.png', '1000 Valorant Points (950 + 50 bonus) for your Riot account.', NULL, NULL, NULL, NULL, NULL),
('Valorant 2050 VP', 'epin', 'Game Currency', 'Riot Games', 2020, 19.99, 3, '/images/valorant-2050-vp.png', '2050 Valorant Points (1900 + 150 bonus) for your Riot account.', NULL, NULL, NULL, NULL, NULL),
('League of Legends 575 RP', 'epin', 'Game Currency', 'Riot Games', 2009, 4.99, 110, '/images/league-of-legends-575-rp.png', '575 Riot Points for League of Legends. Use RP for champions, skins and event passes.', NULL, NULL, NULL, NULL, NULL),
('League of Legends 1380 RP', 'epin', 'Game Currency', 'Riot Games', 2009, 10.99, 75, '/images/league-of-legends-1380-rp.png', '1380 Riot Points for League of Legends.', NULL, NULL, NULL, NULL, NULL),
('League of Legends 2800 RP', 'epin', 'Game Currency', 'Riot Games', 2009, 21.99, 40, 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d8/League_of_Legends_2019_vector.svg/960px-League_of_Legends_2019_vector.svg.png', '2800 Riot Points for League of Legends.', NULL, NULL, NULL, NULL, NULL),
('PUBG Mobile 60 UC', 'epin', 'Game Currency', 'Level Infinite', 2018, 0.99, 200, 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/27/PUBG_Mobile_simple_logo_black.svg/960px-PUBG_Mobile_simple_logo_black.svg.png', '60 Unknown Cash for PUBG MOBILE. Redeem it with your player ID on the official redeem page.', NULL, NULL, NULL, NULL, NULL),
('PUBG Mobile 325 UC', 'epin', 'Game Currency', 'Level Infinite', 2018, 4.99, 150, 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/27/PUBG_Mobile_simple_logo_black.svg/960px-PUBG_Mobile_simple_logo_black.svg.png', '325 Unknown Cash (300 + 25 bonus) for PUBG MOBILE.', NULL, NULL, NULL, NULL, NULL),
('PUBG Mobile 660 UC', 'epin', 'Game Currency', 'Level Infinite', 2018, 9.99, 80, 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/27/PUBG_Mobile_simple_logo_black.svg/960px-PUBG_Mobile_simple_logo_black.svg.png', '660 Unknown Cash (600 + 60 bonus) for PUBG MOBILE.', NULL, NULL, NULL, NULL, NULL),
('Fortnite 1000 V-Bucks', 'epin', 'Game Currency', 'Epic Games', 2017, 8.99, 100, 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/06/Fortnite_logo_padded.svg/960px-Fortnite_logo_padded.svg.png', '1000 V-Bucks code. Redeem it on your Epic Games account to buy outfits and the battle pass.', NULL, NULL, NULL, NULL, NULL),
('Fortnite 2800 V-Bucks', 'epin', 'Game Currency', 'Epic Games', 2017, 22.99, 50, 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/06/Fortnite_logo_padded.svg/960px-Fortnite_logo_padded.svg.png', '2800 V-Bucks code for Fortnite.', NULL, NULL, NULL, NULL, NULL),
('Counter-Strike 2 Prime Status Upgrade', 'epin', 'Add-on', 'Valve', 2023, 14.99, 60, '/images/counter-strike-2-prime-status-upgrade.jpg', 'Upgrades your Counter-Strike 2 account to Prime. Prime players are matched with other Prime players and can get item drops.', NULL, NULL, NULL, NULL, NULL),
('Apex Legends 1000 Apex Coins', 'epin', 'Game Currency', 'Electronic Arts', 2019, 9.99, 70, '/images/apex-legends-1000-apex-coins.jpg', '1000 Apex Coins for Apex Legends on PC. Use them for skins and the battle pass.', NULL, NULL, NULL, NULL, NULL),
('Steam Wallet Code $20', 'epin', 'Gift Card', 'Valve', 2003, 20.00, 100, 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/83/Steam_icon_logo.svg/960px-Steam_icon_logo.svg.png', 'Adds $20 to your Steam Wallet. Can be used for games, DLC and in-game items on Steam.', NULL, NULL, NULL, NULL, NULL),
('Steam Wallet Code $50', 'epin', 'Gift Card', 'Valve', 2003, 50.00, 40, 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/83/Steam_icon_logo.svg/960px-Steam_icon_logo.svg.png', 'Adds $50 to your Steam Wallet.', NULL, NULL, NULL, NULL, NULL),
('Roblox 800 Robux', 'epin', 'Game Currency', 'Roblox Corporation', 2006, 9.99, 90, 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4b/Roblox_Logo_2022.svg/960px-Roblox_Logo_2022.svg.png', '800 Robux for your Roblox account. Use it for avatar items and game passes.', NULL, NULL, NULL, NULL, NULL);

-- Demo promotions
INSERT INTO promotions (title, gameId, discount, endDate) VALUES
('RPG Week', 3, 25, DATE_ADD(CURDATE(), INTERVAL 30 DAY)),
('RPG Week', 6, 25, DATE_ADD(CURDATE(), INTERVAL 30 DAY)),
('Racing Deal', 8, 30, DATE_ADD(CURDATE(), INTERVAL 30 DAY)),
('Indie Weekend', 11, 20, DATE_ADD(CURDATE(), INTERVAL 30 DAY));

-- Demo orders
INSERT INTO orders (userId, gameId, price, licenseKey, dateEntered) VALUES
(2, 10, 14.99, 'GS-7KQ2M-X9W4P', NOW()),
(2, 12, 9.99, 'GS-3HD8R-L2V6N', NOW()),
(2, 27, 4.99, 'GS-P5T1C-8MZ3Q', NOW()),
(3, 1, 44.99, 'GS-W2N7F-4KX8B', NOW()),
(3, 3, 59.99, 'GS-R6J3S-9QP2L', NOW()),
(3, 10, 14.99, 'GS-C8V4H-1TY7D', NOW()),
(4, 1, 44.99, 'GS-M3B9K-6WE2R', NOW()),
(4, 9, 69.99, 'GS-Z4X6Q-2NL8F', NOW()),
(4, 28, 9.99, 'GS-H7D2P-5CV9S', NOW()),
(5, 1, 44.99, 'GS-T9L5W-3RJ6M', NOW()),
(5, 12, 9.99, 'GS-K2F8N-7BQ4X', NOW()),
(5, 21, 4.99, 'GS-Y6S3C-8HW1V', NOW());

-- Demo downloads
INSERT INTO downloads (userId, gameId, dateEntered) VALUES
(2, 10, NOW()),
(3, 1, NOW()),
(4, 9, NOW());
