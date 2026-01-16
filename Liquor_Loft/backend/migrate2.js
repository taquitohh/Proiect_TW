const db = require('./db');

async function update() {
  try {
    // 1. Add FAVORITE table
    await db.query(`
      CREATE TABLE IF NOT EXISTS FAVORITE (
        id_favorit INT AUTO_INCREMENT PRIMARY KEY,
        id_utilizator INT NOT NULL,
        id_produs INT NOT NULL,
        FOREIGN KEY (id_utilizator) REFERENCES UTILIZATORI(id_utilizator) ON DELETE CASCADE,
        FOREIGN KEY (id_produs) REFERENCES PRODUSE(id_produs) ON DELETE CASCADE,
        UNIQUE (id_utilizator, id_produs)
      )
    `);
    console.log("Table FAVORITE created or already exists.");

    // 2. Add COS_CUMPARATURI table
    await db.query(`
      CREATE TABLE IF NOT EXISTS COS_CUMPARATURI (
        id_cos INT AUTO_INCREMENT PRIMARY KEY,
        id_utilizator INT NOT NULL,
        id_produs INT NOT NULL,
        cantitate INT NOT NULL DEFAULT 1,
        FOREIGN KEY (id_utilizator) REFERENCES UTILIZATORI(id_utilizator) ON DELETE CASCADE,
        FOREIGN KEY (id_produs) REFERENCES PRODUSE(id_produs) ON DELETE CASCADE,
        UNIQUE (id_utilizator, id_produs)
      )
    `);
    console.log("Table COS_CUMPARATURI created or already exists.");

  } catch (err) {
    console.error("Error updating database schema:", err);
  } finally {
    process.exit();
  }
}

update();
