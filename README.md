# StyleVibe — Fashion & Clothing Website

## 📁 Project Structure

```
stylevibe/
├── index.html              ← Main HTML file
├── package.json            ← Node.js dependencies
│
├── css/
│   └── style.css           ← All styles
│
├── js/
│   ├── data.js             ← Product & review data
│   ├── cart.js             ← Cart logic
│   ├── products.js         ← Product render, filter, modal
│   ├── order.js            ← Order placement (COD & Prepaid)
│   ├── ui.js               ← Toast, newsletter, contact form
│   └── main.js             ← App entry point
│
└── backend/
    ├── server.js           ← Express API server
    └── data/               ← Auto-created JSON files
        ├── orders.json
        ├── newsletter.json
        └── contacts.json
```

---

## 🚀 How to Run

### 1. Install dependencies
```bash
npm install
```

### 2. Start the server
```bash
npm start
```

### 3. Open in browser
```
http://localhost:3000
```

---

## 🔌 API Endpoints

| Method | Endpoint          | Description              |
|--------|-------------------|--------------------------|
| POST   | /api/orders       | Place a new order        |
| GET    | /api/orders       | View all orders (admin)  |
| PATCH  | /api/orders/:id   | Update order status      |
| POST   | /api/newsletter   | Subscribe email          |
| GET    | /api/newsletter   | View subscribers (admin) |
| POST   | /api/contact      | Send contact message     |
| GET    | /api/contacts     | View messages (admin)    |

---

## ✏️ Customization

- **Brand name** → Edit in `index.html` (search "StyleVibe")
- **Products** → Edit `js/data.js` — add/remove from `PRODUCTS` array
- **Colors** → Edit `css/style.css` — change `:root` CSS variables
- **bKash/Nagad number** → Edit in `index.html` (search "01700-000000")
- **Contact info** → Edit in `index.html` (address, phone, email sections)
- **Delivery charges** → Edit in `index.html` (search "Dhaka City ৳60")

---

## 💳 Payment

- **COD** — Customer pays on delivery
- **Prepaid** — Customer sends via bKash/Nagad, enters Transaction ID

---

Made with ❤️ in Bangladesh
