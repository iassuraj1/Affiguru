# 🚀 Affiguru VPS Deployment Handbook

Follow these exact steps when you are logged into your VPS (via SSH) to get your website live.

## Step 1: Prepare the VPS (Ubuntu/Debian)

Run these commands to install the necessary software:

```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install Node.js (v20)
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs

# Install MongoDB
sudo apt-get install -y mongodb

# Install PM2 (Process Manager)
sudo npm install -g pm2
```

## Step 2: Get Your Code

```bash
# Clone your project
git clone <YOUR_REPO_URL>
cd Affiguru
```

## Step 3: Fast Deployment (The 3 Commands)

I have simplified the process into just 3 commands from the root folder:

1. **Install everything**:
   ```bash
   npm run install-all
   ```

2. **Build for production**:
   ```bash
   npm run build-all
   ```

3. **Start the server**:
   ```bash
   npm run start-prod
   ```

## Step 4: Configure your Domain (Optional but Recommended)

If you have a domain, install **Nginx**:
```bash
sudo apt install nginx
```

Then create a config file:
```bash
sudo nano /etc/nginx/sites-available/affiguru
```

Paste this (replace `yourdomain.com`):
```nginx
server {
    listen 80;
    server_name yourdomain.com;

    location / {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

Enable it and restart Nginx:
```bash
sudo ln -s /etc/nginx/sites-available/affiguru /etc/nginx/sites-enabled/
sudo systemctl restart nginx
```

---

## 💡 Important Tips
- **Environment Variables**: Edit `backend/.env` on the VPS to add your real MongoDB URI and SMTP email credentials.
- **Check Status**: Run `pm2 status` to see if your app is running.
- **View Logs**: Run `pm2 logs` to see any errors.
