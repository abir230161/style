// ============================================
//   StyleVibe — Backend Server
//   File: backend/server.js
//   Stack: Node.js + Express
//   Run:   node server.js
// ============================================

const express  = require('express');
const cors     = require('cors');
const fs       = require('fs');
const path     = require('path');

const app  = express();
const PORT = process.env.PORT || 3000;

// ===== MIDDLEWARE =====
app.use(cors());
app.use(express.json());

// Serve the frontend (index.html + css + js)
app.use(express.static(path.join(__dirname, '..')));

// ===== DATA FILES (simple JSON-based storage) =====
const ORDERS_FILE     = path.join(__dirname, 'data', 'orders.json');
const NEWSLETTER_FILE = path.join(__dirname, 'data', 'newsletter.json');
const CONTACTS_FILE   = path.join(__dirname, 'data', 'contacts.json');

// Ensure data directory and files exist
function ensureDataFiles() {
  const dataDir = path.join(__dirname, 'data');
  if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir);
  [ORDERS_FILE, NEWSLETTER_FILE, CONTACTS_FILE].forEach(file => {
    if (!fs.existsSync(file)) fs.writeFileSync(file, '[]');
  });
}
ensureDataFiles();

// Helper: read JSON file
function readJSON(filePath) {
  try {
    return JSON.parse(fs.readFileSync(filePath, 'utf8'));
  } catch {
    return [];
  }
}

// Helper: write JSON file
function writeJSON(filePath, data) {
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
}

// ============================================
//   POST /api/orders — Place a new order
// ============================================
app.post('/api/orders', (req, res) => {
  try {
    const orderData = req.body;

    // Validate required fields
    if (!orderData.name || !orderData.phone || !orderData.address) {
      return res.status(400).json({ success: false, message: 'Missing required fields' });
    }

    const orders = readJSON(ORDERS_FILE);
    const newOrder = {
      ...orderData,
      id:        orderData.orderId || ('SV' + Date.now().toString().slice(-6)),
      status:    'pending',
      createdAt: new Date().toISOString()
    };

    orders.push(newOrder);
    writeJSON(ORDERS_FILE, orders);

    console.log(`📦 New order #${newOrder.id} from ${newOrder.name} (${newOrder.phone})`);

    res.status(201).json({
      success: true,
      message: 'Order placed successfully!',
      orderId: newOrder.id
    });

  } catch (err) {
    console.error('Order error:', err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// ============================================
//   GET /api/orders — Get all orders (admin)
// ============================================
app.get('/api/orders', (req, res) => {
  const orders = readJSON(ORDERS_FILE);
  res.json({ success: true, count: orders.length, orders });
});

// ============================================
//   PATCH /api/orders/:id — Update order status (admin)
//   Body: { "status": "confirmed" | "shipped" | "delivered" | "cancelled" }
// ============================================
app.patch('/api/orders/:id', (req, res) => {
  const orders   = readJSON(ORDERS_FILE);
  const { id }   = req.params;
  const { status } = req.body;
  const idx      = orders.findIndex(o => o.id === id);

  if (idx === -1) return res.status(404).json({ success: false, message: 'Order not found' });

  orders[idx].status    = status;
  orders[idx].updatedAt = new Date().toISOString();
  writeJSON(ORDERS_FILE, orders);

  res.json({ success: true, message: `Order #${id} updated to ${status}` });
});

// ============================================
//   POST /api/newsletter — Subscribe email
// ============================================
app.post('/api/newsletter', (req, res) => {
  try {
    const { email } = req.body;
    if (!email || !email.includes('@')) {
      return res.status(400).json({ success: false, message: 'Invalid email' });
    }

    const list = readJSON(NEWSLETTER_FILE);
    if (list.find(e => e.email === email)) {
      return res.json({ success: true, message: 'Already subscribed!' });
    }

    list.push({ email, subscribedAt: new Date().toISOString() });
    writeJSON(NEWSLETTER_FILE, list);

    console.log(`📧 New newsletter subscriber: ${email}`);
    res.json({ success: true, message: 'Subscribed successfully!' });

  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// ============================================
//   POST /api/contact — Save contact message
// ============================================
app.post('/api/contact', (req, res) => {
  try {
    const { name, phone, email, subject, message } = req.body;
    if (!name || !message) {
      return res.status(400).json({ success: false, message: 'Name and message required' });
    }

    const contacts = readJSON(CONTACTS_FILE);
    contacts.push({ name, phone, email, subject, message, receivedAt: new Date().toISOString() });
    writeJSON(CONTACTS_FILE, contacts);

    console.log(`✉️  New contact message from ${name}`);
    res.json({ success: true, message: 'Message received!' });

  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// ============================================
//   GET /api/newsletter — View subscribers (admin)
// ============================================
app.get('/api/newsletter', (req, res) => {
  const list = readJSON(NEWSLETTER_FILE);
  res.json({ success: true, count: list.length, subscribers: list });
});

// ============================================
//   GET /api/contacts — View messages (admin)
// ============================================
app.get('/api/contacts', (req, res) => {
  const contacts = readJSON(CONTACTS_FILE);
  res.json({ success: true, count: contacts.length, contacts });
});

// ============================================
//   Catch-all: serve frontend
// ============================================
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'index.html'));
});

// ============================================
//   START SERVER
// ============================================
app.listen(PORT, () => {
  console.log(`\n🚀 StyleVibe server running at http://localhost:${PORT}`);
  console.log(`📦 Orders API  : http://localhost:${PORT}/api/orders`);
  console.log(`📧 Newsletter  : http://localhost:${PORT}/api/newsletter`);
  console.log(`✉️  Contacts    : http://localhost:${PORT}/api/contacts\n`);
});
