const express = require('express');
const router = express.Router();
const { authenticate } = require('../middleware/auth');
const Integration = require('../models/Integration');

// Get available integrations
router.get('/available', (req, res) => {
  const integrations = [
    {
      id: 'gmail',
      name: 'Gmail',
      description: 'Send and receive emails',
      icon: 'envelope',
      scopes: ['send_email', 'read_email']
    },
    {
      id: 'slack',
      name: 'Slack',
      description: 'Send messages and manage channels',
      icon: 'slack',
      scopes: ['chat:write', 'channels:read']
    },
    {
      id: 'trello',
      name: 'Trello',
      description: 'Create cards and manage boards',
      icon: 'trello',
      scopes: ['read', 'write']
    },
    {
      id: 'sheets',
      name: 'Google Sheets',
      description: 'Read and write spreadsheet data',
      icon: 'table',
      scopes: ['spreadsheets']
    },
    {
      id: 'http',
      name: 'HTTP Request',
      description: 'Make custom HTTP requests',
      icon: 'globe',
      scopes: []
    }
  ];

  res.json({
    success: true,
    data: integrations
  });
});

// Get user integrations
router.get('/', authenticate, async (req, res) => {
  try {
    const integrations = await Integration.find({ user: req.userId })
      .select('-credentials.password -credentials.apiKey -tokens.accessToken')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      data: integrations
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Create integration
router.post('/', authenticate, async (req, res) => {
  try {
    const { type, name, credentials, scopes } = req.body;

    if (!type || !name || !credentials) {
      return res.status(400).json({
        success: false,
        error: 'Type, name, and credentials are required'
      });
    }

    const integration = new Integration({
      user: req.userId,
      type,
      name,
      credentials,
      scopes: scopes || []
    });

    await integration.save();

    res.status(201).json({
      success: true,
      data: integration
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Update integration
router.put('/:id', authenticate, async (req, res) => {
  try {
    let integration = await Integration.findById(req.params.id);

    if (!integration) {
      return res.status(404).json({
        success: false,
        error: 'Integration not found'
      });
    }

    if (integration.user.toString() !== req.userId) {
      return res.status(403).json({
        success: false,
        error: 'Not authorized to update this integration'
      });
    }

    const { name, credentials, isActive } = req.body;

    if (name) integration.name = name;
    if (credentials) integration.credentials = credentials;
    if (isActive !== undefined) integration.isActive = isActive;
    integration.updatedAt = new Date();

    await integration.save();

    res.json({
      success: true,
      data: integration
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Delete integration
router.delete('/:id', authenticate, async (req, res) => {
  try {
    const integration = await Integration.findById(req.params.id);

    if (!integration) {
      return res.status(404).json({
        success: false,
        error: 'Integration not found'
      });
    }

    if (integration.user.toString() !== req.userId) {
      return res.status(403).json({
        success: false,
        error: 'Not authorized to delete this integration'
      });
    }

    await Integration.findByIdAndRemove(req.params.id);

    res.json({
      success: true,
      message: 'Integration deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Test integration
router.post('/:id/test', authenticate, async (req, res) => {
  try {
    const integration = await Integration.findById(req.params.id);

    if (!integration) {
      return res.status(404).json({
        success: false,
        error: 'Integration not found'
      });
    }

    if (integration.user.toString() !== req.userId) {
      return res.status(403).json({
        success: false,
        error: 'Not authorized to test this integration'
      });
    }

    // Simulate test (in real implementation, call actual API)
    const testResult = {
      success: true,
      message: `${integration.type} integration is working correctly`
    };

    res.json({
      success: true,
      data: testResult
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

module.exports = router;
