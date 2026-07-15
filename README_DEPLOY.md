# Affiguru VPS Deployment Guide

This guide will help you deploy the Affiguru application on your VPS.

## Requirements

1. **Node.js**: Version 18 or higher.
2. **MongoDB**: Installed locally or a connection string to MongoDB Atlas.
3. **PM2**: `npm install -g pm2`

## Deployment Steps

1. **Clone the repository**:
   ```bash
   git clone <your-repo-url>
   cd Affiguru
   ```

2. **Install all dependencies**:
   ```bash
   npm run install-all
   ```

3. **Build everything**:
   ```bash
   npm run build-all
   ```

4. **Configure environment variables**:
   Modify the `ecosystem.config.js` in the root directory OR create a `.env` in the `backend` folder with your production details (PORT, MONGO_URI, SMTP).

5. **Start with PM2**:
   ```bash
   npm run start-prod
   ```

## Nginx Configuration (Recommended)

If you are using Nginx as a reverse proxy, use the following configuration:

```nginx
server {
    listen 80;
    server_name your-domain.com;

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

## Maintenance

- **Restart**: `pm2 restart affiguru-backend`
- **Logs**: `pm2 logs affiguru-backend`
- **Stop**: `pm2 stop affiguru-backend`
