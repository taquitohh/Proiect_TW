
# Proiect_TW / Proiect_TW_final_Caldararu_Denisa_631AB

## Pași pentru a porni proiectul Liquor Loft / Steps to start the Liquor Loft project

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

# Proiect_TW_final_Caldararu_Denisa_631AB

**Română:**
Acest README este dedicat proiectului final. Pentru detalii generale despre Liquor Loft, consultă README.md din rădăcina principală.

**English:**
This README is dedicated to the final project. For general details about Liquor Loft, see the main README.md at the root.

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