#!/usr/bin/env bash
# ─────────────────────────────────────────────────────────────────────────────
# SkinVision AI — VPS Deploy Script (No Docker, No Nginx)
# Node.js serves everything on port 80 via PM2
# Usage: bash deploy_vps.sh
# ─────────────────────────────────────────────────────────────────────────────
set -euo pipefail

GREEN="\033[0;32m"; YELLOW="\033[1;33m"; NC="\033[0m"
log()  { echo -e "${GREEN}[$(date '+%H:%M:%S')] ✓ $1${NC}"; }
warn() { echo -e "${YELLOW}[$(date '+%H:%M:%S')] ⚠ $1${NC}"; }

# ── Install system dependencies ───────────────────────────────────────────────
log "Installing system dependencies..."
sudo apt-get update -q
sudo apt-get install -y --no-install-recommends \
    curl git build-essential \
    python3.11 python3.11-venv python3-pip \
    libgl1-mesa-glx libglib2.0-0 libgomp1 \
    ufw

# ── Install Node.js 20 ────────────────────────────────────────────────────────
if ! command -v node &>/dev/null || [[ $(node --version) < "v20" ]]; then
    log "Installing Node.js 20..."
    curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
    sudo apt-get install -y nodejs
fi
log "Node.js $(node --version) ready"

# ── Install PM2 (process manager) ─────────────────────────────────────────────
if ! command -v pm2 &>/dev/null; then
    log "Installing PM2..."
    sudo npm install -g pm2
fi

# ── Install Python packages ───────────────────────────────────────────────────
log "Installing Python CV dependencies..."
pip3 install --user \
    opencv-python-headless mediapipe numpy pillow \
    --quiet

# ── Firewall ──────────────────────────────────────────────────────────────────
log "Configuring firewall..."
sudo ufw allow ssh
sudo ufw allow 80/tcp
sudo ufw allow 443/tcp
sudo ufw --force enable

# ── Check .env ────────────────────────────────────────────────────────────────
[ -f .env ] || { warn "Copy .env.example to .env and fill in values first!"; exit 1; }

# ── Install Node.js dependencies ──────────────────────────────────────────────
log "Installing Node.js dependencies..."
npm ci --production

# ── Generate Prisma client + migrate ──────────────────────────────────────────
log "Setting up database..."
npx prisma generate
npx prisma migrate deploy

# ── Build frontend ────────────────────────────────────────────────────────────
log "Building React frontend..."
cd frontend && npm ci --quiet && VITE_API_URL=/api npm run build && cd ..

# ── Start with PM2 on port 80 ─────────────────────────────────────────────────
log "Starting server with PM2..."
pm2 stop skinvision 2>/dev/null || true
PORT=80 pm2 start server/index.js \
    --name skinvision \
    --instances 1 \
    --max-memory-restart 400M \
    --restart-delay 3000

pm2 save
sudo pm2 startup systemd -u $USER --hp $HOME 2>/dev/null || true

log "Deployment complete!"
echo ""
echo "  App:     http://$(curl -s ifconfig.me 2>/dev/null || echo YOUR_IP)"
echo "  Health:  http://$(curl -s ifconfig.me 2>/dev/null || echo YOUR_IP)/api/health"
echo ""
echo "  Logs:    pm2 logs skinvision"
echo "  Restart: pm2 restart skinvision"
echo "  Status:  pm2 status"
