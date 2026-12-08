# The Lost & Found Detective

> **"Lost something? Let AI help bring it back."**

A modern MERN stack foundation (MongoDB, Express.js, React + Vite, Node.js, JavaScript) for reporting lost & found items, searching demo reports with real photographs, comparing distinguishing item attributes, and preparing safe ownership verification.

---

## Project Structure

```text
lost or stolen/
├── frontend/                  # React + Vite + Tailwind CSS + React Router (JavaScript)
│   ├── public/images/         # Local genuine item photographs + fallback SVG
│   ├── src/
│   │   ├── components/        # Navbar, Footer, Button, StateView, GlobalSearch, Modal
│   │   ├── data/              # Demo data (clearly labelled DEMO DATA)
│   │   ├── pages/             # Home, Report Lost, Report Found, Dashboard, Matches, Chat
│   │   └── routes/            # Centralized React Router configuration
│   └── package.json
│
├── backend/                   # Node.js + Express + Mongoose + dotenv + CORS (JavaScript)
│   ├── src/
│   │   ├── config/            # Environment & MongoDB Mongoose connection helpers
│   │   ├── controllers/       # Route controllers (health check)
│   │   ├── middleware/        # 404 & centralized error handling
│   │   ├── models/            # Mongoose ItemReport schema foundation
│   │   ├── routes/            # Express API routes
│   │   ├── app.js             # Express app configuration
│   │   └── server.js          # HTTP server & DB startup
│   ├── .env.example
│   └── package.json
└── README.md
```

---

## Running Frontend and Backend Independently

### 1. Run the Frontend (`frontend/`)

```powershell
cd frontend
npm install
npm run dev
```

- Opens at `http://localhost:5173/`
- Available checks:
  - `npm run lint` — runs `oxlint`
  - `npm run build` — builds production bundle in `frontend/dist/`

### 2. Run the Backend (`backend/`)

```powershell
cd backend
npm install
copy .env.example .env   # Optional: add your MongoDB Atlas URI to connect a database
npm run dev
```

- API listens on `http://localhost:5000` (or `PORT` from `.env`)
- Health check endpoint: `GET http://localhost:5000/api/health`
- **MongoDB note:** If `MONGODB_URI` is not configured in `backend/.env`, the Express server runs cleanly in foundation mode (`database.configured: false`) without crashing or exposing credentials.

### Connecting MongoDB Atlas

1. Create a free cluster on [MongoDB Atlas](https://www.mongodb.com/atlas) and obtain your connection string.
2. Copy `backend/.env.example` to `backend/.env`.
3. Replace `MONGODB_URI` with your private Atlas connection string (keep `.env` uncommitted).
4. Restart the backend (`npm run dev`) and verify `GET http://localhost:5000/api/health` reports `"database": { "configured": true, "state": "connected" }`.

---

## Current Scope & Limitations

- All item listings, match confidence percentages, and chat conversations in `frontend/src/data/mockData.js` are **DEMO DATA** (simulated client-side only).
- Real AI visual/semantic matching, persistent MongoDB CRUD endpoints, user authentication, and real-time WebSocket chat are not yet implemented.
