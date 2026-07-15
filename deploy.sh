#!/bin/bash
git pull origin main
npm run install-all
npm run build-all
pm2 restart ecosystem.config.js --env production
