-- Create Tables
CREATE TABLE IF NOT EXISTS UTILIZATORI (
 id_utilizator INT AUTO_INCREMENT PRIMARY KEY,
 username VARCHAR(50) UNIQUE NOT NULL,
 parola VARCHAR(255) NOT NULL,
 email VARCHAR(100),
 nume VARCHAR(50),
 prenume VARCHAR(50),
 tip_utilizator ENUM('admin', 'client') NOT NULL
);

CREATE TABLE IF NOT EXISTS PRODUSE (
 id_produs INT AUTO_INCREMENT PRIMARY KEY,
 nume_produs VARCHAR(100) NOT NULL,
 tip_bautura VARCHAR(50),
 volum_ml INT NOT NULL,
 pret DECIMAL(10,2) NOT NULL,
 procent_alcool DECIMAL(5,2),
 brand VARCHAR(50),
 stoc INT NOT NULL,
 imagine_url VARCHAR(255) DEFAULT NULL,
 descriere TEXT DEFAULT NULL
);

CREATE TABLE IF NOT EXISTS COMENZI (
 id_comanda INT AUTO_INCREMENT PRIMARY KEY,
 id_utilizator INT,
 data_comanda DATETIME DEFAULT CURRENT_TIMESTAMP,
 status ENUM('plasată', 'livrată', 'anulată') NOT NULL,
 FOREIGN KEY (id_utilizator) REFERENCES UTILIZATORI(id_utilizator)
);

CREATE TABLE IF NOT EXISTS DETALII_COMANDA (
 id_detaliu INT AUTO_INCREMENT PRIMARY KEY,
 id_comanda INT,
 id_produs INT,
 cantitate INT NOT NULL,
 pret_unitar DECIMAL(10,2) NOT NULL,
 FOREIGN KEY (id_comanda) REFERENCES COMENZI(id_comanda),
 FOREIGN KEY (id_produs) REFERENCES PRODUSE(id_produs)
);

-- Insert Products
INSERT INTO PRODUSE (nume_produs, tip_bautura, volum_ml, pret, procent_alcool, brand, stoc) VALUES
('Jack Daniels Old No.7', 'whisky', 700, 129.99, 40.0, 'Jack Daniels', 50),
('Jameson Irish Whiskey', 'whisky', 700, 99.50, 40.0, 'Jameson', 30),
('Chivas Regal 12', 'whisky', 700, 139.00, 40.0, 'Chivas', 20),
('Johnnie Walker Black Label', 'whisky', 700, 134.99, 40.0, 'Johnnie Walker', 25),
('Ballantines Finest', 'whisky', 700, 74.90, 40.0, 'Ballantines', 60),
('Absolut Vodka', 'vodka', 700, 69.99, 40.0, 'Absolut', 45),
('Smirnoff Red Label', 'vodka', 700, 59.99, 37.5, 'Smirnoff', 35),
('Finlandia Vodka', 'vodka', 700, 66.00, 40.0, 'Finlandia', 40),
('Belvedere Vodka', 'vodka', 700, 169.00, 40.0, 'Belvedere', 15),
('Grey Goose Vodka', 'vodka', 700, 189.00, 40.0, 'Grey Goose', 10),
('Havana Club Añejo 7 Años', 'rom', 700, 94.50, 40.0, 'Havana Club', 22),
('Captain Morgan Spiced Gold', 'rom', 700, 65.99, 35.0, 'Captain Morgan', 33),
('Bacardi Carta Blanca', 'rom', 700, 62.00, 37.5, 'Bacardi', 50),
('Zacapa 23', 'rom', 700, 210.00, 40.0, 'Ron Zacapa', 12),
('Diplomatico Reserva Exclusiva', 'rom', 700, 185.00, 40.0, 'Diplomatico', 8),
('Jägermeister', 'lichior', 700, 74.99, 35.0, 'Jägermeister', 28),
('Baileys Irish Cream', 'lichior', 700, 67.00, 17.0, 'Baileys', 30),
('Amaro Montenegro', 'lichior', 700, 89.00, 23.0, 'Montenegro', 10),
('Disaronno Originale', 'lichior', 700, 99.99, 28.0, 'Disaronno', 15),
('Cointreau', 'lichior', 700, 105.00, 40.0, 'Cointreau', 18),
('Martini Bianco', 'vermut', 1000, 39.99, 15.0, 'Martini', 70),
('Martini Rosso', 'vermut', 1000, 39.99, 15.0, 'Martini', 60),
('Campari', 'aperitiv', 1000, 69.99, 25.0, 'Campari', 40),
('Aperol', 'aperitiv', 700, 55.00, 11.0, 'Aperol', 42),
('Cinzano Rosso', 'vermut', 1000, 42.00, 15.0, 'Cinzano', 30),
('Jidvei Clasic Fetească Regală', 'vin', 750, 22.50, 12.5, 'Jidvei', 100),
('Recaș Sole Roze', 'vin', 750, 28.00, 13.0, 'Cramele Recaș', 85),
('Davino Faurar Rosu', 'vin', 750, 34.00, 13.5, 'Davino', 50),
('Budureasca Premium Fume', 'vin', 750, 55.00, 14.0, 'Budureasca', 40),
('Lacerta Merlot', 'vin', 750, 65.00, 14.5, 'Lacerta', 35),
('Domeniile Sâmburești Cabernet Sauvignon', 'vin', 750, 45.00, 13.0, 'Sâmburești', 55),
('Alira Tribun', 'vin', 750, 49.99, 13.5, 'Alira', 40),
('Castel Bolovanu Riesling', 'vin', 750, 25.00, 12.0, 'Castel Bolovanu', 60),
('Crama Ceptura Roze', 'vin', 750, 24.00, 12.5, 'Crama Ceptura', 70),
('Cotnari Grasa de Cotnari', 'vin', 750, 22.00, 11.5, 'Cotnari', 75),
('Murfatlar Chardonnay', 'vin', 750, 32.00, 13.0, 'Murfatlar', 65),
('Heineken', 'bere', 500, 5.50, 5.0, 'Heineken', 200),
('Ursus Premium', 'bere', 500, 4.80, 5.0, 'Ursus', 250),
('Becks', 'bere', 500, 5.20, 5.0, 'Becks', 180),
('Corona Extra', 'bere', 355, 7.00, 4.5, 'Corona', 170),
('Peroni Nastro Azzurro', 'bere', 500, 6.50, 5.1, 'Peroni', 160),
('Guinness Draught', 'bere', 440, 8.00, 4.2, 'Guinness', 90),
('Stella Artois', 'bere', 500, 5.80, 5.0, 'Stella Artois', 190),
('Tuborg', 'bere', 500, 4.90, 5.0, 'Tuborg', 210),
('Timișoreana', 'bere', 500, 4.50, 5.0, 'Timișoreana', 220),
('Ciuc Premium', 'bere', 500, 4.80, 5.0, 'Ciuc', 200),
('Silva Dark', 'bere', 500, 5.20, 6.0, 'Silva', 180),
('Carlsberg', 'bere', 500, 5.50, 5.0, 'Carlsberg', 190),
('Holsten', 'bere', 500, 4.70, 5.0, 'Holsten', 170),
('Becks Green Lemon', 'bere', 500, 5.00, 2.5, 'Becks', 150),
('Radler Ursus Grapefruit', 'bere', 500, 4.00, 2.0, 'Ursus', 160);


SELECT * FROM UTILIZATORI;