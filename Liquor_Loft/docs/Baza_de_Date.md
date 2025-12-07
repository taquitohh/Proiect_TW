# Documentație: Baza de Date - Liquor Loft 🗄️

**Autor:** Caldararu Denisa Elena  
**Data:** Decembrie 2025  
**Proiect:** Liquor Loft - Magazin Online Băuturi

---

## 1. Prezentare Generală

Acest document descrie arhitectura și implementarea bazei de date pentru aplicația web Liquor Loft, un magazin online de băuturi alcoolice.

---

## 2. Tehnologiile Folosite

| Tehnologie | Rol | Port | Descriere |
|------------|-----|------|-----------|
| **MariaDB** | Bază de date | 3306 | Stochează toate datele (utilizatori, produse, comenzi) |
| **Docker** | Containerizare | - | Rulează MariaDB într-un mediu izolat și portabil |
| **Express.js** | Backend API | 3001 | Server Node.js care face legătura între frontend și DB |
| **Astro** | Frontend | 3005 | Site-ul web pe care îl vede utilizatorul |
| **bcrypt** | Securitate | - | Criptare parole cu algoritm de hashing |

---

## 3. Diagrama Entitate-Relație (ER)

```
┌─────────────────────┐           ┌─────────────────────┐
│    UTILIZATORI      │           │      PRODUSE        │
├─────────────────────┤           ├─────────────────────┤
│ PK id_utilizator    │           │ PK id_produs        │
│    username         │           │    nume_produs      │
│    parola (HASH)    │           │    tip_bautura      │
│    email            │           │    volum_ml         │
│    nume             │           │    pret             │
│    prenume          │           │    procent_alcool   │
│    tip_utilizator   │           │    brand            │
└─────────┬───────────┘           │    stoc             │
          │                       │    imagine_url      │
          │ 1:N                   │    descriere        │
          │                       └─────────┬───────────┘
          ▼                                 │
┌─────────────────────┐                     │ 1:N
│      COMENZI        │                     │
├─────────────────────┤                     │
│ PK id_comanda       │                     │
│ FK id_utilizator    │──────────┐          │
│    data_comanda     │          │          │
│    status           │          │          │
└─────────┬───────────┘          │          │
          │                      │          │
          │ 1:N                  │          │
          ▼                      ▼          ▼
┌─────────────────────────────────────────────┐
│           DETALII_COMANDA                   │
├─────────────────────────────────────────────┤
│ PK id_detaliu                               │
│ FK id_comanda ──────────────────────────────┤
│ FK id_produs ───────────────────────────────┤
│    cantitate                                │
│    pret_unitar                              │
└─────────────────────────────────────────────┘
```

---

## 4. Structura Tabelelor

### 4.1 Tabelul UTILIZATORI

Stochează informațiile despre utilizatorii aplicației (clienți și administratori).

```sql
CREATE TABLE IF NOT EXISTS UTILIZATORI (
  id_utilizator INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(50) UNIQUE NOT NULL,
  parola VARCHAR(255) NOT NULL,        -- Stocată ca HASH bcrypt
  email VARCHAR(100),
  nume VARCHAR(50),
  prenume VARCHAR(50),
  tip_utilizator ENUM('admin', 'client') NOT NULL
);
```

| Coloană | Tip | Descriere |
|---------|-----|-----------|
| `id_utilizator` | INT | Cheie primară, auto-increment |
| `username` | VARCHAR(50) | Nume utilizator unic |
| `parola` | VARCHAR(255) | Hash bcrypt al parolei |
| `email` | VARCHAR(100) | Adresa de email |
| `nume` | VARCHAR(50) | Numele de familie |
| `prenume` | VARCHAR(50) | Prenumele |
| `tip_utilizator` | ENUM | 'admin' sau 'client' |

### 4.2 Tabelul PRODUSE

Stochează catalogul de produse disponibile în magazin.

```sql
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
```

| Coloană | Tip | Descriere |
|---------|-----|-----------|
| `id_produs` | INT | Cheie primară, auto-increment |
| `nume_produs` | VARCHAR(100) | Numele produsului |
| `tip_bautura` | VARCHAR(50) | Categoria (whisky, vodka, vin, bere, etc.) |
| `volum_ml` | INT | Volumul în mililitri |
| `pret` | DECIMAL(10,2) | Prețul în RON |
| `procent_alcool` | DECIMAL(5,2) | Procentul de alcool |
| `brand` | VARCHAR(50) | Marca producătorului |
| `stoc` | INT | Cantitatea disponibilă |
| `imagine_url` | VARCHAR(255) | Calea către imaginea produsului |
| `descriere` | TEXT | Descrierea detaliată |

### 4.3 Tabelul COMENZI

Stochează comenzile plasate de utilizatori.

```sql
CREATE TABLE IF NOT EXISTS COMENZI (
  id_comanda INT AUTO_INCREMENT PRIMARY KEY,
  id_utilizator INT,
  data_comanda DATETIME DEFAULT CURRENT_TIMESTAMP,
  status ENUM('plasată', 'livrată', 'anulată') NOT NULL,
  FOREIGN KEY (id_utilizator) REFERENCES UTILIZATORI(id_utilizator)
);
```

| Coloană | Tip | Descriere |
|---------|-----|-----------|
| `id_comanda` | INT | Cheie primară, auto-increment |
| `id_utilizator` | INT | Cheie externă → UTILIZATORI |
| `data_comanda` | DATETIME | Data și ora plasării |
| `status` | ENUM | Starea comenzii |

### 4.4 Tabelul DETALII_COMANDA

Stochează produsele din fiecare comandă (relație many-to-many).

```sql
CREATE TABLE IF NOT EXISTS DETALII_COMANDA (
  id_detaliu INT AUTO_INCREMENT PRIMARY KEY,
  id_comanda INT,
  id_produs INT,
  cantitate INT NOT NULL,
  pret_unitar DECIMAL(10,2) NOT NULL,
  FOREIGN KEY (id_comanda) REFERENCES COMENZI(id_comanda),
  FOREIGN KEY (id_produs) REFERENCES PRODUSE(id_produs)
);
```

| Coloană | Tip | Descriere |
|---------|-----|-----------|
| `id_detaliu` | INT | Cheie primară, auto-increment |
| `id_comanda` | INT | Cheie externă → COMENZI |
| `id_produs` | INT | Cheie externă → PRODUSE |
| `cantitate` | INT | Numărul de bucăți |
| `pret_unitar` | DECIMAL(10,2) | Prețul la momentul comenzii |

---

## 5. Relațiile dintre Tabele

| Relație | Cardinalitate | Descriere |
|---------|---------------|-----------|
| UTILIZATORI → COMENZI | 1:N | Un utilizator poate avea mai multe comenzi |
| COMENZI → DETALII_COMANDA | 1:N | O comandă poate conține mai multe produse |
| PRODUSE → DETALII_COMANDA | 1:N | Un produs poate apărea în mai multe comenzi |

---

## 6. Arhitectura Sistemului

### 6.1 Diagrama Arhitecturală

```
┌──────────────────┐    HTTP Request    ┌──────────────────┐    SQL Query    ┌──────────────────┐
│                  │  ───────────────►  │                  │  ────────────►  │                  │
│   BROWSER        │   localhost:3005   │   EXPRESS.JS     │                 │    MariaDB       │
│   (Frontend)     │                    │   (Backend)      │                 │    (Docker)      │
│                  │  ◄───────────────  │   localhost:3001 │  ◄────────────  │   localhost:3306 │
│                  │    HTML/CSS/JS     │                  │    Results      │                  │
└──────────────────┘                    └──────────────────┘                 └──────────────────┘
```

### 6.2 Fluxul de Date

```
1. Utilizatorul accesează site-ul (localhost:3005)
           │
           ▼
2. Frontend-ul (Astro) afișează pagina
           │
           ▼
3. Pentru date dinamice, Frontend face request la API (localhost:3001)
           │
           ▼
4. Backend-ul (Express.js) primește cererea
           │
           ▼
5. Backend-ul face query SQL către MariaDB (localhost:3306)
           │
           ▼
6. MariaDB returnează datele
           │
           ▼
7. Backend-ul formatează răspunsul ca JSON
           │
           ▼
8. Frontend-ul primește JSON și afișează datele
```

---

## 7. Configurarea Docker

### 7.1 Fișierul docker-compose.yml

```yaml
version: '3.8'

services:
  mariadb:
    image: mariadb:latest
    container_name: liquor_loft_db
    restart: always
    environment:
      MYSQL_ROOT_PASSWORD: rootpassword
      MYSQL_DATABASE: liquor_loft
      MYSQL_USER: liquor_user
      MYSQL_PASSWORD: userpassword
    ports:
      - "3306:3306"
    volumes:
      - mariadb_data:/var/lib/mysql
      - ./backend/init.sql:/docker-entrypoint-initdb.d/init.sql

volumes:
  mariadb_data:
```

### 7.2 Explicație Configurare

| Proprietate | Valoare | Descriere |
|-------------|---------|-----------|
| `image` | mariadb:latest | Imaginea Docker oficială MariaDB |
| `container_name` | liquor_loft_db | Numele containerului |
| `MYSQL_DATABASE` | liquor_loft | Numele bazei de date create automat |
| `MYSQL_USER` | liquor_user | Utilizatorul pentru aplicație |
| `ports` | 3306:3306 | Mapare port container → host |
| `volumes` | mariadb_data | Persistența datelor |
| `init.sql` | /docker-entrypoint-initdb.d/ | Script executat la prima pornire |

---

## 8. Backend API (Express.js)

### 8.1 Structura Fișierelor

```
backend/
├── server.js       # Serverul principal Express.js
├── db.js           # Conexiunea la baza de date
├── package.json    # Dependențele Node.js
├── .env            # Variabile de mediu (credențiale)
└── init.sql        # Script SQL pentru inițializare
```

### 8.2 Conexiunea la Baza de Date (db.js)

```javascript
const mysql = require('mysql2');
require('dotenv').config();

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'liquor_user',
  password: process.env.DB_PASSWORD || 'userpassword',
  database: process.env.DB_NAME || 'liquor_loft',
  port: process.env.DB_PORT || 3306,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

module.exports = pool.promise();
```

### 8.3 Endpoints API

| Metodă | Endpoint | Descriere | Body Request |
|--------|----------|-----------|--------------|
| `POST` | `/api/register` | Înregistrare utilizator | `{username, password, email, nume, prenume}` |
| `POST` | `/api/login` | Autentificare | `{username, password}` |
| `GET` | `/api/products` | Lista produse | - |
| `GET` | `/api/products/:id` | Detalii produs | - |
| `POST` | `/api/orders` | Creare comandă | `{userId, items: [{productId, quantity}]}` |
| `GET` | `/api/orders/user/:userId` | Comenzile unui utilizator | - |

---

## 9. Datele Inițiale

### 9.1 Produse Inserate (51 produse)

| Categorie | Număr Produse | Exemple |
|-----------|---------------|---------|
| Whisky | 5 | Jack Daniel's, Jameson, Chivas Regal |
| Vodka | 5 | Absolut, Smirnoff, Grey Goose |
| Rom | 5 | Havana Club, Captain Morgan, Bacardi |
| Lichior | 5 | Jägermeister, Baileys, Cointreau |
| Vermut/Aperitiv | 5 | Martini, Campari, Aperol |
| Vin | 11 | Jidvei, Murfatlar, Cotnari |
| Bere | 15 | Heineken, Ursus, Corona |

---

## 10. Comenzi Utile

### 10.1 Pornire Servicii

```powershell
# 1. Pornește baza de date (Docker)
docker-compose up -d

# 2. Pornește backend-ul (Terminal separat)
cd backend
node server.js

# 3. Pornește frontend-ul (Terminal separat)
npm run dev
```

### 10.2 Verificare Baza de Date

```powershell
# Vezi toate tabelele
docker exec -it liquor_loft_db mariadb -u liquor_user -puserpassword liquor_loft -e "SHOW TABLES;"

# Vezi produsele
docker exec -it liquor_loft_db mariadb -u liquor_user -puserpassword liquor_loft -e "SELECT * FROM PRODUSE;"

# Vezi utilizatorii
docker exec -it liquor_loft_db mariadb -u liquor_user -puserpassword liquor_loft -e "SELECT id_utilizator, username, email FROM UTILIZATORI LIMIT 10;"

# Intră în modul interactiv
docker exec -it liquor_loft_db mariadb -u liquor_user -puserpassword liquor_loft
```

### 10.3 Reset Baza de Date

```powershell
# Oprește și șterge totul (inclusiv datele)
docker-compose down -v

# Recreează de la zero
docker-compose up -d
```

---

## 11. Variabile de Mediu (.env)

```env
DB_HOST=localhost
DB_USER=liquor_user
DB_PASSWORD=userpassword
DB_NAME=liquor_loft
DB_PORT=3306
PORT=3001
```

> **Notă:** Fișierul `.env` nu trebuie comis în Git (adăugat în .gitignore) pentru securitate.

---

## 12. Securitate Implementată

| Aspect | Implementare | Descriere |
|--------|--------------|-----------|
| **Parole hash-uite** | bcrypt | Parolele sunt criptate înainte de stocare |
| **Salt unic** | bcrypt automat | Fiecare parolă are salt diferit |
| **Validare parolă** | Regex | Min 8 char, majuscule, minuscule, cifre |
| **SQL Injection** | Prepared statements | Folosim `?` pentru parametri |
| **Credențiale separate** | .env | Parolele DB nu sunt în cod |

---

## 13. Diagrama de Deployment

```
┌─────────────────────────────────────────────────────────────┐
│                    COMPUTER LOCAL                           │
│                                                             │
│  ┌──────────────────┐  ┌──────────────────┐                │
│  │   Terminal 1     │  │   Terminal 2     │                │
│  │                  │  │                  │                │
│  │  npm run dev     │  │  node server.js  │                │
│  │  (Astro)         │  │  (Express.js)    │                │
│  │  :3005           │  │  :3001           │                │
│  └──────────────────┘  └──────────────────┘                │
│                                                             │
│  ┌──────────────────────────────────────────┐              │
│  │              DOCKER                       │              │
│  │  ┌────────────────────────────────────┐  │              │
│  │  │  Container: liquor_loft_db         │  │              │
│  │  │  Image: mariadb:latest             │  │              │
│  │  │  Port: 3306                        │  │              │
│  │  │  Volume: mariadb_data              │  │              │
│  │  └────────────────────────────────────┘  │              │
│  └──────────────────────────────────────────┘              │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

---

## 14. Concluzii

Baza de date Liquor Loft este o implementare completă care include:

- ✅ **4 tabele normalizate** cu relații corecte (1:N)
- ✅ **Docker** pentru portabilitate și ușurință în deployment
- ✅ **Express.js API** cu endpoints pentru toate operațiunile CRUD
- ✅ **Securitate** prin bcrypt și prepared statements
- ✅ **51 produse** pre-populate pentru testare

Arhitectura separată (Frontend ↔ Backend ↔ Database) urmează best practices moderne și permite scalabilitate pe viitor.

---

## 15. Referințe

- [MariaDB Documentation](https://mariadb.com/kb/en/documentation/)
- [Docker Compose](https://docs.docker.com/compose/)
- [Express.js](https://expressjs.com/)
- [mysql2 npm package](https://www.npmjs.com/package/mysql2)

---

*Document generat pentru proiectul Tehnologii Web - Liquor Loft*
