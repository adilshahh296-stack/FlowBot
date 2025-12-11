# n8n Workflow Automation Platform - API Documentation

## Base URL
```
http://localhost:5000/api
```

## Authentication
All protected endpoints require a Bearer token in the Authorization header:
```
Authorization: Bearer {token}
```

---

## Authentication Endpoints

### Register User
**POST** `/auth/register`

Request:
```json
{
  "username": "john_doe",
  "email": "john@example.com",
  "password": "secure_password",
  "firstName": "John",
  "lastName": "Doe"
}
```

Response:
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "user_id",
      "username": "john_doe",
      "email": "john@example.com",
      "firstName": "John",
      "lastName": "Doe"
    },
    "token": "jwt_token"
  }
}
```

### Login
**POST** `/auth/login`

Request:
```json
{
  "email": "john@example.com",
  "password": "secure_password"
}
```

Response:
```json
{
  "success": true,
  "data": {
    "user": { ... },
    "token": "jwt_token"
  }
}
```

### Get Current User
**GET** `/auth/me` (Protected)

Response:
```json
{
  "success": true,
  "data": {
    "_id": "user_id",
    "username": "john_doe",
    "email": "john@example.com",
    "firstName": "John",
    "lastName": "Doe",
    "avatar": "url",
    "isActive": true,
    "settings": { ... }
  }
}
```

### Logout
**POST** `/auth/logout` (Protected)

---

## Workflow Endpoints

### List Workflows
**GET** `/workflows` (Protected)

Query Parameters:
- `sort`: Sort order (default: -createdAt)

Response:
```json
{
  "success": true,
  "data": [
    {
      "_id": "workflow_id",
      "name": "Email to Slack",
      "description": "Send email notifications to Slack",
      "isActive": true,
      "stats": {
        "totalExecutions": 42,
        "successfulExecutions": 40,
        "failedExecutions": 2,
        "averageExecutionTime": 1250
      },
      "createdAt": "2024-01-15T10:30:00Z"
    }
  ]
}
```

### Get Workflow
**GET** `/workflows/:id` (Protected)

Response:
```json
{
  "success": true,
  "data": {
    "_id": "workflow_id",
    "name": "Email to Slack",
    "description": "Send email notifications to Slack",
    "owner": "user_id",
    "nodes": [
      {
        "id": "node-1",
        "type": "trigger",
        "name": "Email Trigger",
        "config": { "emailAddress": "trigger@example.com" },
        "position": { "x": 100, "y": 100 }
      }
    ],
    "connections": [
      {
        "source": "node-1",
        "target": "node-2",
        "condition": ""
      }
    ],
    "triggers": [
      {
        "type": "webhook",
        "active": true,
        "schedule": null
      }
    ],
    "isActive": true,
    "tags": ["email", "slack"],
    "stats": { ... }
  }
}
```

### Create Workflow
**POST** `/workflows` (Protected)

Request:
```json
{
  "name": "Email to Slack",
  "description": "Send email notifications to Slack",
  "nodes": [],
  "connections": [],
  "triggers": [
    {
      "type": "webhook",
      "active": true
    }
  ]
}
```

Response:
```json
{
  "success": true,
  "data": { ... }
}
```

### Update Workflow
**PUT** `/workflows/:id` (Protected)

Request:
```json
{
  "name": "Updated Name",
  "description": "Updated description",
  "nodes": [ ... ],
  "connections": [ ... ],
  "isActive": true
}
```

Response:
```json
{
  "success": true,
  "data": { ... }
}
```

### Delete Workflow
**DELETE** `/workflows/:id` (Protected)

Response:
```json
{
  "success": true,
  "message": "Workflow deleted successfully"
}
```

### Toggle Workflow Status
**POST** `/workflows/:id/toggle` (Protected)

Response:
```json
{
  "success": true,
  "data": { ... }
}
```

### Execute Workflow
**POST** `/workflows/:id/execute` (Protected)

Request:
```json
{
  "variables": {
    "custom_var": "value"
  }
}
```

Response:
```json
{
  "success": true,
  "data": {
    "_id": "execution_id",
    "workflow": "workflow_id",
    "status": "running",
    "triggeredBy": "manual",
    "steps": [ ... ],
    "startTime": "2024-01-15T10:30:00Z"
  }
}
```

---

## Execution Endpoints

### List Executions
**GET** `/executions` (Protected)

Query Parameters:
- `page`: Page number (default: 1)
- `limit`: Results per page (default: 20)
- `workflowId`: Filter by workflow
- `status`: Filter by status (pending, running, success, failed, timeout)

Response:
```json
{
  "success": true,
  "data": [
    {
      "_id": "execution_id",
      "workflow": {
        "_id": "workflow_id",
        "name": "Email to Slack"
      },
      "status": "success",
      "triggeredBy": "schedule",
      "startTime": "2024-01-15T10:30:00Z",
      "endTime": "2024-01-15T10:30:05Z",
      "totalExecutionTime": 5000
    }
  ],
  "pagination": {
    "total": 100,
    "page": 1,
    "limit": 20,
    "pages": 5
  }
}
```

### Get Execution Details
**GET** `/executions/:id` (Protected)

Response:
```json
{
  "success": true,
  "data": {
    "_id": "execution_id",
    "workflow": { ... },
    "status": "success",
    "steps": [
      {
        "nodeId": "node-1",
        "nodeName": "Email Trigger",
        "status": "success",
        "input": { ... },
        "output": { ... },
        "executionTime": 1250
      }
    ],
    "totalExecutionTime": 5000,
    "createdAt": "2024-01-15T10:30:00Z"
  }
}
```

### Retry Execution
**POST** `/executions/:id/retry` (Protected)

Response:
```json
{
  "success": true,
  "data": { ... }
}
```

---

## Integration Endpoints

### List Available Integrations
**GET** `/integrations/available`

Response:
```json
{
  "success": true,
  "data": [
    {
      "id": "gmail",
      "name": "Gmail",
      "description": "Send and receive emails",
      "icon": "envelope",
      "scopes": ["send_email", "read_email"]
    },
    {
      "id": "slack",
      "name": "Slack",
      "description": "Send messages and manage channels",
      "icon": "slack",
      "scopes": ["chat:write", "channels:read"]
    }
  ]
}
```

### List User Integrations
**GET** `/integrations` (Protected)

Response:
```json
{
  "success": true,
  "data": [
    {
      "_id": "integration_id",
      "type": "gmail",
      "name": "My Gmail",
      "isActive": true,
      "scopes": ["send_email", "read_email"],
      "lastUsed": "2024-01-15T10:30:00Z",
      "createdAt": "2024-01-10T08:00:00Z"
    }
  ]
}
```

### Create Integration
**POST** `/integrations` (Protected)

Request:
```json
{
  "type": "gmail",
  "name": "My Gmail",
  "credentials": {
    "refreshToken": "refresh_token",
    "accessToken": "access_token"
  },
  "scopes": ["send_email", "read_email"]
}
```

Response:
```json
{
  "success": true,
  "data": { ... }
}
```

### Update Integration
**PUT** `/integrations/:id` (Protected)

Request:
```json
{
  "name": "Updated Name",
  "isActive": true,
  "credentials": { ... }
}
```

### Delete Integration
**DELETE** `/integrations/:id` (Protected)

Response:
```json
{
  "success": true,
  "message": "Integration deleted successfully"
}
```

### Test Integration
**POST** `/integrations/:id/test` (Protected)

Response:
```json
{
  "success": true,
  "data": {
    "success": true,
    "message": "Gmail integration is working correctly"
  }
}
```

---

## Dashboard Endpoints

### Get Statistics
**GET** `/dashboard/stats` (Protected)

Response:
```json
{
  "success": true,
  "data": {
    "totalWorkflows": 5,
    "activeWorkflows": 3,
    "totalExecutions": 150,
    "successfulExecutions": 145,
    "failedExecutions": 5,
    "averageExecutionTime": 2500
  }
}
```

### Get Recent Executions
**GET** `/dashboard/recent-executions` (Protected)

Query Parameters:
- `limit`: Number of recent executions (default: 10)

Response:
```json
{
  "success": true,
  "data": [ ... ]
}
```

### Get Performance Metrics
**GET** `/dashboard/performance` (Protected)

Response:
```json
{
  "success": true,
  "data": [
    {
      "workflowId": "workflow_id",
      "workflowName": "Email to Slack",
      "totalExecutions": 42,
      "successRate": 95,
      "averageExecutionTime": 2500
    }
  ]
}
```

---

## User Endpoints

### Get Profile
**GET** `/users/profile` (Protected)

Response:
```json
{
  "success": true,
  "data": { ... }
}
```

### Update Profile
**PUT** `/users/profile` (Protected)

Request:
```json
{
  "firstName": "John",
  "lastName": "Doe",
  "settings": {
    "theme": "dark",
    "notifications": true,
    "emailNotifications": true
  }
}
```

---

## Error Responses

All error responses follow this format:

```json
{
  "success": false,
  "error": "Error message describing what went wrong"
}
```

### Common Status Codes
- `200` - OK
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `500` - Internal Server Error

---

## Real-Time Events (Socket.IO)

### Connect
```javascript
const socket = io('http://localhost:5000');
```

### Subscribe to Workflow Updates
```javascript
socket.emit('subscribe-workflow', 'workflow_id');
```

### Execution Started Event
```javascript
socket.on('execution-started', (data) => {
  console.log('Execution ID:', data.executionId);
});
```
