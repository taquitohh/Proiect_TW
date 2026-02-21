# Liquor Loft

## Descriere / Description

**Română:**
Liquor Loft este o aplicație web pentru gestionarea unui magazin de băuturi, cu funcționalități de autentificare, administrare, favorite, coș de cumpărături și pagini de prezentare. Proiectul folosește Astro pentru frontend, Node.js/Express pentru backend și MySQL pentru baza de date.

**English:**
Liquor Loft is a web application for managing a drinks store, featuring authentication, admin panel, favorites, shopping cart, and presentation pages. The project uses Astro for the frontend, Node.js/Express for the backend, and MySQL for the database.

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
# Liquor Loft - Submodul / Submodule

**Română:**
Acest fișier README este dedicat doar structurii și utilizării locale a submodulului Liquor_Loft. Pentru prezentarea completă, instrucțiuni de instalare și detalii despre proiect, consultă README.md din rădăcina principală a repository-ului.

**English:**
This README file is dedicated only to the structure and local usage of the Liquor_Loft submodule. For the full presentation, installation instructions, and project details, see the main README.md at the root of the repository.

---

## Structură locală / Local structure

```text
astro.config.mjs
docker-compose.yml
package.json
backend/
public/
src/
```

---

## Notă / Note

**Română:**
Acest submodul nu conține prezentarea completă a proiectului. Folosește-l doar pentru dezvoltare locală sau ca parte din proiectul principal.

**English:**
This submodule does not contain the full project presentation. Use it only for local development or as part of the main project.
│   ├── css/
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

**Română:**
1. Instalează dependențele frontend și backend:
	```sh
	cd Liquor_Loft
	npm install
	cd backend
	npm install
	```
2. Pornește backend-ul:
	```sh
	npm run dev
	```
3. Pornește frontend-ul:
	```sh
	cd ..
	npm run dev
	```
4. Accesează aplicația la `http://localhost:3005` (frontend) și `http://localhost:3001` (backend).

**English:**
1. Install frontend and backend dependencies:
	```sh
	cd Liquor_Loft
	npm install
	cd backend
	npm install
	```
2. Start backend:
	```sh
	npm run dev
	```
3. Start frontend:
	```sh
	cd ..
	npm run dev
	```
4. Access the app at `http://localhost:3005` (frontend) and `http://localhost:3001` (backend).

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
# Astro Starter Kit: Basics

```sh
npm create astro@latest -- --template basics
```

> 🧑‍🚀 **Seasoned astronaut?** Delete this file. Have fun!

## 🚀 Project Structure

Inside of your Astro project, you'll see the following folders and files:

```text
/
├── public/
│   └── favicon.svg
├── src
│   ├── assets
│   │   └── astro.svg
│   ├── components
│   │   └── Welcome.astro
│   ├── layouts
│   │   └── Layout.astro
│   └── pages
│       └── index.astro
└── package.json
```

To learn more about the folder structure of an Astro project, refer to [our guide on project structure](https://docs.astro.build/en/basics/project-structure/).

## 🧞 Commands

All commands are run from the root of the project, from a terminal:

| Command                   | Action                                           |
| :------------------------ | :----------------------------------------------- |
| `npm install`             | Installs dependencies                            |
| `npm run dev`             | Starts local dev server at `localhost:4321`      |
| `npm run build`           | Build your production site to `./dist/`          |
| `npm run preview`         | Preview your build locally, before deploying     |
| `npm run astro ...`       | Run CLI commands like `astro add`, `astro check` |
| `npm run astro -- --help` | Get help using the Astro CLI                     |

## 👀 Want to learn more?

Feel free to check [our documentation](https://docs.astro.build) or jump into our [Discord server](https://astro.build/chat).
