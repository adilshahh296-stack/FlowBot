# Quick Start Guide - n8n Automation Platform

## ✅ Project Setup Complete!

Your n8n workflow automation platform is ready to start. Follow these steps to get up and running.

## 🚀 Getting Started (5 minutes)

### 1. Configure MongoDB

**Option A: Local MongoDB (Recommended for development)**
```bash
# Download from: https://www.mongodb.com/try/download/community
# Install and start MongoDB service

# Verify connection
# MongoDB should be running on localhost:27017
```

**Option B: MongoDB Atlas (Cloud)**
1. Go to https://www.mongodb.com/cloud/atlas
2. Create free account
3. Create a cluster
4. Get connection string
5. Update `backend/.env` with your connection string

### 2. Start Development Servers

From the project root directory:

```bash
npm run dev
```

This will start:
- **Backend API** on http://localhost:5000
- **Frontend** on http://localhost:3000

**Or run separately in different terminals:**

```bash
# Terminal 1: Backend
cd backend && npm run dev

# Terminal 2: Frontend
cd frontend && npm start
```

### 3. Create Your Account

1. Open http://localhost:3000
2. Click "Sign up"
3. Create account with:
   - Username: `demo`
   - Email: `demo@example.com`
   - Password: `Demo123!`
   - First/Last name: optional

### 4. Create Your First Workflow

1. Click "Workflows"
2. Click "+ New Workflow"
3. Name it "My First Workflow"
4. Click on node types in the left panel to add nodes
5. Configure nodes by clicking on them
6. Save your workflow

### 5. Monitor Your Workflows

1. Go to "Dashboard"
2. See workflow statistics and recent executions
3. View performance metrics

### 6. Setup Integrations (Optional)

1. Go to "Integrations"
2. Click "Connect" on available services
3. For each integration:
   - Gmail, Slack, Google Sheets: Follow OAuth flow
   - Trello: Enter API key and token
   - HTTP: No setup needed

See `docs/INTEGRATION_GUIDE.md` for detailed setup.

## 📁 Project Structure

```
c:\N8n Project
├── backend/              # Express.js API server
├── frontend/             # React web app
├── docs/                 # Documentation
│   ├── API.md           # API reference
│   ├── SETUP.md         # Detailed setup
│   ├── INTEGRATION_GUIDE.md
│   └── DEPLOYMENT.md
├── README.md
└── package.json
```

## 🔗 Useful Links

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000
- **API Health Check**: http://localhost:5000/health
- **Documentation**: See `docs/` folder

## 📚 Documentation

- **API.md** - Complete API reference with all endpoints
- **SETUP.md** - Detailed installation and configuration
- **INTEGRATION_GUIDE.md** - Setup for Gmail, Slack, Trello, etc.
- **DEPLOYMENT.md** - Production deployment guide

## 🎯 Key Features

✅ **Workflow Builder**
- Drag-and-drop interface
- Trigger, condition, action, delay nodes
- Visual workflow design

✅ **Real-Time Monitoring**
- Live execution tracking
- Performance metrics
- Success/failure statistics

✅ **Integrations**
- Gmail, Slack, Trello, Google Sheets
- Custom HTTP requests
- More coming soon

✅ **User Management**
- Secure authentication with JWT
- User profiles and settings
- Workspace management

## 🛠️ Common Commands

```bash
# Install all dependencies
npm run install-all

# Start both servers
npm run dev

# Start backend only
npm run dev:backend

# Start frontend only
npm run dev:frontend

# Build for production
npm run build

# Run tests
npm test
```

## 🐛 Troubleshooting

### "Cannot connect to MongoDB"
```bash
# Check MongoDB is running
mongod --version

# Start MongoDB service
# Windows: Open Services and start MongoDB
# Linux/Mac: brew services start mongodb-community
```

### "Port 5000 already in use"
```powershell
# Windows PowerShell
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

### "Module not found" errors
```bash
# Clear and reinstall
rm -r node_modules package-lock.json
npm install
```

### CORS errors in browser
- Check FRONTEND_URL in backend/.env
- Should match your frontend URL
- Default: http://localhost:3000

## 📝 API Quick Reference

### Authentication
- `POST /api/auth/register` - Create account
- `POST /api/auth/login` - Login
- `GET /api/auth/me` - Get current user

### Workflows
- `GET /api/workflows` - List workflows
- `POST /api/workflows` - Create workflow
- `POST /api/workflows/:id/execute` - Run workflow

### Dashboard
- `GET /api/dashboard/stats` - Get statistics
- `GET /api/dashboard/recent-executions` - Recent runs

## 🔐 Environment Variables

**Backend (.env in backend/ folder)**
```
MONGODB_URI=mongodb://localhost:27017/n8n_automation
JWT_SECRET=your_jwt_secret_key
PORT=5000
FRONTEND_URL=http://localhost:3000
```

**Frontend (.env in frontend/ folder)**
```
REACT_APP_API_URL=http://localhost:5000
```

## 📋 Development Workflow

1. **Create Feature Branch**
   ```bash
   git checkout -b feature/my-feature
   ```

2. **Make Changes**
   - Backend: `backend/src/`
   - Frontend: `frontend/src/`

3. **Test Locally**
   - Verify API responses
   - Test in browser
   - Check console for errors

4. **Commit & Push**
   ```bash
   git add .
   git commit -m "Add feature description"
   git push origin feature/my-feature
   ```

## 🚀 Next Steps

1. ✅ Start development servers
2. ✅ Create first workflow
3. ✅ Test workflow execution
4. ✅ Setup integrations
5. ⏭️ Deploy to production (see DEPLOYMENT.md)

## 📞 Need Help?

1. Check documentation in `docs/` folder
2. Review error messages in console
3. Check backend logs: `npm run dev` output
4. Verify environment variables
5. Test API endpoints with Postman

## 🎉 You're all set!

Start building amazing automated workflows. Happy automating!
