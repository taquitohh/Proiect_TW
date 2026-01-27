# Documentație: Securitatea Parolelor - Liquor Loft 🔐

**Autor:** Caldararu Denisa Elena  
**Data:** Decembrie 2025  
**Proiect:** Liquor Loft - Magazin Online Băuturi

---

## 1. Introducere

Acest document descrie implementarea securității parolelor în aplicația Liquor Loft, explicând algoritmii folosiți și măsurile de protecție implementate.

---

## 2. Tehnologia Folosită: Bcrypt

### 2.1 Ce este Bcrypt?

**Bcrypt** este un algoritm de hashing pentru parole, considerat standard în industrie pentru securizarea credențialelor utilizatorilor. A fost creat în 1999 și este folosit de companii mari precum GitHub, Dropbox și multe altele.

### 2.2 De ce Bcrypt și nu alte metode?

| Metodă | Securitate | Problema |
|--------|------------|----------|
| Text clar | ❌ Nesigur | Oricine cu acces la DB vede parolele |
| MD5 | ❌ Nesigur | Vulnerabil la rainbow tables, prea rapid |
| SHA256 | ⚠️ Parțial | Fără salt built-in, prea rapid pentru parole |
| **Bcrypt** | ✅ Sigur | Salt automat, cost factor ajustabil, lent intenționat |

---

## 3. Implementarea în Proiect

### 3.1 Dependențe (package.json)

```json
{
  "dependencies": {
    "bcrypt": "^5.1.1"
  }
}
```

### 3.2 Codul de Înregistrare (Register)

```javascript
const bcrypt = require('bcrypt');

app.post('/api/register', async (req, res) => {
  const { username, password, email, nume, prenume } = req.body;
  
  // Validare parolă
  const passwordErrors = validatePassword(password);
  if (passwordErrors.length > 0) {
    return res.status(400).json({ error: passwordErrors.join('. ') });
  }

  // Criptare parolă cu bcrypt (cost factor = 10)
  const hashedPassword = await bcrypt.hash(password, 10);
  
  // Salvare în baza de date
  await db.query(
    'INSERT INTO UTILIZATORI (username, parola, ...) VALUES (?, ?, ...)',
    [username, hashedPassword, ...]
  );
});
```

### 3.3 Codul de Autentificare (Login)

```javascript
app.post('/api/login', async (req, res) => {
  const { username, password } = req.body;

  // Căutare utilizator în DB
  const [users] = await db.query(
    'SELECT * FROM UTILIZATORI WHERE username = ?', 
    [username]
  );

  const user = users[0];
  
  // Comparare parolă introdusă cu hash-ul din DB
  const match = await bcrypt.compare(password, user.parola);

  if (!match) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }

  // Autentificare reușită
  res.json({ message: 'Login successful', user: {...} });
});
```

---

## 4. Cum Funcționează Bcrypt

### 4.1 Procesul de Hashing

```
Parolă originală: "Parola123"
           │
           ▼
    ┌──────────────┐
    │  Generare    │
    │    Salt      │──► Salt random unic (22 caractere)
    └──────────────┘
           │
           ▼
    ┌──────────────┐
    │   Hashing    │──► 2^10 = 1024 iterații (cost factor = 10)
    │   Blowfish   │
    └──────────────┘
           │
           ▼
Hash final: $2b$10$N9qo8uLOickgx2ZMRZoMy.MQDXBPPViLqMfwDABr5U1qZuFfBzZq2
```

### 4.2 Structura Hash-ului Bcrypt

```
$2b$10$N9qo8uLOickgx2ZMRZoMy.MQDXBPPViLqMfwDABr5U1qZuFfBzZq2
 │   │  │                     │
 │   │  │                     └── Hash-ul propriu-zis (31 caractere)
 │   │  └── Salt-ul (22 caractere, unic per parolă)
 │   └── Cost factor (10 = 2^10 = 1024 iterații)
 └── Versiunea algoritmului (2b = bcrypt modern)
```

### 4.3 Procesul de Verificare la Login

```
Parolă introdusă: "Parola123"
Hash din DB: $2b$10$N9qo8uLOickgx2ZMRZoMy.MQDXBPPViLqMfwDABr5U1qZuFfBzZq2
           │
           ▼
    ┌──────────────────┐
    │  Extrage salt    │──► N9qo8uLOickgx2ZMRZoMy
    │  din hash-ul DB  │
    └──────────────────┘
           │
           ▼
    ┌──────────────────┐
    │  Aplică același  │
    │  algoritm cu     │──► Generează hash nou
    │  salt-ul extras  │
    └──────────────────┘
           │
           ▼
    ┌──────────────────┐
    │    Compară       │──► true/false
    │    hash-urile    │
    └──────────────────┘
```

---

## 5. Validarea Parolei

### 5.1 Funcția de Validare

```javascript
function validatePassword(password) {
  const errors = [];
  
  if (password.length < 8) {
    errors.push('Parola trebuie să aibă minim 8 caractere');
  }
  if (!/[A-Z]/.test(password)) {
    errors.push('Parola trebuie să conțină cel puțin o literă mare');
  }
  if (!/[a-z]/.test(password)) {
    errors.push('Parola trebuie să conțină cel puțin o literă mică');
  }
  if (!/[0-9]/.test(password)) {
    errors.push('Parola trebuie să conțină cel puțin o cifră');
  }
  
  return errors;
}
```

### 5.2 Criterii de Validare

| Criteriu | Regex | Exemplu Valid | Exemplu Invalid |
|----------|-------|---------------|-----------------|
| Minim 8 caractere | `length >= 8` | `Parola123` | `Pass1` |
| Cel puțin o literă mare | `/[A-Z]/` | `Parola123` | `parola123` |
| Cel puțin o literă mică | `/[a-z]/` | `Parola123` | `PAROLA123` |
| Cel puțin o cifră | `/[0-9]/` | `Parola123` | `ParolaAbc` |

### 5.3 Exemple de Răspunsuri API

**Parolă validă:**
```json
{
  "message": "User registered successfully",
  "userId": 51
}
```

**Parolă invalidă:**
```json
{
  "error": "Parola trebuie să aibă minim 8 caractere. Parola trebuie să conțină cel puțin o literă mare"
}
```

---

## 6. Măsuri de Securitate Implementate

### 6.1 Tabel Sumar

| Aspect | Status | Detalii |
|--------|--------|---------|
| Parole hash-uite | ✅ Implementat | Bcrypt cu cost factor 10 |
| Salt unic per parolă | ✅ Implementat | Generat automat de bcrypt |
| Protecție SQL Injection | ✅ Implementat | Prepared statements cu `?` |
| Validare complexitate parolă | ✅ Implementat | Min 8 char, majuscule, minuscule, cifre |
| Parola nu e returnată în răspuns | ✅ Implementat | API returnează doar id, username, email, role |

### 6.2 Protecția împotriva Atacurilor

| Tip Atac | Protecție |
|----------|-----------|
| **Brute Force** | Cost factor ridicat face hashing-ul lent (~100ms per încercare) |
| **Rainbow Tables** | Salt unic per parolă invalidează tabelele pre-calculate |
| **SQL Injection** | Prepared statements cu parametri `?` |
| **Data Breach** | Chiar dacă DB-ul e compromis, parolele sunt imposibil de decriptat |

---

## 7. Fluxul Complet de Autentificare

```
┌─────────────────────────────────────────────────────────────────┐
│                        ÎNREGISTRARE                             │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  Utilizator ──► Completează formular ──► Trimite POST /register │
│                                                                 │
│       │                                                         │
│       ▼                                                         │
│  ┌─────────────┐    ┌─────────────┐    ┌─────────────┐         │
│  │  Validare   │ ──►│   Bcrypt    │ ──►│  Salvare    │         │
│  │   parolă    │    │    hash     │    │   în DB     │         │
│  └─────────────┘    └─────────────┘    └─────────────┘         │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│                          LOGIN                                  │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  Utilizator ──► Completează formular ──► Trimite POST /login    │
│                                                                 │
│       │                                                         │
│       ▼                                                         │
│  ┌─────────────┐    ┌─────────────┐    ┌─────────────┐         │
│  │   Căutare   │ ──►│   Bcrypt    │ ──►│  Returnare  │         │
│  │   user DB   │    │   compare   │    │   sesiune   │         │
│  └─────────────┘    └─────────────┘    └─────────────┘         │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

---

## 8. Exemplu Practic

### 8.1 Ce se stochează în Baza de Date

**Tabelul UTILIZATORI:**

| id_utilizator | username | parola | email |
|---------------|----------|--------|-------|
| 1 | maria_pop | $2b$10$X7.Zv8L9KjM... | maria@email.com |
| 2 | ion_vasile | $2b$10$Hy9Qr2Nm5pK... | ion@email.com |

> **Notă:** Aceeași parolă "Parola123" produce hash-uri DIFERITE pentru fiecare utilizator datorită salt-ului unic!

### 8.2 De ce e imposibil de spart?

1. **Nu există funcție de decriptare** - bcrypt este ONE-WAY (într-o singură direcție)
2. **Salt-ul previne rainbow tables** - atacatorul ar trebui să calculeze tabele pentru fiecare salt
3. **Cost factor face atacul lent** - la 1000 încercări/secundă, o parolă de 8 caractere ar lua ~200 ani

---

## 9. Concluzii

Implementarea securității parolelor în Liquor Loft respectă standardele moderne ale industriei:

- ✅ **Bcrypt** - algoritm recomandat de OWASP pentru stocarea parolelor
- ✅ **Salt unic** - protecție împotriva rainbow tables
- ✅ **Validare complexitate** - previne parole slabe
- ✅ **Prepared statements** - previne SQL injection

Pentru un proiect universitar, această implementare oferă un nivel de securitate **excelent** și demonstrează înțelegerea conceptelor fundamentale de securitate web.

---

## 10. Referințe

- [OWASP Password Storage Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html)
- [Bcrypt npm package](https://www.npmjs.com/package/bcrypt)
- [How bcrypt works](https://en.wikipedia.org/wiki/Bcrypt)

---

*Document generat pentru proiectul Tehnologii Web - Liquor Loft*
