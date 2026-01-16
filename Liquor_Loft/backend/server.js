const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const bcrypt = require('bcrypt');
const db = require('./db');

const app = express();
const PORT = process.env.PORT || 3005;

app.use(cors());
app.use(bodyParser.json());

// --- Auth Routes ---

// Password validation function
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

// Register
app.post('/api/register', async (req, res) => {
  const { username, password, email, nume, prenume } = req.body;
  
  if (!username || !password || !email) {
    return res.status(400).json({ error: 'Username, password and email are required' });
  }

  // Validate password strength
  const passwordErrors = validatePassword(password);
  if (passwordErrors.length > 0) {
    return res.status(400).json({ error: passwordErrors.join('. ') });
  }

  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    const [result] = await db.query(
      'INSERT INTO UTILIZATORI (username, parola, email, nume, prenume, tip_utilizator) VALUES (?, ?, ?, ?, ?, ?)',
      [username, hashedPassword, email, nume, prenume, 'client']
    );
    res.status(201).json({ message: 'User registered successfully', userId: result.insertId });
  } catch (err) {
    console.error(err);
    if (err.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ error: 'Username already exists' });
    }
    res.status(500).json({ error: 'Server error' });
  }
});

// Login
app.post('/api/login', async (req, res) => {
  const { identifier, password, username } = req.body; // Support both 'identifier' and legacy 'username'
  const target = identifier || username;

  if (!target || !password) {
    return res.status(400).json({ error: 'Username/Email and password are required' });
  }

  try {
    // Search by username OR email
    const [users] = await db.query('SELECT * FROM UTILIZATORI WHERE username = ? OR email = ?', [target, target]);
    
    if (users.length === 0) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const user = users[0];
    const match = await bcrypt.compare(password, user.parola);

    if (!match) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    // In a real app, you would generate a JWT token here
    res.json({ 
      message: 'Login successful', 
      user: { 
        id: user.id_utilizator, 
        username: user.username, 
        email: user.email, 
        role: user.tip_utilizator,
        nume: user.nume,
        prenume: user.prenume,
        data_creare: user.data_creare
      } 
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// Get User Profile
app.get('/api/users/:userId', async (req, res) => {
  try {
    const [users] = await db.query('SELECT id_utilizator, username, email, nume, prenume, tip_utilizator, data_creare FROM UTILIZATORI WHERE id_utilizator = ?', [req.params.userId]);
    if (users.length === 0) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json(users[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// --- Product Routes ---

// Get all products
app.get('/api/products', async (req, res) => {
  try {
    const [products] = await db.query('SELECT * FROM PRODUSE');
    res.json(products);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// Get product by ID
app.get('/api/products/:id', async (req, res) => {
  try {
    const [products] = await db.query('SELECT * FROM PRODUSE WHERE id_produs = ?', [req.params.id]);
    if (products.length === 0) {
      return res.status(404).json({ error: 'Product not found' });
    }
    res.json(products[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// --- Order Routes ---

// Create Order
app.post('/api/orders', async (req, res) => {
  const { userId, items } = req.body; // items: [{ productId, quantity }]

  if (!userId || !items || items.length === 0) {
    return res.status(400).json({ error: 'User ID and items are required' });
  }

  const connection = await db.getConnection();
  try {
    await connection.beginTransaction();

    // Create Order
    const [orderResult] = await connection.query(
      'INSERT INTO COMENZI (id_utilizator, status) VALUES (?, ?)',
      [userId, 'plasată']
    );
    const orderId = orderResult.insertId;

    // Create Order Details
    for (const item of items) {
      // Get product price
      const [products] = await connection.query('SELECT pret FROM PRODUSE WHERE id_produs = ?', [item.productId]);
      if (products.length === 0) {
        throw new Error(`Product ${item.productId} not found`);
      }
      const price = products[0].pret;

      await connection.query(
        'INSERT INTO DETALII_COMANDA (id_comanda, id_produs, cantitate, pret_unitar) VALUES (?, ?, ?, ?)',
        [orderId, item.productId, item.quantity, price]
      );
    }

    await connection.commit();
    res.status(201).json({ message: 'Order created successfully', orderId });
  } catch (err) {
    await connection.rollback();
    console.error(err);
    res.status(500).json({ error: 'Server error: ' + err.message });
  } finally {
    connection.release();
  }
});

// Get User Orders
app.get('/api/orders/user/:userId', async (req, res) => {
  try {
    const [orders] = await db.query('SELECT * FROM COMENZI WHERE id_utilizator = ? ORDER BY data_comanda DESC', [req.params.userId]);
    
    // Fetch details for each order (could be optimized with JOINs)
    for (const order of orders) {
      const [details] = await db.query(
        `SELECT d.*, p.nume_produs 
         FROM DETALII_COMANDA d 
         JOIN PRODUSE p ON d.id_produs = p.id_produs 
         WHERE d.id_comanda = ?`,
        [order.id_comanda]
      );
      order.items = details;
    }

    res.json(orders);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// --- Favorites Routes ---

// Get user favorites
app.get('/api/favorites/:userId', async (req, res) => {
  try {
    const [favorites] = await db.query(
      `SELECT p.* FROM FAVORITE f 
       JOIN PRODUSE p ON f.id_produs = p.id_produs 
       WHERE f.id_utilizator = ?`,
      [req.params.userId]
    );
    res.json(favorites);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// Add to favorites
app.post('/api/favorites', async (req, res) => {
  const { userId, productId } = req.body;
  try {
    await db.query('INSERT IGNORE INTO FAVORITE (id_utilizator, id_produs) VALUES (?, ?)', [userId, productId]);
    res.json({ message: 'Added to favorites' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// Remove from favorites
app.delete('/api/favorites/:userId/:productId', async (req, res) => {
  try {
    await db.query('DELETE FROM FAVORITE WHERE id_utilizator = ? AND id_produs = ?', [req.params.userId, req.params.productId]);
    res.json({ message: 'Removed from favorites' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// --- Cart Routes ---

// Get user cart
app.get('/api/cart/:userId', async (req, res) => {
  try {
    const [cartItems] = await db.query(
      `SELECT p.*, c.cantitate FROM COS_CUMPARATURI c 
       JOIN PRODUSE p ON c.id_produs = p.id_produs 
       WHERE c.id_utilizator = ?`,
      [req.params.userId]
    );
    res.json(cartItems);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// Sync cart (replaces or merges)
app.post('/api/cart/sync', async (req, res) => {
  const { userId, items } = req.body; // items: [{ productId, quantity }]
  console.log(`Syncing cart for user ${userId}:`, items);
  const connection = await db.getConnection();
  try {
    await connection.beginTransaction();
    // Clear current cart
    await connection.query('DELETE FROM COS_CUMPARATURI WHERE id_utilizator = ?', [userId]);
    // Insert new items
    if (items && items.length > 0) {
      for (const item of items) {
        if (!item.productId) continue;
        await connection.query(
          'INSERT INTO COS_CUMPARATURI (id_utilizator, id_produs, cantitate) VALUES (?, ?, ?)',
          [userId, item.productId, item.quantity || 1]
        );
      }
    }
    await connection.commit();
    res.json({ message: 'Cart synced' });
  } catch (err) {
    if (connection) await connection.rollback();
    console.error('Cart sync error:', err);
    res.status(500).json({ error: 'Server error' });
  } finally {
    if (connection) connection.release();
  }
});

// Add/Update cart item
app.post('/api/cart', async (req, res) => {
  const { userId, productId, quantity } = req.body;
  try {
    await db.query(
      'INSERT INTO COS_CUMPARATURI (id_utilizator, id_produs, cantitate) VALUES (?, ?, ?) ON DUPLICATE KEY UPDATE cantitate = cantitate + VALUES(cantitate)',
      [userId, productId, quantity || 1]
    );
    res.json({ message: 'Cart updated' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// Remove cart item
app.delete('/api/cart/:userId/:productId', async (req, res) => {
  try {
    await db.query('DELETE FROM COS_CUMPARATURI WHERE id_utilizator = ? AND id_produs = ?', [req.params.userId, req.params.productId]);
    res.json({ message: 'Removed from cart' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
