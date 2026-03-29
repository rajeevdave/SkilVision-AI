#!/usr/bin/env bash
# ─────────────────────────────────────────────────────────────────────────────
# SkinVision AI — Start Script
# Starts backend + frontend dev server
# Usage: bash start.sh
# ─────────────────────────────────────────────────────────────────────────────
set -euo pipefail

GREEN="\033[0;32m"; YELLOW="\033[1;33m"; NC="\033[0m"
log()  { echo -e "${GREEN}✓ $1${NC}"; }
warn() { echo -e "${YELLOW}⚠ $1${NC}"; }

# Check .env
if [ ! -f .env ]; then
    cp .env.example .env
    warn ".env created from template — please fill in your values"
    warn "Especially: DATABASE_URL and GEMINI_API_KEY"
fi

# Install deps if needed
if [ ! -d node_modules ]; then
    log "Installing Node.js dependencies..."
    npm install
fi

# Generate Prisma client
log "Generating Prisma client..."
npx prisma generate

# Run DB migrations
log "Running database migrations..."
npx prisma migrate deploy 2>/dev/null || npx prisma db push

# Build frontend
log "Building frontend..."
cd frontend && npm ci --quiet && VITE_API_URL=/api npm run build && cd ..

# Start server
log "Starting SkinVision AI..."
echo ""
echo "  App:    http://localhost:3000"
echo "  Health: http://localhost:3000/api/health"
echo ""

node server/index.js
