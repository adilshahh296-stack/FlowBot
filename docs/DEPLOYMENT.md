# Deployment Guide

## Pre-Deployment Checklist

- [ ] All tests passing
- [ ] Environment variables configured
- [ ] Database backups created
- [ ] Code reviewed
- [ ] Dependencies updated
- [ ] Security audit completed

## Backend Deployment

### Prerequisites
- Node.js 16+ installed on server
- PM2 for process management
- Nginx or Apache for reverse proxy

### Deployment Steps

1. **SSH into server**
   ```bash
   ssh user@your-server.com
   ```

2. **Clone repository**
   ```bash
   git clone your-repo-url
   cd n8n-automation-platform/backend
   ```

3. **Install dependencies**
   ```bash
   npm install
   npm run build
   ```

4. **Setup environment**
   ```bash
   cp .env.example .env
   # Edit .env with production values
   nano .env
   ```

5. **Start with PM2**
   ```bash
   npm install -g pm2
   pm2 start server.js --name "n8n-backend"
   pm2 save
   pm2 startup
   ```

6. **Configure Nginx reverse proxy**
   ```nginx
   server {
       listen 80;
       server_name api.yourdomain.com;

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

7. **Enable HTTPS with Let's Encrypt**
   ```bash
   sudo apt-get install certbot python3-certbot-nginx
   sudo certbot --nginx -d api.yourdomain.com
   ```

## Frontend Deployment

### Option 1: Static Hosting (Recommended for SPA)

1. **Build application**
   ```bash
   cd frontend
   npm run build
   ```

2. **Deploy to Netlify**
   - Connect GitHub repository
   - Set build command: `cd frontend && npm run build`
   - Deploy

3. **Or deploy to Vercel**
   - Push to GitHub
   - Connect Vercel
   - Auto-deploys on push

4. **Or deploy to AWS S3 + CloudFront**
   ```bash
   # Build
   npm run build
   
   # Upload to S3
   aws s3 sync frontend/build s3://your-bucket-name
   
   # Invalidate CloudFront
   aws cloudfront create-invalidation --distribution-id YOUR_ID --paths "/*"
   ```

### Option 2: Self-Hosted

1. **Build application**
   ```bash
   cd frontend
   npm run build
   ```

2. **Setup Nginx**
   ```nginx
   server {
       listen 80;
       server_name yourdomain.com;

       root /var/www/n8n-frontend/build;
       index index.html;

       location / {
           try_files $uri /index.html;
       }

       location /api {
           proxy_pass http://api.yourdomain.com;
       }
   }
   ```

3. **Enable HTTPS**
   ```bash
   sudo certbot --nginx -d yourdomain.com
   ```

## Database Deployment

### MongoDB Atlas (Cloud)

1. **Create cluster**
   - Go to MongoDB Atlas
   - Create new organization/project
   - Build a cluster

2. **Get connection string**
   - Click "Connect"
   - Choose "Connect your application"
   - Copy connection string

3. **Update backend environment**
   ```
   MONGODB_URI=mongodb+srv://user:password@cluster.mongodb.net/database
   ```

### Self-Hosted MongoDB

1. **Install MongoDB**
   ```bash
   sudo apt-get install -y mongodb-org
   ```

2. **Configure security**
   ```bash
   # Enable authentication
   sudo nano /etc/mongod.conf
   
   # Add to config
   security:
     authorization: "enabled"
   ```

3. **Create admin user**
   ```bash
   mongo admin
   db.createUser({user: "admin", pwd: "password", roles: ["root"]})
   ```

4. **Setup backups**
   ```bash
   # Automatic daily backups
   0 2 * * * mongodump --out /backups/$(date +\%Y\%m\%d)
   ```

## SSL/TLS Configuration

1. **Install Let's Encrypt certificate**
   ```bash
   sudo apt-get install certbot
   sudo certbot certonly --standalone -d yourdomain.com -d api.yourdomain.com
   ```

2. **Configure Nginx with SSL**
   ```nginx
   server {
       listen 443 ssl http2;
       server_name yourdomain.com;

       ssl_certificate /etc/letsencrypt/live/yourdomain.com/fullchain.pem;
       ssl_certificate_key /etc/letsencrypt/live/yourdomain.com/privkey.pem;

       ssl_protocols TLSv1.2 TLSv1.3;
       ssl_ciphers HIGH:!aNULL:!MD5;
   }

   # Redirect HTTP to HTTPS
   server {
       listen 80;
       server_name yourdomain.com;
       return 301 https://$server_name$request_uri;
   }
   ```

3. **Auto-renew certificates**
   ```bash
   sudo certbot renew --quiet --no-self-upgrade
   
   # Add to crontab
   0 12 * * * /usr/bin/certbot renew --quiet
   ```

## Monitoring and Maintenance

### Application Monitoring
```bash
# Check PM2 status
pm2 status

# View logs
pm2 logs n8n-backend

# Monitor resources
pm2 monit
```

### Database Monitoring
```bash
# Check MongoDB status
sudo systemctl status mongod

# View logs
tail -f /var/log/mongodb/mongod.log

# Backup database
mongodump --out /backups/$(date +%Y%m%d)
```

### Server Monitoring
```bash
# Install and run Prometheus
# Install and run Grafana
# Setup alerts for critical metrics
```

## Rollback Procedure

1. **Database**
   ```bash
   # Restore from backup
   mongorestore /backups/backup-date
   ```

2. **Backend**
   ```bash
   # Checkout previous version
   git checkout previous-version
   npm install
   pm2 restart n8n-backend
   ```

3. **Frontend**
   ```bash
   # Redeploy previous build
   # On Netlify/Vercel: revert to previous deployment
   # On S3: sync previous build files
   ```

## Production Checklist

- [ ] Database backups configured
- [ ] Monitoring alerts setup
- [ ] Error tracking (Sentry)
- [ ] Performance monitoring
- [ ] Security headers configured
- [ ] Rate limiting enabled
- [ ] API logging enabled
- [ ] CORS properly configured
- [ ] SSL certificate valid
- [ ] Firewall rules configured
- [ ] Auto-scaling configured (if needed)

## Disaster Recovery

1. **Data Loss**
   - Restore from latest backup
   - Notify affected users
   - Verify data integrity

2. **Service Down**
   - Check logs for errors
   - Restart services
   - Failover to backup server

3. **Security Breach**
   - Isolate affected systems
   - Rotate credentials
   - Update security group rules
   - Audit logs

## Support and Maintenance

- Monitor error rates
- Review performance metrics
- Update dependencies monthly
- Run security audits
- Backup data daily
- Review logs weekly
