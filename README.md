# 🛍 Savya Collection — Kids Fashion E-Commerce App
### React Project · Ages 0–10 Kids Fashion

---

## 📁 Project Structure

```
savya-collection/
├── public/
│   └── index.html                   ← HTML entry point
│
├── src/
│   ├── index.js                     ← React entry point
│   ├── index.css                    ← Global reset & CSS variables
│   ├── App.js                       ← Main app + Routes + State
│   ├── App.css                      ← App-level layout
│   │
│   ├── data/
│   │   └── products.js              ← All product data (replace with API later)
│   │
│   ├── pages/
│   │   ├── SignIn/
│   │   │   ├── SignIn.js            ← Sign In page
│   │   │   └── SignIn.css           ← Auth shared styles
│   │   ├── CreateAccount/
│   │   │   └── CreateAccount.js     ← Create Account page
│   │   ├── Shop/
│   │   │   ├── Shop.js              ← Main shop page
│   │   │   └── Shop.css
│   │   └── Wishlist/
│   │       ├── Wishlist.js          ← Wishlist page
│   │       └── Wishlist.css
│   │
│   └── components/
│       ├── Navbar/
│       │   ├── Navbar.js            ← Top navigation bar
│       │   └── Navbar.css
│       ├── ProductCard/
│       │   ├── ProductCard.js       ← Single product card
│       │   └── ProductCard.css
│       ├── CartDrawer/
│       │   ├── CartDrawer.js        ← Sliding cart drawer
│       │   └── CartDrawer.css
│       ├── Sidebar/
│       │   ├── Sidebar.js           ← Filter sidebar
│       │   └── Sidebar.css
│       ├── GenderTabs/
│       │   ├── GenderTabs.js        ← Boys / Girls / All tabs
│       │   └── GenderTabs.css
│       ├── AIPanel/
│       │   ├── AIPanel.js           ← AI Style recommendations
│       │   └── AIPanel.css
│       └── Toast/
│           ├── Toast.js             ← Notification toasts
│           └── Toast.css
│
└── package.json
```

---

## 🚀 How to Run

### Step 1 — Install dependencies
```bash
npm install
```

### Step 2 — Start the app
```bash
npm start
```

App opens at **http://localhost:3000**

---

## ✨ Features
- 🔐 Sign In & Create Account pages (with React Router)
- 🏠 Shop page with product grid
- 👦👧 Boys / Girls / All Kids filter tabs
- 🔍 Search, Filter by Age Group, Price Range, Sort
- 🛒 Shopping Cart (slide-in drawer, qty controls)
- ♥ Wishlist page
- 🤖 AI Style Panel (powered by Claude API)
- 📱 Grid & List view toggle
- 🔔 Toast notifications
- 🎨 Playful kids-friendly design

---

## 🛠 Tech Stack
- React 18
- React Router v6
- Plain CSS (no Tailwind, no styled-components)
- Anthropic Claude API (AI Panel)

---

## 📦 To Make It Production-Ready
| Feature | Tool |
|---|---|
| Real product data | Firebase / MongoDB |
| Real auth | Firebase Auth / Supabase |
| Real images | Cloudinary / AWS S3 |
| Payments | Razorpay |
| State management | Redux Toolkit |
