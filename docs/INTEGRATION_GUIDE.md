# Integration Setup Guide

This guide provides step-by-step instructions for setting up each integration with the n8n Automation Platform.

## Table of Contents
1. [Gmail Integration](#gmail-integration)
2. [Slack Integration](#slack-integration)
3. [Google Sheets Integration](#google-sheets-integration)
4. [Trello Integration](#trello-integration)
5. [Generic HTTP Integration](#generic-http-integration)

---

## Gmail Integration

### Setup Steps

1. **Go to Google Cloud Console**
   - Visit https://console.cloud.google.com
   - Create a new project or select existing one

2. **Enable Gmail API**
   - In the search bar, search for "Gmail API"
   - Click on Gmail API
   - Click "Enable"

3. **Create OAuth 2.0 Credentials**
   - Go to "Credentials" in the left sidebar
   - Click "Create Credentials" > "OAuth 2.0 Client ID"
   - Choose "Web application"
   - Add authorized redirect URI: `http://localhost:5000/api/integrations/gmail/callback`
   - Click Create
   - Download JSON credentials

4. **Configure Environment Variables**
   ```
   GMAIL_CLIENT_ID=your_client_id
   GMAIL_CLIENT_SECRET=your_client_secret
   GMAIL_REDIRECT_URI=http://localhost:5000/api/integrations/gmail/callback
   ```

5. **Connect in Platform**
   - Go to Integrations page
   - Click "Connect" on Gmail
   - Authorize the application
   - Your Gmail account is now connected

### Workflow Actions

- **Send Email**: Send emails from your account
  - To: recipient email
  - Subject: email subject
  - Body: email content
  - Attachments: optional files

- **Read Emails**: Get recent emails
  - Label: inbox, sent, drafts, etc.
  - Limit: number of emails to fetch

---

## Slack Integration

### Setup Steps

1. **Create Slack App**
   - Go to https://api.slack.com/apps
   - Click "Create New App"
   - Choose "From scratch"
   - Enter app name and select workspace

2. **Get OAuth Credentials**
   - Go to "OAuth & Permissions"
   - Under "Redirect URLs", add: `http://localhost:5000/api/integrations/slack/callback`
   - Under "Scopes", add:
     - `chat:write`
     - `channels:read`
     - `users:read`
     - `files:write`

3. **Get Credentials**
   - Copy "Client ID" and "Client Secret"
   - Scroll to "Tokens and Apps" for Bot Token

4. **Configure Environment Variables**
   ```
   SLACK_CLIENT_ID=your_client_id
   SLACK_CLIENT_SECRET=your_client_secret
   SLACK_REDIRECT_URI=http://localhost:5000/api/integrations/slack/callback
   ```

5. **Connect in Platform**
   - Go to Integrations page
   - Click "Connect" on Slack
   - Authorize the application
   - Your Slack workspace is now connected

### Workflow Actions

- **Send Message**: Send message to channel
  - Channel: #channel-name
  - Message: message text
  - Thread: optional reply to thread

- **Post File**: Upload file to Slack
  - Channel: target channel
  - File: file to upload

---

## Google Sheets Integration

### Setup Steps

1. **Enable Google Sheets API**
   - Go to https://console.cloud.google.com
   - Search for "Google Sheets API"
   - Click Enable

2. **Create Service Account** (for app-to-app access)
   - Go to "Credentials"
   - Click "Create Credentials" > "Service Account"
   - Fill in details
   - Create key and download JSON

3. **Or Use OAuth** (for user access)
   - Follow similar steps as Gmail
   - Add `https://www.googleapis.com/auth/spreadsheets` scope

4. **Configure Environment Variables**
   ```
   GOOGLE_SHEETS_API_KEY=your_api_key
   ```

5. **Connect in Platform**
   - Go to Integrations page
   - Click "Connect" on Google Sheets
   - Authorize the application

### Workflow Actions

- **Read Data**: Get values from spreadsheet
  - Spreadsheet ID: Google Sheets ID from URL
  - Range: A1:C10 format

- **Write Data**: Append or update data
  - Spreadsheet ID: target spreadsheet
  - Range: where to write
  - Values: data to write

---

## Trello Integration

### Setup Steps

1. **Get Trello API Key**
   - Go to https://trello.com/app-key
   - Copy "Key" value
   - This is your API key

2. **Get Token**
   - On the same page, click "Token" link
   - Approve and copy the token
   - This allows write access

3. **Configure Environment Variables**
   ```
   TRELLO_API_KEY=your_api_key
   TRELLO_TOKEN=your_token
   ```

4. **Connect in Platform**
   - Go to Integrations page
   - Click "Connect" on Trello
   - Enter your API key and token
   - Your Trello account is now connected

### Workflow Actions

- **Create Card**: Add new card to list
  - Board: target board
  - List: target list
  - Name: card title
  - Description: card details

- **Update Card**: Modify existing card
  - Card ID: card to update
  - Name: new title
  - Description: new details

- **Add Comment**: Comment on card
  - Card ID: target card
  - Comment: text to add

---

## Generic HTTP Integration

### Setup Steps

1. **No Setup Required**
   - HTTP integration works out of the box
   - Perfect for REST APIs

2. **Configuration**
   - Method: GET, POST, PUT, DELETE
   - URL: endpoint URL
   - Headers: authorization headers, content-type
   - Body: request payload

### Workflow Actions

- **HTTP Request**: Make any HTTP request
  - Method: HTTP method
  - URL: endpoint URL
  - Headers: request headers
  - Body: request body
  - Timeout: request timeout in ms

---

## Testing Integrations

1. **Navigate to Integrations**
2. **Find your connected integration**
3. **Click "Edit"**
4. **Click "Test Connection"**
5. **Verify success message**

---

## Troubleshooting

### Common Issues

**"Invalid Client ID"**
- Verify credentials match environment variables
- Check expiration dates
- Regenerate credentials if necessary

**"Redirect URI mismatch"**
- Ensure redirect URI in platform matches OAuth config
- Check for trailing slashes or protocol differences

**"Insufficient Scopes"**
- Add required scopes in OAuth settings
- Re-authenticate with new scopes

**"Token Expired"**
- Reconnect the integration
- Or refresh the token (if refresh token available)

---

## Security Best Practices

1. **Never commit credentials**
   - Use .env files
   - Add .env to .gitignore

2. **Rotate tokens regularly**
   - Update credentials every 90 days
   - Monitor for suspicious activity

3. **Use minimal scopes**
   - Only request necessary permissions
   - Limits exposure if credentials compromised

4. **Keep packages updated**
   - Regular security updates
   - Dependency vulnerability scanning
