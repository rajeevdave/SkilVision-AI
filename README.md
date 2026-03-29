# SkinVision AI — Node.js Full Stack

React + Node.js + Express + PostgreSQL + Gemini AI

## Quick Start (Local)

### 1. Install PostgreSQL

Windows: Download from https://www.postgresql.org/download/windows/
Create a database called `skinvision`.

### 2. Setup

```bash
cp .env.example .env
# Edit .env: set DATABASE_URL and GEMINI_API_KEY
```

### 3. Install and run

```bash
npm install
npm run db:generate
npx prisma db push
npm run build
npm start
```

Open http://localhost:3000

## Project Structure

```
skinvision-ai/
├── server/
│   ├── index.js              ← Express app entry point
│   ├── db.js                 ← Prisma database client
│   ├── routes/
│   │   ├── analyze.js        ← POST /api/analyze
│   │   ├── history.js        ← GET  /api/history/:userId
│   │   └── health.js         ← GET  /api/health
│   ├── services/
│   │   ├── cvService.js      ← Python CV subprocess
│   │   ├── geminiService.js  ← Gemini AI recommendations
│   │   ├── scoreService.js   ← Skin health scoring
│   │   └── classifierService.js ← Skin type + issues
│   └── middleware/
│       └── errorHandler.js
├── scripts/
│   └── cv_analyze.py         ← Python CV bridge script
├── prisma/
│   └── schema.prisma         ← PostgreSQL schema
├── frontend/                 ← React app (existing)
├── .env.example
├── start.sh                  ← Development start
└── deploy_vps.sh             ← MilesWeb deployment
```

## Deploy to MilesWeb VPS

```bash
# 1. SSH into your server
ssh root@YOUR_SERVER_IP

# 2. Clone your repo
git clone https://github.com/yourname/skinvision-ai.git
cd skinvision-ai

# 3. Set up .env
cp .env.example .env && nano .env

# 4. Deploy
bash deploy_vps.sh
```

App runs on port 80 — no Nginx needed!

## Environment Variables

| Variable | Description |
|---|---|
| `DATABASE_URL` | PostgreSQL connection string |
| `GEMINI_API_KEY` | Google AI Studio key (free) |
| `PORT` | Server port (default 3000) |
| `PYTHON_PATH` | Python executable path |
| `CV_BACKEND_PATH` | Path to skinvision-backend folder |
