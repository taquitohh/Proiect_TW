# Liquor Loft

<p align="center">
	<img src="Liquor_Loft/public/home_page/cocktails-7279423_1280.jpg" alt="Demo site screenshot" width="600"/>
</p>

## Descriere / Description

**Română:**
Liquor Loft este o platformă completă dedicată unui magazin online de băuturi alcoolice şi non-alcoolice. Proiectul include:

- o interfață modernă construită cu Astro pentru prezentarea produselor:
  - pagini de home, magazin, detalii produs, cont, admin, favorite, coș și altele;
  - componente reutilizabile (Card produs, Glas cocktail, ingrediente etc.).
- un backend Node.js/Express care gestionează autentificarea și logica aplicației:
  - înregistrare / login cu validare de parole și hashing bcrypt;
  - API REST pentru produse, comenzi, favorite, coș și funcții administrative;
  - interacțiune cu o bază de date MySQL/MariaDB (scheme şi migraţii incluse).
- o bază de date MySQL iniţializată prin scripturi SQL (vezi `backend/init.sql` şi `tabele.sql`).

Toate fișierele sunt organizate în structură clară, cu front‑end în directorul rădăcină și back‑end în `backend/`.

**English:**
Liquor Loft is a full-stack platform for an online drinks store. The project includes:

- a modern Astro-based frontend showcasing:
  - home, store, product detail, account, admin, favorites, cart and other pages;
  - reusable components (ProductCard, CocktailGlass, ingredients, etc.).
- a Node.js/Express backend handling authentication and application logic:
  - registration/login with password validation and bcrypt hashing;
  - REST API for products, orders, favorites, cart and admin functions;
  - interaction with a MySQL/MariaDB database (schemas and migrations included).
- a MySQL database initialized via SQL scripts (`backend/init.sql` and `tabele.sql`).

All files are structured clearly, with the frontend in the root folder and the backend in `backend/`.

> **Notă / Note:** din cauza limitării de spațiu GitHub, anumite poze și clipuri sunt păstrate **local** și nu sunt urcate în depozit. Dacă descărcați proiectul, adăugați manual resursele media necesare (în `public/cocktails_pictures/` etc.) pentru a vedea imagini și video în aplicație.

---

## Structură / Structure

**Română:**
Structura principală a proiectului:

**English:**
Main project structure:

```text
Liquor_Loft/
├── astro.config.mjs
├── docker-compose.yml
├── package.json
├── backend/
│   ├── db.js
│   ├── server.js
│   ├── tabele.sql
│   └── ...
├── public/
│   ├── css/
│   ├── js/
│   └── ...
├── src/
│   ├── components/
│   ├── pages/
│   ├── scripts/
│   └── ...
└── README.md
```

---

## Instalare și rulare / Install & Run

### 1. Pornește baza de date (MariaDB) folosind Docker Compose / Start the database (MariaDB) using Docker Compose

**Română:**
Deschide un terminal în folderul `Liquor_Loft` și rulează:

**English:**
Open a terminal in the `Liquor_Loft` folder and run:

```bash
docker-compose up -d
```

**Română:**
Acest pas va porni un container MariaDB cu baza de date și va executa scriptul de inițializare `init.sql`.

**English:**
This step will start a MariaDB container with the database and execute the `init.sql` initialization script.

### 2. Pornește backend-ul (serverul Node.js/Express) / Start the backend (Node.js/Express server)

**Română:**
Deschide un terminal nou, mergi în folderul `Liquor_Loft/backend` și rulează:

**English:**
Open a new terminal, go to the `Liquor_Loft/backend` folder and run:

```bash
npm install
npm run dev
```

**Română:**
Serverul backend va porni pe portul 3005 (sau portul setat în `.env`).

**English:**
The backend server will start on port 3005 (or the port set in `.env`).

### 3. Pornește frontend-ul (site-ul Astro) / Start the frontend (Astro site)

**Română:**
Deschide un terminal nou, mergi în folderul `Liquor_Loft` și rulează:

**English:**
Open a new terminal, go to the `Liquor_Loft` folder and run:

```bash
npm install
npm run dev
```

**Română:**
Site-ul va fi disponibil la adresa: [http://localhost:4321](http://localhost:4321)

**English:**
The site will be available at: [http://localhost:4321](http://localhost:4321)

### 4. Conectarea între componente / Connecting components

**Română:**
- Frontend-ul comunică cu backend-ul pe portul 3005.
- Backend-ul comunică cu baza de date MariaDB din containerul Docker.
- Asigură-te că toate serviciile sunt pornite pentru funcționare completă.

**English:**
- The frontend communicates with the backend on port 3005.
- The backend communicates with the MariaDB database in the Docker container.
- Make sure all services are running for full functionality.

### 5. Oprirea serviciilor / Stopping services

**Română:**
Pentru a opri baza de date:

**English:**
To stop the database:

```bash
docker-compose down
```

## Notă / Note

**Română:**
- Poți modifica datele de conectare la baza de date în fișierul `Liquor_Loft/backend/.env`.
- Pentru orice problemă, verifică logurile terminalului sau fișierele README din subfoldere.

**English:**
- You can change the database connection details in the `Liquor_Loft/backend/.env` file.
- For any issue, check the terminal logs or the README files in the subfolders.

---

## Funcționalități / Features

**Română:**
- Autentificare și înregistrare utilizatori
- Administrare produse și comenzi
- Pagina magazin, favorite, coș de cumpărături
- Pagină admin, pagină info, pagină log
- Persistență cu MySQL
- Interfață modernă cu Astro

**English:**
- User authentication and registration
- Product and order management
- Store page, favorites, shopping cart
- Admin page, info page, log page
- Persistence with MySQL
- Modern interface with Astro

---

## Tehnologii / Technologies

**Română:**
- Astro (frontend)
- Node.js, Express (backend)
- MySQL (baza de date)
- Docker (opțional)
- bcrypt, body-parser, cors, dotenv

**English:**
- Astro (frontend)
- Node.js, Express (backend)
- MySQL (database)
- Docker (optional)
- bcrypt, body-parser, cors, dotenv

---

## Contribuții / Contributions

**Română:**
Oricine poate contribui! Trimite un pull request sau deschide un issue pentru sugestii sau bug-uri.

**English:**
Anyone can contribute! Submit a pull request or open an issue for suggestions or bugs.

---

## Licență / License

**Română:**
Proiectul este sub licență MIT.

**English:**
This project is licensed under the MIT license.

---

## Contact

**Română:**
Autor: taquitohh / Zeniza

**English:**
Author: taquitohh / Zeniza