# N8n Workflow Automation Platform

A comprehensive platform for automating workflows without coding, featuring integration with popular services like Gmail, Slack, Trello, and Google Sheets.

## Features

- **No-Code Workflow Builder** - Drag-and-drop interface for creating automated workflows
- **Multi-Application Integration** - Connect Gmail, Slack, Trello, Google Sheets, and more
- **Real-Time Monitoring Dashboard** - Track workflow execution and performance
- **Event-Driven Automation** - Triggers, conditions, and actions based on events
- **User Management** - Secure authentication and workspace management
- **Execution History** - Complete audit trail of all workflow runs
- **Error Handling & Retry Logic** - Robust error management and recovery

## Quick Start

### Prerequisites
- Node.js 16+ and npm
- MongoDB (local or Atlas)
- Git

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd n8n-automation-platform
```

2. Install dependencies
```bash
npm run install-all
```

3. Configure environment variables
```bash
# Create .env files in backend and frontend directories
# See .env.example files for required variables
```

4. Start development servers
```bash
npm run dev
```

The application will be available at:
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## Project Structure

```
├── backend/                 # Express.js API server
│   ├── src/
│   │   ├── config/         # Configuration files
│   │   ├── controllers/    # API controllers
│   │   ├── models/         # Database models
│   │   ├── routes/         # API routes
│   │   ├── services/       # Business logic
│   │   │   ├── integrations/  # Third-party integrations
│   │   │   └── workflow/      # Workflow execution engine
│   │   ├── middleware/     # Express middleware
│   │   └── utils/          # Utility functions
│   └── server.js           # Express app entry point
│
├── frontend/               # React application
│   ├── src/
│   │   ├── components/     # React components
│   │   │   ├── WorkflowBuilder/  # Drag-and-drop builder
│   │   │   ├── Dashboard/        # Monitoring dashboard
│   │   │   └── shared/           # Shared components
│   │   ├── pages/          # Page components
│   │   ├── services/       # API client services
│   │   ├── store/          # Redux/Context state management
│   │   ├── utils/          # Utility functions
│   │   └── App.js          # Main app component
│   └── public/             # Static assets
│
├── shared/                 # Shared types and utilities
│   ├── types/              # TypeScript interfaces
│   └── constants/          # Shared constants
│
└── docs/                   # Documentation
    ├── API.md              # API documentation
    └── INTEGRATION_GUIDE.md # Integration setup guide
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout
- `GET /api/auth/me` - Get current user

### Workflows
- `GET /api/workflows` - List user workflows
- `POST /api/workflows` - Create new workflow
- `GET /api/workflows/:id` - Get workflow details
- `PUT /api/workflows/:id` - Update workflow
- `DELETE /api/workflows/:id` - Delete workflow
- `POST /api/workflows/:id/execute` - Manually trigger workflow
- `POST /api/workflows/:id/toggle` - Enable/disable workflow

### Execution History
- `GET /api/executions` - List execution history
- `GET /api/executions/:id` - Get execution details
- `GET /api/workflows/:id/executions` - Get workflow execution history

### Integrations
- `GET /api/integrations` - List available integrations
- `POST /api/integrations/connect` - Connect new integration
- `GET /api/integrations/status` - Check integration status
- `DELETE /api/integrations/:id` - Disconnect integration

### Dashboard
- `GET /api/dashboard/stats` - Get workflow statistics
- `GET /api/dashboard/recent-executions` - Recent workflow runs
- `GET /api/dashboard/performance` - Workflow performance metrics

## Supported Integrations

### Current
- Gmail (send emails, read messages)
- Slack (send messages, post to channels)
- Google Sheets (read/write data)
- Trello (create cards, update lists)

### Planned
- Salesforce, HubSpot, Zapier, Airtable, Stripe, and more

## Environment Variables

### Backend (.env)
```
MONGODB_URI=mongodb://localhost:27017/n8n_automation
JWT_SECRET=your_jwt_secret
PORT=5000
NODE_ENV=development

# Gmail Integration
GMAIL_CLIENT_ID=your_client_id
GMAIL_CLIENT_SECRET=your_client_secret

# Slack Integration
SLACK_CLIENT_ID=your_client_id
SLACK_CLIENT_SECRET=your_client_secret

# Google OAuth
GOOGLE_CLIENT_ID=your_client_id
GOOGLE_CLIENT_SECRET=your_client_secret

# Trello Integration
TRELLO_API_KEY=your_api_key
TRELLO_TOKEN=your_token
```

### Frontend (.env)
```
REACT_APP_API_URL=http://localhost:5000
REACT_APP_ENV=development
```

## Architecture

### Workflow Execution Engine
The workflow engine processes workflows based on:
- **Triggers**: Event-based (webhook, scheduled, manual)
- **Conditions**: Logic-based workflow branching
- **Actions**: Integration-specific operations

### Real-Time Dashboard
- Live workflow status monitoring
- Performance metrics and analytics
- Execution history with logs
- Error tracking and alerts

### Data Flow
1. User creates workflow via builder UI
2. Workflow stored in MongoDB
3. Triggers monitor for events
4. Engine executes workflow steps
5. Results stored in execution history
6. Dashboard displays real-time status

## Development

### Running Tests
```bash
npm test
```

### Building for Production
```bash
npm run build
```

### Deploying
See `DEPLOYMENT.md` for deployment instructions.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

MIT

## Support

For issues and questions, please open an issue in the repository.
