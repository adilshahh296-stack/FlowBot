const mongoose = require('mongoose');

const integrationSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  type: {
    type: String,
    enum: ['gmail', 'slack', 'trello', 'sheets', 'http', 'database', 'ftp', 'sftp'],
    required: true
  },
  name: String,
  credentials: mongoose.Schema.Types.Mixed, // Encrypted credentials
  tokens: {
    accessToken: String,
    refreshToken: String,
    expiresAt: Date
  },
  isActive: {
    type: Boolean,
    default: true
  },
  scopes: [String],
  metadata: mongoose.Schema.Types.Mixed,
  lastUsed: Date,
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Integration', integrationSchema);
