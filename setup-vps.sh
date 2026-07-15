#!/bin/bash
# Affiguru VPS Provisioning Script
# Run this script on a fresh Ubuntu/Debian server as root/sudo.

# Exit on error
set -e

echo "🚀 Starting Affiguru VPS Provisioning..."

echo "1. Updating System Packages..."
sudo apt update && sudo apt upgrade -y

echo "2. Installing Node.js (v20)..."
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs

echo "3. Installing PM2 Process Manager..."
sudo npm install -g pm2

echo "4. Installing MongoDB..."
sudo apt-get install -y gnupg curl
curl -fsSL https://www.mongodb.org/static/pgp/server-7.0.asc | \
   sudo gpg -o /usr/share/keyrings/mongodb-server-7.0.gpg --dearmor || true
echo "deb [ arch=amd64,arm64 signed-by=/usr/share/keyrings/mongodb-server-7.0.gpg ] https://repo.mongodb.org/apt/ubuntu jammy/mongodb-org/7.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-7.0.list
sudo apt-get update
sudo apt-get install -y mongodb-org || sudo apt-get install -y mongodb
sudo systemctl start mongod || sudo systemctl start mongodb
sudo systemctl enable mongod || sudo systemctl enable mongodb

echo "5. Installing Nginx..."
sudo apt install -y nginx

echo "6. Configuring Nginx Reverse Proxy..."
DOMAIN_NAME="yourdomain.com"
read -p "Enter your domain name (or press Enter to skip Nginx routing config): " input_domain
if [ ! -z "$input_domain" ]; then
    DOMAIN_NAME=$input_domain
    sudo tee /etc/nginx/sites-available/affiguru > /dev/null <<EOF
server {
    listen 80;
    server_name $DOMAIN_NAME;

    location / {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade \$http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host \$host;
        proxy_cache_bypass \$http_upgrade;
    }
}
EOF
    sudo ln -sf /etc/nginx/sites-available/affiguru /etc/nginx/sites-enabled/
    sudo systemctl restart nginx
    echo "✅ Nginx properly configured for $DOMAIN_NAME!"
else
    echo "⏭️  Skipping Nginx auto-configuration."
fi

echo "✅ VPS Provisioning Complete!"
echo "Next step: Clone your code and run './deploy.sh' to launch your app."
