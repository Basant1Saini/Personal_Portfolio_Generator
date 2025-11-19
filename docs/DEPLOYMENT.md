# Deployment Guide

## Prerequisites

- Node.js 18+ installed
- MongoDB instance (local or cloud)
- Git

## Environment Setup

### Backend Environment Variables

Create `.env` file in the `backend` directory:

```bash
# Database
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_super_secure_jwt_secret
JWT_EXPIRE=7d

# Server
PORT=5000
NODE_ENV=production
CLIENT_URL=https://your-frontend-domain.com

# Email (optional)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
```

### Frontend Environment Variables

Create `.env` file in the `frontend` directory:

```bash
VITE_API_URL=https://your-backend-domain.com/api
VITE_APP_NAME=Portfolio Generator
```

## Deployment Options

### 1. Heroku Deployment

#### Backend (Heroku)

1. Create a new Heroku app:
```bash
heroku create your-app-name-backend
```

2. Set environment variables:
```bash
heroku config:set MONGODB_URI=your_mongodb_uri
heroku config:set JWT_SECRET=your_jwt_secret
heroku config:set NODE_ENV=production
```

3. Deploy:
```bash
git subtree push --prefix backend heroku main
```

#### Frontend (Vercel)

1. Install Vercel CLI:
```bash
npm i -g vercel
```

2. Deploy:
```bash
cd frontend
vercel --prod
```

### 2. DigitalOcean Deployment

#### Using App Platform

1. Connect your GitHub repository
2. Configure build settings:
   - Backend: `cd backend && npm install && npm start`
   - Frontend: `cd frontend && npm install && npm run build`
3. Set environment variables in the dashboard

### 3. AWS Deployment

#### Backend (EC2)

1. Launch EC2 instance
2. Install Node.js and PM2:
```bash
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs
sudo npm install -g pm2
```

3. Clone and setup:
```bash
git clone your-repo
cd backend
npm install
pm2 start server.js --name "portfolio-backend"
```

#### Frontend (S3 + CloudFront)

1. Build the frontend:
```bash
cd frontend
npm run build
```

2. Upload to S3 bucket
3. Configure CloudFront distribution

### 4. Docker Deployment

1. Build and run with Docker Compose:
```bash
docker-compose up --build -d
```

## Database Setup

### MongoDB Atlas (Recommended)

1. Create account at [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Create a new cluster
3. Get connection string
4. Add to environment variables

### Local MongoDB

1. Install MongoDB Community Edition
2. Start MongoDB service:
```bash
# macOS
brew services start mongodb-community

# Ubuntu
sudo systemctl start mongod

# Windows
net start MongoDB
```

## SSL/HTTPS Setup

### Using Let's Encrypt (Certbot)

```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d your-domain.com
```

## Monitoring and Logging

### PM2 (Node.js Process Manager)

```bash
# Start application
pm2 start server.js --name "portfolio-app"

# Monitor
pm2 monit

# View logs
pm2 logs

# Restart
pm2 restart portfolio-app
```

## Performance Optimization

### Backend

1. Enable gzip compression
2. Use Redis for caching
3. Implement rate limiting
4. Optimize database queries

### Frontend

1. Code splitting
2. Image optimization
3. CDN for static assets
4. Service worker for caching

## Security Checklist

- [ ] Use HTTPS in production
- [ ] Set secure JWT secrets
- [ ] Enable CORS properly
- [ ] Implement rate limiting
- [ ] Validate all inputs
- [ ] Use helmet.js for security headers
- [ ] Keep dependencies updated
- [ ] Use environment variables for secrets

## Backup Strategy

### Database Backup

```bash
# MongoDB backup
mongodump --uri="your_mongodb_uri" --out=backup/

# Restore
mongorestore --uri="your_mongodb_uri" backup/
```

### File Backup

- Backup uploaded files regularly
- Use cloud storage for file uploads
- Implement automated backup scripts

## Troubleshooting

### Common Issues

1. **CORS Errors**: Check CLIENT_URL in backend .env
2. **Database Connection**: Verify MongoDB URI and network access
3. **Build Errors**: Clear node_modules and reinstall
4. **Port Issues**: Ensure ports are not in use

### Health Checks

```bash
# Backend health check
curl http://localhost:5000/api/health

# Check logs
pm2 logs
tail -f /var/log/nginx/error.log
```