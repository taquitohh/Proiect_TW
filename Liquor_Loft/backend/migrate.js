const db = require('./db');

async function update() {
  try {
    const [columns] = await db.query("SHOW COLUMNS FROM UTILIZATORI LIKE 'data_creare'");
    if (columns.length === 0) {
      await db.query("ALTER TABLE UTILIZATORI ADD COLUMN data_creare DATETIME DEFAULT CURRENT_TIMESTAMP");
      console.log("Column data_creare added successfully.");
    } else {
      console.log("Column data_creare already exists.");
    }
  } catch (err) {
    console.error("Error updating table:", err);
  } finally {
    process.exit();
  }
}

update();
