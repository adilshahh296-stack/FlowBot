# Setup and Installation Guide

## Prerequisites

- Node.js 16+ and npm 8+
- MongoDB (local or Atlas)
- Git

## Installation Steps

### 1. Clone and Navigate
```bash
cd c:\N8n Project
```

### 2. Install Root Dependencies
```bash
npm install
```

This installs the concurrently package needed to run multiple servers.

### 3. Install Backend Dependencies
```bash
cd backend
npm install
cd ..
```

### 4. Install Frontend Dependencies
```bash
cd frontend
npm install
cd ..
```

### 5. Configure Environment Variables

**Backend (.env in backend/ directory)**
```env
MONGODB_URI=mongodb://localhost:27017/n8n_automation
JWT_SECRET=your_jwt_secret_key_change_in_production
JWT_EXPIRE=7d
PORT=5000
NODE_ENV=development

# Gmail Integration (optional)
GMAIL_CLIENT_ID=your_gmail_client_id
GMAIL_CLIENT_SECRET=your_gmail_client_secret

# Slack Integration (optional)
SLACK_CLIENT_ID=your_slack_client_id
SLACK_CLIENT_SECRET=your_slack_client_secret

# Google Sheets (optional)
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret

# Trello (optional)
TRELLO_API_KEY=your_trello_api_key
TRELLO_TOKEN=your_trello_token

FRONTEND_URL=http://localhost:3000
```

**Frontend (.env in frontend/ directory)**
```env
REACT_APP_API_URL=http://localhost:5000
REACT_APP_ENV=development
REACT_APP_WS_URL=ws://localhost:5000
```

### 6. Setup MongoDB

**Option A: Local MongoDB**
```bash
# Install MongoDB Community Edition
# Windows: https://docs.mongodb.com/manual/tutorial/install-mongodb-on-windows/

# Start MongoDB service
mongod
```

**Option B: MongoDB Atlas**
1. Go to https://www.mongodb.com/cloud/atlas
2. Create account and cluster
3. Get connection string
4. Update MONGODB_URI in backend/.env

### 7. Start Development Servers

From project root directory:
```bash
npm run dev
```

This will start both backend (port 5000) and frontend (port 3000) servers.

**Or separately:**
```bash
# Terminal 1: Backend
cd backend
npm run dev

# Terminal 2: Frontend
cd frontend
npm start
```

### 8. Access the Application

- Frontend: http://localhost:3000
- Backend API: http://localhost:5000
- Health Check: http://localhost:5000/health

## Initial Setup

1. **Register Account**
   - Go to http://localhost:3000
   - Click "Sign up"
   - Create account with email and password

2. **Create Your First Workflow**
   - Click "Workflows"
   - Click "New Workflow"
   - Add nodes and configure

3. **Setup Integrations**
   - Go to "Integrations"
   - Connect your services (Gmail, Slack, etc.)
   - See INTEGRATION_GUIDE.md for detailed setup

4. **Monitor Dashboard**
   - Go to "Dashboard"
   - View workflow statistics and execution history

## Deployment

### Backend Deployment (Node.js)

**Using Heroku:**
```bash
# Install Heroku CLI
npm install -g heroku

# Login to Heroku
heroku login

# Create app
heroku create your-app-name

# Set environment variables
heroku config:set MONGODB_URI=your_mongodb_uri
heroku config:set JWT_SECRET=your_secret
# ... set other env vars

# Deploy
git push heroku main
```

**Using AWS/DigitalOcean:**
- Upload backend folder to server
- Install Node.js and dependencies
- Set environment variables
- Use PM2 for process management
- Setup reverse proxy (nginx)

### Frontend Deployment (React)

**Build for production:**
```bash
cd frontend
npm run build
```

**Using Netlify:**
1. Connect GitHub repository
2. Set build command: `cd frontend && npm run build`
3. Set publish directory: `frontend/build`
4. Deploy

**Using Vercel:**
1. Connect GitHub repository
2. Vercel auto-detects React configuration
3. Deploy

**Using AWS S3 + CloudFront:**
1. Build the app
2. Upload build folder to S3
3. Create CloudFront distribution
4. Update API URL to production backend

### Database Deployment

Use MongoDB Atlas:
1. Create cluster on MongoDB Atlas
2. Get connection string
3. Update MONGODB_URI with production string
4. Enable IP whitelist for your servers

## Troubleshooting

### Port Already in Use
```bash
# Kill process on port 5000
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Kill process on port 3000
# Use same commands with port 3000
```

### MongoDB Connection Error
- Verify MongoDB service is running
- Check connection string
- Verify network access (for Atlas)

### CORS Errors
- Ensure FRONTEND_URL matches frontend URL
- Check backend CORS configuration

### Dependencies Missing
```bash
# Clear node_modules and reinstall
rm -r node_modules package-lock.json
npm install
```

## Development Workflow

1. **Create feature branch**
   ```bash
   git checkout -b feature/your-feature
   ```

2. **Make changes**
   - Backend: src/ directory
   - Frontend: src/ directory

3. **Test changes**
   - Backend: verify API endpoints
   - Frontend: test in browser

4. **Commit and push**
   ```bash
   git add .
   git commit -m "Add feature description"
   git push origin feature/your-feature
   ```

5. **Create pull request**

## Next Steps

1. Read API_GUIDE.md for endpoint documentation
2. Read INTEGRATION_GUIDE.md for integration setup
3. Explore src/ directories to understand codebase
4. Configure production environment
5. Deploy to your hosting platform

## Support

For issues or questions:
1. Check documentation files
2. Review error logs
3. Verify environment variables
4. Check MongoDB connection
5. Verify API endpoints are responding

## License

MIT
