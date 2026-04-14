# 🌾 AgriSmart — Smart Agriculture Management System (SAMS)

A full-stack web application for smart farm management with multilingual support, AI-based disease detection, voice chatbot, and IoT-ready irrigation module.

---

## 🖥️ Tech Stack

| Layer      | Technology                          |
|------------|--------------------------------------|
| Frontend   | React.js, Tailwind CSS, i18next      |
| Backend    | Node.js, Express.js                  |
| Database   | MySQL (via XAMPP)                    |
| Auth       | JWT + bcryptjs                       |
| Upload     | Multer                               |
| Voice      | Web Speech API (built-in browser)    |

---

## 📁 Folder Structure

```
sams/
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx        ← Sticky nav with language selector
│   │   │   └── Chatbot.jsx       ← Floating AI chatbot (voice + text)
│   │   ├── pages/
│   │   │   ├── Home.jsx          ← Hero + feature cards
│   │   │   ├── Login.jsx         ← Login with validation
│   │   │   ├── Signup.jsx        ← Registration with validation
│   │   │   ├── LandInfo.jsx      ← Add/view/delete land records
│   │   │   ├── LandPrep.jsx      ← Rule-based prep guide
│   │   │   ├── DiseaseDetection.jsx ← Image upload + AI analysis
│   │   │   ├── Schemes.jsx       ← Govt schemes with search
│   │   │   └── Irrigation.jsx    ← Coming Soon IoT page
│   │   ├── hooks/
│   │   │   └── useAuth.js        ← Auth context + JWT storage
│   │   ├── i18n/
│   │   │   └── i18n.js           ← EN / HI / TE translations
│   │   ├── App.js
│   │   └── index.js
│   ├── package.json
│   ├── tailwind.config.js
│   └── postcss.config.js
│
├── backend/
│   ├── config/
│   │   └── db.js                 ← MySQL connection
│   ├── routes/
│   │   ├── auth.js               ← /api/auth/register, /api/auth/login
│   │   ├── land.js               ← /api/land/add, /all, /:id
│   │   ├── disease.js            ← /api/disease/analyze
│   │   └── chatbot.js            ← /api/chatbot
│   ├── uploads/                  ← Auto-created for images
│   ├── server.js
│   ├── schema.sql                ← Run this in phpMyAdmin
│   ├── package.json
│   └── .env
```

---

## ⚙️ Setup Instructions

### STEP 1 — Install Prerequisites
- [Node.js 18+](https://nodejs.org)
- [XAMPP](https://apachefriends.org) (for MySQL)
- [VS Code](https://code.visualstudio.com)

---

### STEP 2 — Setup MySQL Database

1. Open **XAMPP Control Panel** → Start **Apache** and **MySQL**
2. Open browser → go to `http://localhost/phpmyadmin`
3. Click **New** → Create database named: `sams_db`
4. Click on `sams_db` → go to **SQL** tab
5. Paste and run the contents of `backend/schema.sql`

---

### STEP 3 — Setup Backend

Open a terminal in VS Code:

```bash
cd sams/backend
npm install
```

Edit `.env` if your MySQL password is different:
```
DB_PASS=yourpassword
```

Start the backend:
```bash
npm run dev
```

✅ You should see:
```
🚀 Server running on http://localhost:5000
✅ MySQL Connected
```

---

### STEP 4 — Setup Frontend

Open a **new terminal** in VS Code:

```bash
cd sams/frontend
npm install
npm start
```

✅ Browser opens at: `http://localhost:3000`

---

## 🌐 Pages & Features

| Page                | URL              | Feature                                      |
|---------------------|------------------|----------------------------------------------|
| Home                | `/`              | Hero, feature cards, smooth scroll           |
| Login               | `/login`         | Email/password auth with validation          |
| Signup              | `/signup`        | Registration with confirm password           |
| Water Irrigation    | `/irrigation`    | Coming Soon IoT dashboard                    |
| Land Info           | `/land-info`     | Add/view/delete land records (auth required) |
| Land Preparation    | `/land-prep`     | Rule-based preparation guide                 |
| Disease Detection   | `/disease`       | Upload image → get disease + recommendations |
| Govt Schemes        | `/schemes`       | Search + view 6 major schemes                |

---

## 🤖 Chatbot Usage

- Click the **🤖 button** at bottom-right of any page
- **Text mode**: Type question and press Enter or Send
- **Voice mode**: Click 🎤 microphone, speak your question
- **Voice output**: Bot response is spoken aloud automatically
- **Languages**: Works in English, Hindi, and Telugu

### Sample Questions
| Language | Question |
|----------|----------|
| English  | "How to irrigate rice?" |
| Hindi    | "गेहूं में कौन सी खाद डालें?" |
| Telugu   | "టమాటా వ్యాధి ఏమిటి?" |

---

## 🔬 Disease Detection

Supported crops: **Tomato, Wheat, Potato, Corn, Rice**

> Note: This uses rule-based logic for demo purposes. In production, connect a trained ML model (PlantVillage dataset) by replacing the disease selection logic in `backend/routes/disease.js`.

Results include:
- Disease name + description
- Fertilizer recommendation
- Pesticide recommendation  
- Prevention tips
- Budget options (Low / Medium / High) with buy links
- YouTube redirect button for treatment videos

---

## 🌍 Multilingual System

Click the 🌐 language selector in the navbar:
- 🇺🇸 **English** (default)
- 🇮🇳 **हिंदी** (Hindi)
- 🏴 **తెలుగు** (Telugu)

All UI text, chatbot responses, and form labels dynamically change. Language is saved in localStorage.

---

## 🔐 Authentication

- JWT stored in localStorage
- Password hashed with bcrypt (10 rounds)
- Token sent as `Authorization: Bearer <token>` header
- Protected routes redirect to `/login`

---

## 🔌 API Endpoints

### Auth
| Method | URL                   | Body                          |
|--------|-----------------------|-------------------------------|
| POST   | `/api/auth/register`  | `{name, email, password}`     |
| POST   | `/api/auth/login`     | `{email, password}`           |

### Land
| Method | URL              | Auth | Body / Notes           |
|--------|------------------|------|------------------------|
| POST   | `/api/land/add`  | ✅   | `{land_name, location, area, soil_type, current_crop}` |
| GET    | `/api/land/all`  | ✅   | Returns user's lands   |
| DELETE | `/api/land/:id`  | ✅   | Deletes land by ID     |

### Disease
| Method | URL                    | Body (multipart) |
|--------|------------------------|------------------|
| POST   | `/api/disease/analyze` | `image, crop, soil_type, location` |

### Chatbot
| Method | URL            | Body                         |
|--------|----------------|------------------------------|
| POST   | `/api/chatbot` | `{message, language}`        |

---

## 🔧 Troubleshooting

| Issue | Solution |
|-------|----------|
| `npm install` fails | Delete `node_modules` and retry |
| MySQL connection error | Check XAMPP MySQL is running, verify `.env` credentials |
| Port 3000/5000 busy | Change `PORT` in `.env` or kill the process |
| Voice not working | Use Chrome or Edge browser (Firefox has limited support) |
| Images not uploading | Make sure `backend/uploads/` folder exists |

---

## 🚀 Production Deployment

1. Build frontend: `cd frontend && npm run build`
2. Serve `build/` folder with Nginx or Express static serving
3. Use PM2 for backend: `pm2 start server.js --name sams-backend`
4. Use MySQL on cloud (PlanetScale / AWS RDS) for production DB

---

## 📞 Contact & Demo

Built for agricultural project demonstration.
Features: Authentication · Multilingual (EN/HI/TE) · Voice Chatbot · Disease Detection · Land Management · Government Schemes · IoT-Ready Irrigation
