# Passport Expert — Indian Documentation Consultancy Platform

Production-ready MERN stack web platform for **Passport Expert**, featuring an interactive Document Advisor, real-time Application Status Tracker, consultation lead capture, authenticated Client Portal (`/dashboard`), and role-protected Admin CRM (`/admin`).

> **Disclaimer:** Passport Expert is an independent documentation consultancy and is not affiliated with Passport Seva or any government portal.

---

## Project Structure

```
passport_expert/
├── client/                 # React 18 (Vite) + Tailwind CSS + Framer Motion + RHF/Zod
│   ├── src/
│   │   ├── components/     # Navbar, Hero, Services, Checklist Drawer, Tracker, Forms, Footer
│   │   ├── context/        # AuthContext, ToastContext
│   │   ├── data/           # Centralized services, checklists, stages, FAQs
│   │   ├── pages/          # HomePage, LoginPage, DashboardPage, AdminPage
│   │   └── services/       # Axios API instance & auth token interceptor
│   ├── vercel.json         # SPA fallback rewrite for Vercel
│   └── .env.example
└── server/                 # Node.js + Express + MongoDB (Mongoose) + JWT + Zod
    ├── src/
    │   ├── config/         # MongoDB connection
    │   ├── middleware/     # Auth (JWT + RBAC), NoSQL sanitize, rateLimiters, errorHandler
    │   ├── models/         # User, Query, Application schemas
    │   ├── routes/         # health, auth, queries, applications, admin
    │   ├── utils/          # asyncHandler, Zod validators
    │   ├── index.js        # Hardened Express server entry
    │   └── seed.js         # Demo admin, client & PE-2026-1042 seed script
    └── .env.example
```

---

## Local Development Setup

### 1. Prerequisites
- Node.js `v20+` and npm `v10+`
- A free [MongoDB Atlas](https://www.mongodb.com/atlas) cluster (M0 Free Tier)

### 2. Backend (`server/`)
```bash
cd server
npm install
cp .env.example .env
```
Edit `server/.env`:
- `MONGODB_URI`: Your MongoDB Atlas connection string
- `JWT_SECRET`: A 64-character random secret (`node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`)
- `CLIENT_URL`: `http://localhost:5173`

Seed demo admin, client, and sample application (`PE-2026-1042`):
```bash
npm run seed
npm run dev
```
API runs at `http://localhost:5000` (health check: `GET /api/health`).

### 3. Frontend (`client/`)
```bash
cd client
npm install
cp .env.example .env
npm run dev
```
Frontend runs at `http://localhost:5173` (Vite proxies `/api` to `localhost:5000`).

---

## ₹0 Free-Tier Production Deployment

### 1. Database — MongoDB Atlas (₹0)
1. Create an **M0 Sandbox** cluster on MongoDB Atlas.
2. Add a database user and allow Network Access (`0.0.0.0/0` for Render dynamic IPs).
3. Copy the connection URI into Render's `MONGODB_URI` env var.

### 2. Backend — Render Web Service (₹0)
1. Connect your GitHub repo to [Render](https://render.com) → **New Web Service**.
2. Set **Root Directory** to `server`.
3. **Build Command:** `npm install`
4. **Start Command:** `npm start`
5. Add Environment Variables: `NODE_ENV=production`, `MONGODB_URI`, `JWT_SECRET`, `CLIENT_URL=https://your-app.vercel.app`.
6. Optional: Use a free uptime monitor (e.g., UptimeRobot) pinging `https://your-api.onrender.com/api/health` every 10 minutes to prevent cold starts.

### 3. Frontend — Vercel (₹0)
1. Import the repo on [Vercel](https://vercel.com).
2. Set **Root Directory** to `client` (Framework Preset: **Vite**).
3. Add Environment Variable: `VITE_API_URL=https://your-api.onrender.com/api` and `VITE_WHATSAPP_NUMBER=919876543210`.
4. Deploy (`client/vercel.json` handles React Router fallback routes automatically).

---

## Security Highlights
- `bcryptjs` password hashing (12 salt rounds), `passwordHash` excluded from all API JSON outputs.
- JWT authentication (`HttpOnly`, `SameSite`, `Secure` cookie + Bearer header support) with server-side `verifyAdmin` RBAC on `/api/admin/*`.
- Strict Zod input validation, recursive `$` / `.` NoSQL injection sanitization, `helmet()`, strict origin `cors()`, and `express-rate-limit` on auth, lead capture, and status lookup endpoints.
