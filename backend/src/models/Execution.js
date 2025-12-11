const mongoose = require('mongoose');

const executionSchema = new mongoose.Schema({
  workflow: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Workflow',
    required: true
  },
  triggeredBy: {
    type: String,
    enum: ['manual', 'schedule', 'webhook', 'event'],
    default: 'manual'
  },
  status: {
    type: String,
    enum: ['pending', 'running', 'success', 'failed', 'timeout'],
    default: 'pending'
  },
  steps: [{
    nodeId: String,
    nodeName: String,
    status: {
      type: String,
      enum: ['pending', 'running', 'success', 'failed'],
      default: 'pending'
    },
    input: mongoose.Schema.Types.Mixed,
    output: mongoose.Schema.Types.Mixed,
    error: String,
    startTime: Date,
    endTime: Date,
    executionTime: Number // in milliseconds
  }],
  error: String,
  errorDetails: mongoose.Schema.Types.Mixed,
  startTime: {
    type: Date,
    default: Date.now
  },
  endTime: Date,
  totalExecutionTime: Number, // in milliseconds
  retryCount: {
    type: Number,
    default: 0
  },
  variables: mongoose.Schema.Types.Mixed, // Workflow variables/context
  createdAt: {
    type: Date,
    default: Date.now,
    expires: 2592000 // Auto-delete after 30 days
  }
});

module.exports = mongoose.model('Execution', executionSchema);
