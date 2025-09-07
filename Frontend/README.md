# 🎂 ABC Frontend (React + Vite + Tailwind)

The frontend UI for **Adama Bakery & Cake (ABC)**.  
A mobile-first progressive web app (PWA) that allows customers to browse cakes, place orders, and pay securely.  

---

## 🚀 Features
- **Customer Dashboard**: Browse products, customize orders, checkout  
- **Owner Dashboard**: Add/edit products, accept orders, send notifications  
- **Admin Dashboard**: Approve deletion requests, monitor platform  
- Real-time notifications and updates  
- Payment integration with **Chapa**  

---

## 📂 Folder Structure
```

frontend/
│── src/
│   ├── components/   # Reusable UI elements
│   ├── pages/        # Main views (Home, Orders, Profile, Admin)
│   ├── context/      # Auth & state management
│   ├── services/     # API calls (Axios, Chapa, etc.)
│   ├── App.jsx       # Root component
│   └── main.jsx      # Entry point
│── public/           # Assets & icons
│── package.json
│── README.md

````

---

## ⚙️ Installation
```bash
cd frontend
npm install
````

---

## ▶️ Running the App

```bash
npm run dev
```

App runs at:
👉 `http://localhost:5173`

---

## 🛠️ Tech Stack

* React 18 + Vite
* Tailwind CSS
* Axios (API integration)
* React Router (navigation)
* Web Push (notifications)

---

## 📱 Build for Production

```bash
npm run build
```
---
