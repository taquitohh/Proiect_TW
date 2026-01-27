-- Create Tables
CREATE TABLE IF NOT EXISTS UTILIZATORI (
 id_utilizator INT AUTO_INCREMENT PRIMARY KEY,
 username VARCHAR(50) UNIQUE NOT NULL,
 parola VARCHAR(255) NOT NULL,
 email VARCHAR(100),
 nume VARCHAR(50),
 prenume VARCHAR(50),
 tip_utilizator ENUM('admin', 'client') NOT NULL,
 data_creare DATETIME DEFAULT CURRENT_TIMESTAMP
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

CREATE TABLE IF NOT EXISTS FAVORITE (
    id_favorit INT AUTO_INCREMENT PRIMARY KEY,
    id_utilizator INT NOT NULL,
    id_produs INT NOT NULL,
    FOREIGN KEY (id_utilizator) REFERENCES UTILIZATORI(id_utilizator) ON DELETE CASCADE,
    FOREIGN KEY (id_produs) REFERENCES PRODUSE(id_produs) ON DELETE CASCADE,
    UNIQUE (id_utilizator, id_produs)
);

CREATE TABLE IF NOT EXISTS COS_CUMPARATURI (
    id_cos INT AUTO_INCREMENT PRIMARY KEY,
    id_utilizator INT NOT NULL,
    id_produs INT NOT NULL,
    cantitate INT NOT NULL DEFAULT 1,
    FOREIGN KEY (id_utilizator) REFERENCES UTILIZATORI(id_utilizator) ON DELETE CASCADE,
    FOREIGN KEY (id_produs) REFERENCES PRODUSE(id_produs) ON DELETE CASCADE,
    UNIQUE (id_utilizator, id_produs)
);

-- Insert Products
INSERT INTO PRODUSE 
(nume_produs, tip_bautura, volum_ml, pret, procent_alcool, brand, stoc, imagine_url, descriere) VALUES

-- WHISKY
('Jack Daniels Old No.7', 'whisky', 700, 129.90, 40.0, 'Jack Daniels', 60, NULL, 'Tennessee whisky clasic'),
('Jack Daniels Gentleman Jack', 'whisky', 700, 189.90, 40.0, 'Jack Daniels', 40, NULL, 'Filtrare dublă cu cărbune'),
('Jameson Irish Whiskey', 'whisky', 700, 109.90, 40.0, 'Jameson', 70, NULL, 'Whisky irlandez triplu distilat'),
('Jameson Black Barrel', 'whisky', 700, 159.90, 40.0, 'Jameson', 35, NULL, 'Maturat în butoaie arse'),
('Chivas Regal 12', 'whisky', 700, 149.90, 40.0, 'Chivas', 30, NULL, 'Blended scotch premium'),
('Chivas Regal 18', 'whisky', 700, 299.90, 40.0, 'Chivas', 20, NULL, 'Blend matur 18 ani'),
('Johnnie Walker Red Label', 'whisky', 700, 99.90, 40.0, 'Johnnie Walker', 80, NULL, 'Blended whisky'),
('Johnnie Walker Black Label', 'whisky', 700, 169.90, 40.0, 'Johnnie Walker', 45, NULL, 'Matur 12 ani'),
('Johnnie Walker Blue Label', 'whisky', 700, 899.90, 40.0, 'Johnnie Walker', 5, NULL, 'Blend exclusiv'),
('Ballantines Finest', 'whisky', 700, 79.90, 40.0, 'Ballantines', 90, NULL, 'Blended scotch'),
('Glenfiddich 12 YO', 'whisky', 700, 199.90, 40.0, 'Glenfiddich', 35, NULL, 'Single malt scoțian'),
('Glenlivet 12 YO', 'whisky', 700, 189.90, 40.0, 'Glenlivet', 30, NULL, 'Single malt'),
('Macallan Double Cask 12', 'whisky', 700, 349.90, 40.0, 'Macallan', 12, NULL, 'Maturat în stejar'),
('Lagavulin 16 YO', 'whisky', 700, 449.90, 43.0, 'Lagavulin', 10, NULL, 'Whisky afumat Islay'),
('Talisker 10 YO', 'whisky', 700, 279.90, 45.8, 'Talisker', 18, NULL, 'Single malt marin'),

-- VODKA
('Absolut Blue', 'vodka', 700, 89.90, 40.0, 'Absolut', 100, NULL, 'Vodka suedeză'),
('Absolut Elyx', 'vodka', 700, 219.90, 42.3, 'Absolut', 20, NULL, 'Vodka premium'),
('Smirnoff Red', 'vodka', 700, 69.90, 37.5, 'Smirnoff', 120, NULL, 'Vodka clasică'),
('Smirnoff Black', 'vodka', 700, 109.90, 40.0, 'Smirnoff', 50, NULL, 'Premium'),
('Finlandia Vodka', 'vodka', 700, 79.90, 40.0, 'Finlandia', 90, NULL, 'Vodka finlandeză'),
('Belvedere Vodka', 'vodka', 700, 199.90, 40.0, 'Belvedere', 25, NULL, 'Vodka poloneză premium'),
('Grey Goose', 'vodka', 700, 229.90, 40.0, 'Grey Goose', 18, NULL, 'Vodka franțuzească'),
('Russian Standard', 'vodka', 700, 79.90, 40.0, 'Russian Standard', 70, NULL, 'Vodka rusă'),
('Ciroc Vodka', 'vodka', 700, 189.90, 40.0, 'Ciroc', 22, NULL, 'Din struguri'),
('Beluga Noble', 'vodka', 700, 249.90, 40.0, 'Beluga', 15, NULL, 'Vodka premium'),
('Nemiroff Original', 'vodka', 700, 69.90, 40.0, 'Nemiroff', 60, NULL, 'Vodka ucraineană'),
('Zubrowka Bison Grass', 'vodka', 700, 89.90, 37.5, 'Zubrowka', 55, NULL, 'Aromă de iarbă'),

-- ROM
('Havana Club 3 YO', 'rom', 700, 79.90, 37.5, 'Havana Club', 60, NULL, 'Rom alb cubanez'),
('Havana Club 7 YO', 'rom', 700, 109.90, 40.0, 'Havana Club', 40, NULL, 'Rom matur'),
('Captain Morgan Spiced', 'rom', 700, 69.90, 35.0, 'Captain Morgan', 85, NULL, 'Rom condimentat'),
('Bacardi Carta Blanca', 'rom', 700, 69.90, 37.5, 'Bacardi', 95, NULL, 'Rom alb'),
('Bacardi Carta Negra', 'rom', 700, 79.90, 40.0, 'Bacardi', 70, NULL, 'Rom negru'),
('Zacapa 23', 'rom', 700, 299.90, 40.0, 'Zacapa', 15, NULL, 'Rom premium Guatemala'),
('Diplomatico Reserva', 'rom', 700, 249.90, 40.0, 'Diplomatico', 12, NULL, 'Rom venezuelean'),
('Dictador 12 YO', 'rom', 700, 319.90, 40.0, 'Dictador', 10, NULL, 'Rom columbian'),
('Plantation Original Dark', 'rom', 700, 99.90, 40.0, 'Plantation', 45, NULL, 'Blend Caraibe'),
('Mount Gay Eclipse', 'rom', 700, 109.90, 40.0, 'Mount Gay', 30, NULL, 'Rom Barbados'),
('Appleton Estate Signature', 'rom', 700, 119.90, 40.0, 'Appleton', 28, NULL, 'Rom jamaican'),
('Kraken Black Spiced', 'rom', 700, 119.90, 40.0, 'Kraken', 35, NULL, 'Rom negru condimentat'),

-- GIN
('Gordons London Dry', 'gin', 700, 79.90, 37.5, 'Gordons', 80, NULL, 'Gin clasic englezesc'),
('Bombay Sapphire', 'gin', 700, 109.90, 40.0, 'Bombay', 60, NULL, 'Gin premium cu botanice'),
('Beefeater London Dry', 'gin', 700, 89.90, 40.0, 'Beefeater', 70, NULL, 'Gin tradițional'),
('Tanqueray', 'gin', 700, 99.90, 43.1, 'Tanqueray', 55, NULL, 'Gin distilat de 4 ori'),
('Hendricks', 'gin', 700, 179.90, 41.4, 'Hendricks', 30, NULL, 'Gin cu castravete'),
('Monkey 47', 'gin', 500, 259.90, 47.0, 'Monkey 47', 15, NULL, 'Gin german premium'),
('Bulldog Gin', 'gin', 700, 129.90, 40.0, 'Bulldog', 25, NULL, 'Gin modern'),
('Citadelle Gin', 'gin', 700, 119.90, 44.0, 'Citadelle', 20, NULL, 'Gin franțuzesc'),
('Brokers Gin', 'gin', 700, 109.90, 40.0, 'Brokers', 22, NULL, 'London dry'),
('Tanqueray No Ten', 'gin', 700, 169.90, 47.3, 'Tanqueray', 18, NULL, 'Gin premium citric'),

-- TEQUILA
('Jose Cuervo Especial', 'tequila', 700, 99.90, 38.0, 'Jose Cuervo', 60, NULL, 'Tequila mixto'),
('Olmeca Blanco', 'tequila', 700, 89.90, 38.0, 'Olmeca', 55, NULL, 'Tequila albă'),
('Olmeca Reposado', 'tequila', 700, 99.90, 38.0, 'Olmeca', 50, NULL, 'Maturată în stejar'),
('Don Julio Blanco', 'tequila', 700, 229.90, 38.0, 'Don Julio', 20, NULL, 'Premium 100% agave'),
('Patron Silver', 'tequila', 700, 259.90, 40.0, 'Patron', 18, NULL, 'Tequila super premium'),
('1800 Reposado', 'tequila', 700, 189.90, 40.0, '1800', 22, NULL, 'Maturare scurtă'),
('Herradura Reposado', 'tequila', 700, 249.90, 40.0, 'Herradura', 15, NULL, 'Tequila artizanală'),
('Clase Azul Reposado', 'tequila', 700, 899.90, 40.0, 'Clase Azul', 5, NULL, 'Tequila de lux'),

-- CONIAC
('Hennessy VS', 'coniac', 700, 189.90, 40.0, 'Hennessy', 40, NULL, 'Coniac tânăr'),
('Hennessy VSOP', 'coniac', 700, 299.90, 40.0, 'Hennessy', 25, NULL, 'Maturat'),
('Martell VS', 'coniac', 700, 179.90, 40.0, 'Martell', 30, NULL, 'Coniac fin'),
('Martell VSOP', 'coniac', 700, 279.90, 40.0, 'Martell', 18, NULL, 'Aromă intensă'),
('Remy Martin VSOP', 'coniac', 700, 319.90, 40.0, 'Remy Martin', 20, NULL, 'Fine champagne'),
('Courvoisier VS', 'coniac', 700, 199.90, 40.0, 'Courvoisier', 22, NULL, 'Coniac elegant'),
('Courvoisier VSOP', 'coniac', 700, 299.90, 40.0, 'Courvoisier', 15, NULL, 'Maturare prelungită'),
('Hine Rare VSOP', 'coniac', 700, 349.90, 40.0, 'Hine', 10, NULL, 'Coniac rafinat'),

-- BRANDY
('Metaxa 5*', 'brandy', 700, 89.90, 38.0, 'Metaxa', 50, NULL, 'Brandy grecesc'),
('Metaxa 7*', 'brandy', 700, 119.90, 40.0, 'Metaxa', 35, NULL, 'Mai intens'),
('Vecchia Romagna', 'brandy', 700, 79.90, 38.0, 'Vecchia', 60, NULL, 'Brandy italian'),
('Carlos I', 'brandy', 700, 149.90, 40.0, 'Carlos', 25, NULL, 'Brandy spaniol'),
('Torres 10', 'brandy', 700, 109.90, 38.0, 'Torres', 40, NULL, 'Brandy Solera'),
('Torres 15', 'brandy', 700, 159.90, 40.0, 'Torres', 20, NULL, 'Maturare lungă'),
('Lepanto Solera', 'brandy', 700, 179.90, 40.0, 'Lepanto', 15, NULL, 'Brandy premium'),
('Fundador', 'brandy', 700, 89.90, 36.0, 'Fundador', 55, NULL, 'Brandy clasic'),

-- LICHIOR
('Jagermeister', 'lichior', 700, 89.90, 35.0, 'Jagermeister', 80, NULL, 'Lichior din plante'),
('Baileys Original', 'lichior', 700, 79.90, 17.0, 'Baileys', 70, NULL, 'Cremă irlandeză'),
('Disaronno Amaretto', 'lichior', 700, 119.90, 28.0, 'Disaronno', 45, NULL, 'Lichior de migdale'),
('Cointreau', 'lichior', 700, 129.90, 40.0, 'Cointreau', 40, NULL, 'Portocale'),
('Kahlua', 'lichior', 700, 99.90, 20.0, 'Kahlua', 35, NULL, 'Cafea'),
('Limoncello Villa Massa', 'lichior', 700, 109.90, 30.0, 'Villa Massa', 30, NULL, 'Lămâie'),
('Sambuca Molinari', 'lichior', 700, 99.90, 40.0, 'Molinari', 25, NULL, 'Anason'),
('Frangelico', 'lichior', 700, 129.90, 20.0, 'Frangelico', 20, NULL, 'Alune'),
('Drambuie', 'lichior', 700, 149.90, 40.0, 'Drambuie', 15, NULL, 'Miere + whisky'),
('Amaretto Adriatico', 'lichior', 700, 139.90, 28.0, 'Adriatico', 18, NULL, 'Migdale artizanale'),

-- APERITIV
('Aperol', 'aperitiv', 700, 55.90, 11.0, 'Aperol', 100, NULL, 'Aperitiv italian'),
('Campari', 'aperitiv', 1000, 79.90, 25.0, 'Campari', 85, NULL, 'Bitter'),
('Martini Bianco', 'vermut', 1000, 49.90, 15.0, 'Martini', 90, NULL, 'Vermut alb'),
('Martini Rosso', 'vermut', 1000, 49.90, 15.0, 'Martini', 90, NULL, 'Vermut roșu'),
('Martini Extra Dry', 'vermut', 1000, 49.90, 15.0, 'Martini', 85, NULL, 'Vermut sec'),
('Cinzano Rosso', 'vermut', 1000, 45.90, 15.0, 'Cinzano', 70, NULL, 'Vermut italian'),
('Select Aperitivo', 'aperitiv', 700, 89.90, 17.5, 'Select', 35, NULL, 'Aperitiv venețian'),
('Ramazzotti Aperitivo', 'aperitiv', 700, 75.90, 15.0, 'Ramazzotti', 40, NULL, 'Aromat'),
('Lillet Blanc', 'aperitiv', 750, 79.90, 17.0, 'Lillet', 30, NULL, 'Aperitiv franțuzesc'),

-- BERE
('Heineken', 'bere', 500, 5.90, 5.0, 'Heineken', 300, NULL, 'Bere lager'),
('Ursus Premium', 'bere', 500, 4.90, 5.0, 'Ursus', 350, NULL, 'Bere românească'),
('Becks', 'bere', 500, 5.50, 5.0, 'Becks', 250, NULL, 'German lager'),
('Corona Extra', 'bere', 355, 7.50, 4.5, 'Corona', 200, NULL, 'Mexican lager'),
('Peroni Nastro Azzurro', 'bere', 500, 6.90, 5.1, 'Peroni', 180, NULL, 'Italian lager'),
('Guinness Draught', 'bere', 440, 8.90, 4.2, 'Guinness', 120, NULL, 'Stout'),
('Stella Artois', 'bere', 500, 5.90, 5.0, 'Stella Artois', 220, NULL, 'Belgian lager'),
('Tuborg', 'bere', 500, 4.90, 5.0, 'Tuborg', 240, NULL, 'Lager'),
('Timișoreana', 'bere', 500, 4.50, 5.0, 'Timișoreana', 260, NULL, 'Bere românească'),
('Ciuc Premium', 'bere', 500, 4.90, 5.0, 'Ciuc', 230, NULL, 'Lager'),
('Silva Dark', 'bere', 500, 5.50, 6.0, 'Silva', 180, NULL, 'Bere brună'),
('Carlsberg', 'bere', 500, 5.90, 5.0, 'Carlsberg', 210, NULL, 'Lager danez'),
('Holsten', 'bere', 500, 4.90, 5.0, 'Holsten', 190, NULL, 'German lager'),
('Kozel Dark', 'bere', 500, 5.90, 3.8, 'Kozel', 170, NULL, 'Bere brună cehă'),
('Leffe Blonde', 'bere', 330, 8.90, 6.6, 'Leffe', 150, NULL, 'Bere belgiană'),
('Hoegaarden', 'bere', 330, 7.90, 4.9, 'Hoegaarden', 140, NULL, 'Witbier'),
('Paulaner Weissbier', 'bere', 500, 8.50, 5.5, 'Paulaner', 130, NULL, 'Bere de grâu'),
('Erdinger Weissbier', 'bere', 500, 8.90, 5.3, 'Erdinger', 120, NULL, 'German wheat'),

-- CIDRU
('Somersby Apple', 'cidru', 500, 6.50, 4.5, 'Somersby', 200, NULL, 'Cidru de mere'),
('Somersby Pear', 'cidru', 500, 6.50, 4.5, 'Somersby', 180, NULL, 'Cidru de pere'),
('Strongbow Gold', 'cidru', 500, 7.00, 5.0, 'Strongbow', 160, NULL, 'Cidru englezesc'),
('Strongbow Red Berries', 'cidru', 500, 7.00, 5.0, 'Strongbow', 150, NULL, 'Fructe de pădure'),
('Rekorderlig Strawberry Lime', 'cidru', 500, 9.50, 4.5, 'Rekorderlig', 90, NULL, 'Căpșuni & lime');


