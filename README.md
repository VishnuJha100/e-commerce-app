# TechBox — Full-Stack E-Commerce App

A complete full-stack electronics e-commerce storefront (**React + Vite + Tailwind CSS** frontend and **Node.js + Express** REST API backend) for laptops, mechanical keyboards, and gaming mice.

## Features

### Frontend (`frontend/`)
- Responsive editorial storefront with **Home**, **Collection**, **Product Detail**, **Cart**, **Checkout**, **Orders**, **About**, **Contact**, and **Login / Sign Up** pages
- Working category/type filtering, live search bar, and price sorting
- Product gallery, specifications tab, live stock indicator, and verified **customer reviews**
- Guest cart persisted in `localStorage` that **automatically merges** into your account cart on sign-in
- Checkout with form validation, server-verified pricing, free shipping over ₹5,000, Cash on Delivery, and simulated Razorpay/Stripe demo checkout
- Order history with interactive **Track Order** status timeline
- Working **Newsletter** and **Contact** forms connected to the backend

### Backend (`backend/`)
- Express REST API with `helmet`, configurable `cors`, `bcryptjs` password hashing, and **JWT authentication**
- Persistent JSON file store (`backend/data/store.json`) with automatic seeding — zero external database required to run locally
- Full route suite:
  - `GET /ping` & `GET /api/ping` (also `HEAD /ping`) — ultra-lightweight keep-alive endpoint (`200 pong`, zero DB/store work)
  - `GET /api/health`
  - `GET /api/products` (search, category, type, sort, bestSeller filters) & `GET /api/products/:id`
  - `POST /api/products/:id/reviews` (authenticated)
  - `POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/me`
  - `GET /api/cart`, `POST /api/cart/add`, `PUT /api/cart/update`, `POST /api/cart/sync`
  - `POST /api/orders`, `GET /api/orders`, `GET /api/orders/:id`
  - `POST /api/newsletter`, `POST /api/contact`
- **Demo Account:** `demo@techbox.store` / `demo1234`

## Local Development

Run both servers in separate terminals:

```bash
# 1. Start the backend API (http://localhost:4000)
cd backend
npm install
npm run dev

# 2. Start the frontend dev server (http://localhost:5173)
cd frontend
npm install
npm run dev
```

Vite automatically proxies `/api` requests to `http://localhost:4000` in development.

## Free Deployment Guide

### 1. Deploy Backend on Render (Free Tier)
1. Push this repo to GitHub and create a new **Web Service** (or Blueprint) in Render pointing to this repo.
2. Render automatically picks up `render.yaml` (`rootDir: backend`, `buildCommand: npm install`, `startCommand: npm start`, auto-generated `JWT_SECRET`).
3. Note your deployed URL, e.g. `https://techbox-backend.onrender.com`.

### 2. Deploy Frontend on Vercel or Netlify (Free Tier)
- **Vercel:** Import this repo, set **Root Directory** to `frontend`, add environment variable `VITE_API_URL=https://techbox-backend.onrender.com`. `frontend/vercel.json` handles SPA routing and security headers.
- **Netlify:** Import this repo, set **Base directory** to `frontend`, add `VITE_API_URL=https://techbox-backend.onrender.com`. `frontend/netlify.toml` handles build, redirects, and headers.

### 3. Lock CORS
In Render → Environment, set `CLIENT_URL` to your deployed frontend URL (comma-separated if multiple).

### 4. Keep Backend Awake (Optional)
Free Render services spin down after 15 minutes of inactivity. Point a free external cron monitor (e.g., [cron-job.org](https://cron-job.org) or [UptimeRobot](https://uptimerobot.com)) at:

```text
https://techbox-backend.onrender.com/ping
```

Schedule a `GET` or `HEAD` request every **10–14 minutes**. The `/ping` route returns `200 OK` (`pong`) with `Cache-Control: no-store` and skips all database/store work.

> **Note:** On Render's free tier, local disk storage resets on cold restarts, so demo/new data re-seeds automatically to the clean initial catalog on restart. For persistent production orders across restarts, connect a free database such as MongoDB Atlas or Neon Postgres.

## Author

Vishnu Deb Jha
