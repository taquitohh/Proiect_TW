const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const bcrypt = require('bcrypt');
const db = require('./db');

const app = express();
const PORT = process.env.PORT || 3001;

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
    
    // Grant admin status specifically to user "caldararudenisa2"
    const role = (username === 'caldararudenisa2' || email === 'caldararudenisa2') ? 'admin' : 'client';

    const [result] = await db.query(
      'INSERT INTO UTILIZATORI (username, parola, email, nume, prenume, tip_utilizator) VALUES (?, ?, ?, ?, ?, ?)',
      [username, hashedPassword, email, nume, prenume, role]
    );
    res.status(201).json({ message: `User registered as ${role}`, userId: result.insertId });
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
      // Get product details (price and stock)
      const [products] = await connection.query('SELECT pret, stoc FROM PRODUSE WHERE id_produs = ?', [item.productId]);
      if (products.length === 0) {
        throw new Error(`Produsul cu ID ${item.productId} nu a fost găsit.`);
      }
      const p = products[0];
      
      if (p.stoc < item.quantity) {
        throw new Error(`Stoc insuficient pentru produsul ID ${item.productId}. Disponibil: ${p.stoc}`);
      }

      // Add to Order Details
      await connection.query(
        'INSERT INTO DETALII_COMANDA (id_comanda, id_produs, cantitate, pret_unitar) VALUES (?, ?, ?, ?)',
        [orderId, item.productId, item.quantity, p.pret]
      );

      // Decrement stock
      await connection.query(
        'UPDATE PRODUSE SET stoc = stoc - ? WHERE id_produs = ?',
        [item.quantity, item.productId]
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

// --- Admin Routes ---

// Add Product
app.post('/api/admin/products', async (req, res) => {
  const { nume_produs, tip_bautura, volum_ml, pret, procent_alcool, brand, stoc, imagine_url, descriere } = req.body;
  try {
    const [result] = await db.query(
      'INSERT INTO PRODUSE (nume_produs, tip_bautura, volum_ml, pret, procent_alcool, brand, stoc, imagine_url, descriere) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [nume_produs, tip_bautura, volum_ml, pret, procent_alcool, brand, stoc, imagine_url, descriere]
    );
    res.status(201).json({ message: 'Product added', id: result.insertId });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// Update Product
app.put('/api/admin/products/:id', async (req, res) => {
  const { id } = req.params;
  const { nume_produs, tip_bautura, volum_ml, pret, procent_alcool, brand, stoc, imagine_url, descriere } = req.body;
  try {
    await db.query(
      'UPDATE PRODUSE SET nume_produs = ?, tip_bautura = ?, volum_ml = ?, pret = ?, procent_alcool = ?, brand = ?, stoc = ?, imagine_url = ?, descriere = ? WHERE id_produs = ?',
      [nume_produs, tip_bautura, volum_ml, pret, procent_alcool, brand, stoc, imagine_url, descriere, id]
    );
    res.json({ message: 'Product updated' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// Delete Product
app.delete('/api/admin/products/:id', async (req, res) => {
  const { id } = req.params;
  try {
    await db.query('DELETE FROM PRODUSE WHERE id_produs = ?', [id]);
    res.json({ message: 'Product deleted' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// Get all users (Admin only)
app.get('/api/admin/users', async (req, res) => {
  try {
    const [users] = await db.query('SELECT * FROM UTILIZATORI');
    res.json(users);
  } catch (err) {
    console.error('SERVER ERROR (Get Users):', err);
    res.status(500).json({ error: 'Database error: ' + err.message });
  }
});

// Delete User (Admin only)
app.delete('/api/admin/users/:id', async (req, res) => {
  try {
    await db.query('DELETE FROM UTILIZATORI WHERE id_utilizator = ?', [req.params.id]);
    res.json({ message: 'User deleted' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// Update User (Admin only)
app.put('/api/admin/users/:id', async (req, res) => {
  const { username, email, nume, prenume, tip_utilizator } = req.body;
  try {
    await db.query(
      'UPDATE UTILIZATORI SET username = ?, email = ?, nume = ?, prenume = ?, tip_utilizator = ? WHERE id_utilizator = ?',
      [username, email, nume, prenume, tip_utilizator, req.params.id]
    );
    res.json({ message: 'User updated' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// Get all orders (Admin only)
app.get('/api/admin/orders', async (req, res) => {
  try {
    const [orders] = await db.query(`
      SELECT c.*, u.username, u.email, u.nume, u.prenume 
      FROM COMENZI c 
      JOIN UTILIZATORI u ON c.id_utilizator = u.id_utilizator
      ORDER BY c.data_comanda DESC
    `);
    
    for (const order of orders) {
      const [details] = await db.query(`
        SELECT d.*, p.nume_produs 
        FROM DETALII_COMANDA d 
        JOIN PRODUSE p ON d.id_produs = p.id_produs 
        WHERE d.id_comanda = ?
      `, [order.id_comanda]);
      order.items = details;
      
      // Calculate total sum for each order
      const total = details.reduce((sum, item) => sum + (item.cantitate * item.pret_unitar), 0);
      order.suma_totala = total.toFixed(2);
    }
    
    res.json(orders);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// Update Order Status
app.put('/api/admin/orders/:id/status', async (req, res) => {
  const { status } = req.body;
  try {
    await db.query('UPDATE COMENZI SET status = ? WHERE id_comanda = ?', [status, req.params.id]);
    res.json({ message: 'Order status updated' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// Delete Order
app.delete('/api/admin/orders/:id', async (req, res) => {
  const connection = await db.getConnection();
  try {
    await connection.beginTransaction();
    await connection.query('DELETE FROM DETALII_COMANDA WHERE id_comanda = ?', [req.params.id]);
    await connection.query('DELETE FROM COMENZI WHERE id_comanda = ?', [req.params.id]);
    await connection.commit();
    res.json({ message: 'Order deleted' });
  } catch (err) {
    await connection.rollback();
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  } finally {
    connection.release();
  }
});

app.listen(PORT, async () => {
  console.log(`Server running on port ${PORT}`);
  
  // Update ENUM for orders if needed
  try {
    await db.query(`ALTER TABLE COMENZI MODIFY COLUMN status ENUM('Procesată', 'Expediată', 'Livrată', 'Anulată', 'plasată') NOT NULL DEFAULT 'plasată'`);
    console.log('Database schema for orders status updated.');
  } catch (err) {
    // Schema might already be updated or using VARCHAR
    console.log('Order status enum update skipped (already updated or handled).');
  }
});
