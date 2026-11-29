#!/bin/bash
# 🚀 Jonah's USA Christmas Trains Atlas Deployment Script
set -e

export NVM_DIR="$HOME/.nvm"
[ -s "$NVM_DIR/nvm.sh" ] && . "$NVM_DIR/nvm.sh"

echo "=================================================="
echo "🎄 1. COMPILING JONAH'S CHRISTMAS TRAINS ATLAS..."
echo "=================================================="
npm run build

echo ""
echo "=================================================="
echo "📂 2. PUBLISHING STATIC CONTENT TO GOOGLE x20..."
echo "=================================================="
X20_DIR="/google/data/rw/users/me/melvinp/www/christmas-trains-atlas"

echo "Creating target x20 folder at: $X20_DIR"
mkdir -p "$X20_DIR"

echo "Copying fresh optimized bundle to x20..."
cp -r dist/* "$X20_DIR/"

echo ""
echo "=================================================="
echo "🎉 DEPLOYMENT COMPLETE!"
echo "=================================================="
echo "👉 Open on iPad:"
echo "https://melvinp.users.x20web.corp.google.com/www/christmas-trains-atlas/index.html"
echo "=================================================="
