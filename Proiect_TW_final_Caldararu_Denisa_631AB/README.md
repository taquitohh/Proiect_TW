# Proiect_TW

## Pași pentru a porni proiectul Liquor Loft

### 1. Pornește baza de date (MariaDB) folosind Docker Compose

Deschide un terminal în folderul `Liquor_Loft` și rulează:

```bash
docker-compose up -d
```

Acest pas va porni un container MariaDB cu baza de date și va executa scriptul de inițializare `init.sql`.

### 2. Pornește backend-ul (serverul Node.js/Express)

Deschide un terminal nou, mergi în folderul `Liquor_Loft/backend` și rulează:

```bash
npm install
npm run dev
```

Serverul backend va porni pe portul 3005 (sau portul setat în `.env`).

### 3. Pornește frontend-ul (site-ul Astro)

Deschide un terminal nou, mergi în folderul `Liquor_Loft` și rulează:

```bash
npm install
npm run dev
```

Site-ul va fi disponibil la adresa: [http://localhost:4321](http://localhost:4321)

### 4. Conectarea între componente

- Frontend-ul comunică cu backend-ul pe portul 3005.
- Backend-ul comunică cu baza de date MariaDB din containerul Docker.
- Asigură-te că toate serviciile sunt pornite pentru funcționare completă.

### 5. Oprirea serviciilor

Pentru a opri baza de date:

```bash
docker-compose down
```

## Notă
- Poți modifica datele de conectare la baza de date în fișierul `Liquor_Loft/backend/.env`.
- Pentru orice problemă, verifică logurile terminalului sau fișierele README din subfoldere.