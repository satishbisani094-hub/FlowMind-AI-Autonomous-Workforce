# FlowMind AI – Production Deployment Guide

This guide details step-by-step instructions for deploying FlowMind AI to production hosting providers.

---

## 1. Database Setup (Supabase PostgreSQL)

1. Sign up at [Supabase.com](https://supabase.com).
2. Create a new project and navigate to **SQL Editor**.
3. Copy the contents of `database/schema.sql` and execute the query.
4. Copy the contents of `database/seed.sql` and execute the query.
5. Copy your PostgreSQL connection string from **Project Settings -> Database -> Connection String (URI)**.

---

## 2. Backend Deployment (Render / Railway / Heroku)

### Render Deployment:
1. Connect your GitHub repository to [Render.com](https://render.com).
2. Create a **Web Service** pointing to the `backend/` directory.
3. Build Command: `npm install`
4. Start Command: `node src/server.js`
5. Configure Environment Variables:
   - `PORT=5000`
   - `NODE_ENV=production`
   - `JWT_SECRET=your_secure_production_secret`
   - `GEMINI_API_KEY=your_google_gemini_api_key`
   - `DATABASE_URL=postgres://postgres:...@db.supabase.co:5432/postgres`
   - `FRONTEND_URL=https://flowmind-ai.vercel.app`

---

## 3. Frontend Deployment (Vercel)

### Vercel Deployment:
1. Connect your repository to [Vercel](https://vercel.com).
2. Root Directory: `frontend`
3. Framework Preset: **Vite**
4. Build Command: `npm run build`
5. Output Directory: `dist`
6. Deploy! Vercel will automatically route `/api` requests via `vite.config.js` or rewrite rules to your production Render API backend.
