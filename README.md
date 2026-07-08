# LinkForge 🔗

LinkForge is a high-performance, modern URL shortening and real-time click analytics platform. Designed as a modular full-stack application, it allows users to paste long URLs, generate secure short URLs, configure link expiration rules, and dynamically download custom QR codes. The project is split into a robust Node.js/Express backend API and a premium utility-focused React SPA.

---

## 🚀 Key Features

* **Secure ID Generation**: Replaced deprecated `shortid` package with cryptographically secure 8-character unique **Nano ID** hashes.
* **Link Expiration Control**: Supports relative expiration presets (`1 Hour`, `1 Day`, `7 Days`, `30 Days`, `Never`) and custom Date/Time inputs. Returns standard HTTP `410 Gone` if accessed after expiration.
* **On-the-Fly QR Codes**: Generates high-quality PNG QR codes pointing to redirection links immediately upon URL creation, allowing safe CORS-compliant client-side downloads.
* **O(1) Click Analytics**: Tracks total click counts in constant time ($O(1)$) and appends visit timestamps to MongoDB document arrays.
* **Interactive Analytics Dashboard**: Renders interactive Recharts line charts plotting click volumes over time and displays scrollable chronological activity logs.
* **Premium SaaS UI**: Light/Dark theme toggler built on custom vanilla CSS, utilizing **Space Grotesk** (headings) and **Inter** (body) fonts.

---

## 🛠️ Tech Stack

### Backend
* **Runtime**: Node.js
* **Framework**: Express.js
* **Database**: MongoDB Atlas (NoSQL)
* **ODM**: Mongoose
* **Libraries**: `nanoid` (unique slugs), `qrcode` (PNG generation), `cors` (cross-origin middleware)

### Frontend
* **Build Tool**: Vite + Rolldown
* **Library**: React
* **Router**: React Router DOM (v7)
* **Charts**: Recharts (responsive SVG charts)
* **Icons**: Lucide React
* **Styling**: Vanilla CSS (glassmorphism variables, dark mode first)

---

## 📂 Project Architecture

```text
LinkForge/
├── backend/
│   ├── connect.js         # MongoDB connection config
│   ├── index.js           # Express app, static routing, redirection controllers
│   ├── package.json       # Backend script commands & dependencies
│   ├── models/
│   │   └── url.js         # URL schema definition (expiry date, totalClicks, log arrays)
│   ├── routes/
│   │   └── url.js         # REST endpoints for creation & analytics fetch
│   └── controllers/
│       └── url.js         # Business logic for short URL & QR png compilation
└── frontend/
    ├── src/
    │   ├── components/    # Reusable layout and dashboard components
    │   ├── pages/         # Home.jsx (shortener) and Analytics.jsx (charts)
    │   ├── services/      # api.js fetch client
    │   ├── utils/         # validateUrl and formatDate helper methods
    │   ├── App.jsx        # Routing configuration and theme management
    │   └── index.css      # SaaS glassmorphism CSS styling
    ├── index.html
    └── package.json
```

---

## ⚡ API Specifications

### 1. Shorten URL
* **Route**: `POST /url`
* **Body (JSON)**:
  ```json
  {
    "url": "https://github.com/iamtheharsh/LinkForge",
    "expiresIn": "7d"
  }
  ```
* **Response (JSON)**:
  ```json
  {
    "shortURL": "http://localhost:8001/LrKrL3kH",
    "qrCode": "http://localhost:8001/qr/LrKrL3kH.png",
    "expiresAt": "2026-07-15T17:40:55.493Z"
  }
  ```

### 2. URL Redirection
* **Route**: `GET /:shortId`
* **Flow**: Checks database. If expired, returns `410 Gone`. If valid, increments click count, pushes a new timestamp audit log, and performs an HTTP `302` redirect.

### 3. Click Analytics
* **Route**: `GET /url/analytics/:shortId`
* **Response (JSON)**:
  ```json
  {
    "totalClicks": 142,
    "expiresAt": "2026-07-15T17:40:55.493Z",
    "qrCodeURL": "http://localhost:8001/qr/LrKrL3kH.png",
    "createdAt": "2026-07-08T17:40:55.493Z",
    "analytics": [
      { "timestamp": 1720448154123 }
    ]
  }
  ```

---

## 🔧 Installation & Local Setup

### Prerequisites
* Node.js (v18 or higher)
* MongoDB (Local instance or Atlas Connection URI)

### 1. Set Up Backend
1. Navigate to `/backend` directory.
2. Install dependencies:
   ```bash
   cd backend
   npm install
   ```
3. Start the Express server:
   ```bash
   npm run dev
   ```
   *The backend will bind to port `8001` and verify the MongoDB connection.*

### 2. Set Up Frontend
1. Navigate to `/frontend` directory.
2. Install dependencies:
   ```bash
   cd ../frontend
   npm install
   ```
3. Start the Vite dev server:
   ```bash
   npm run dev
   ```
   *Access the web application in your browser at `http://localhost:5173`.*

---

## 🎨 System Flow Diagram

```text
                  [ Client Browser ]
                          │
         POST /url        │       GET /abc12345
      (Create Link)       │       (Redirection)
                          ▼
                  [ Express Server ]
                   /             \
                  /               \
                 /                 \
  [ Save QR PNG to Disk ]       [ Fetch URL mapping ]
                 \                 /
                  \               /
                   ▼             ▼
               [ MongoDB Atlas Cluster ]
```
