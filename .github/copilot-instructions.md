# N8n Workflow Automation Platform - Development Guide

## Project Overview
A comprehensive workflow automation platform featuring:
- React-based workflow builder UI with drag-and-drop interface
- Node.js/Express backend with MongoDB database
- Integration with Gmail, Slack, Trello, Google Sheets
- Real-time workflow monitoring dashboard
- User authentication and workspace management
- Event-driven workflow execution engine

## Project Structure

```
├── backend/
│   ├── src/
│   │   ├── config/         # Configuration
│   │   ├── controllers/    # API controllers
│   │   ├── models/         # Database models (User, Workflow, Execution, Integration)
│   │   ├── routes/         # API routes (auth, workflows, executions, integrations, dashboard)
│   │   ├── services/       # Business logic
│   │   │   ├── integrations/  # Third-party service integrations
│   │   │   └── workflow/      # Workflow execution engine
│   │   ├── middleware/     # Auth middleware
│   │   └── utils/          # Utilities
│   ├── .env                # Environment configuration
│   ├── server.js           # Express server entry point
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── WorkflowBuilder/  # Drag-and-drop workflow editor
│   │   │   ├── Dashboard/        # Performance monitoring dashboard
│   │   │   └── shared/           # Navigation and common components
│   │   ├── pages/          # Page components
│   │   ├── store/          # Zustand state management (auth, workflow)
│   │   ├── services/       # API client services
│   │   ├── utils/          # Utility functions
│   │   ├── App.js          # Main routing
│   │   ├── index.js        # React entry point
│   │   └── index.css       # Global styles
│   ├── public/
│   ├── .env                # Environment configuration
│   └── package.json
│
├── shared/
│   ├── types/              # TypeScript interfaces (future)
│   └── constants/          # Shared constants
│
├── docs/
│   ├── API.md              # Complete API documentation
│   ├── INTEGRATION_GUIDE.md # Integration setup instructions
│   ├── SETUP.md            # Installation and setup guide
│   └── DEPLOYMENT.md       # Production deployment guide
│
├── README.md               # Project documentation
├── .gitignore              # Git ignore rules
└── package.json            # Root package with scripts
```

## Setup Checklist

- [x] Create workspace structure
- [x] Create backend with Express, MongoDB, JWT auth
- [x] Create frontend with React, routing, state management
- [x] Setup database models (User, Workflow, Execution, Integration)
- [x] Create API routes (auth, workflows, executions, integrations, dashboard)
- [x] Build workflow builder UI component
- [x] Build monitoring dashboard with charts
- [x] Create authentication pages (login, register)
- [x] Setup real-time updates with Socket.IO
- [x] Complete API documentation
- [ ] Install backend dependencies
- [ ] Install frontend dependencies
- [ ] Configure environment variables
- [ ] Set up MongoDB connection
- [ ] Launch development servers
- [ ] Test all workflows and integrations

## Installation

### Quick Start

```bash
# From project root
npm run install-all

# Start development servers (backend + frontend)
npm run dev
```

### Manual Installation

```bash
# Backend
cd backend
npm install
npm run dev

# Frontend (in another terminal)
cd frontend
npm install
npm start
```

## Development Servers

- Backend API: http://localhost:5000
- Frontend: http://localhost:3000
- MongoDB: localhost:27017 (local) or MongoDB Atlas

## Key Features Implemented

### Authentication
- User registration and login
- JWT token-based authentication
- Protected routes and endpoints
- User profile management

### Workflow Management
- Create, read, update, delete workflows
- Drag-and-drop workflow builder
- Node types: trigger, condition, action, delay
- Workflow activation/deactivation
- Manual workflow execution

### Monitoring & Dashboard
- Real-time execution tracking
- Success/failure statistics
- Performance metrics charts
- Execution history with pagination
- Workflow performance analytics

### Integrations
- Gmail (email automation)
- Slack (messaging)
- Google Sheets (data)
- Trello (project management)
- HTTP (custom APIs)

### Real-Time Features
- Socket.IO for live updates
- Execution progress tracking
- Real-time status notifications

## API Endpoints Summary

### Authentication
- POST `/api/auth/register` - Create account
- POST `/api/auth/login` - Login user
- GET `/api/auth/me` - Get current user
- POST `/api/auth/logout` - Logout

### Workflows
- GET `/api/workflows` - List user workflows
- POST `/api/workflows` - Create workflow
- GET `/api/workflows/:id` - Get workflow details
- PUT `/api/workflows/:id` - Update workflow
- DELETE `/api/workflows/:id` - Delete workflow
- POST `/api/workflows/:id/toggle` - Enable/disable
- POST `/api/workflows/:id/execute` - Run workflow

### Executions
- GET `/api/executions` - View execution history
- GET `/api/executions/:id` - Get execution details
- POST `/api/executions/:id/retry` - Retry failed execution

### Integrations
- GET `/api/integrations/available` - List available integrations
- GET `/api/integrations` - User's connected integrations
- POST `/api/integrations` - Connect new integration
- PUT `/api/integrations/:id` - Update integration
- DELETE `/api/integrations/:id` - Disconnect integration
- POST `/api/integrations/:id/test` - Test connection

### Dashboard
- GET `/api/dashboard/stats` - Workflow statistics
- GET `/api/dashboard/recent-executions` - Recent runs
- GET `/api/dashboard/performance` - Performance metrics

## Environment Variables

### Backend (.env in backend/)
```
MONGODB_URI=mongodb://localhost:27017/n8n_automation
JWT_SECRET=your_jwt_secret_key
JWT_EXPIRE=7d
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:3000

# Integration Keys (optional)
GMAIL_CLIENT_ID=...
SLACK_CLIENT_ID=...
GOOGLE_CLIENT_ID=...
TRELLO_API_KEY=...
```

### Frontend (.env in frontend/)
```
REACT_APP_API_URL=http://localhost:5000
REACT_APP_ENV=development
REACT_APP_WS_URL=ws://localhost:5000
```

## Next Steps

1. **Install Dependencies**
   ```bash
   npm run install-all
   ```

2. **Setup MongoDB**
   - Local: Download MongoDB Community
   - Cloud: Use MongoDB Atlas

3. **Configure Environment Variables**
   - Copy .env.example to .env
   - Update with your settings

4. **Start Development Servers**
   ```bash
   npm run dev
   ```

5. **Access Application**
   - http://localhost:3000 (Frontend)
   - http://localhost:5000 (Backend)

6. **Setup Integrations** (see docs/INTEGRATION_GUIDE.md)
   - Gmail
   - Slack
   - Google Sheets
   - Trello

7. **Test Workflows**
   - Create new workflow
   - Add nodes
   - Configure actions
   - Test execution

## Documentation Files

- **API.md** - Complete REST API documentation with examples
- **INTEGRATION_GUIDE.md** - Step-by-step setup for each integration
- **SETUP.md** - Installation, configuration, and troubleshooting
- **DEPLOYMENT.md** - Production deployment guide

## Technology Stack

### Backend
- Express.js (web framework)
- MongoDB (database)
- Mongoose (ODM)
- Socket.IO (real-time)
- JWT (authentication)
- node-cron (scheduling)

### Frontend
- React 18 (UI framework)
- React Router (navigation)
- Axios (HTTP client)
- Zustand (state management)
- Recharts (data visualization)
- Tailwind CSS (styling)

## Support & Resources

- Check `docs/` folder for detailed guides
- Review API documentation before integration
- Test authentication before features
- Monitor MongoDB connection status
