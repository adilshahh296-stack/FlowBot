const mongoose = require('mongoose');

const workflowSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  description: String,
  owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  nodes: [{
    id: String,
    type: {
      type: String,
      enum: ['trigger', 'condition', 'action', 'delay']
    },
    name: String,
    config: mongoose.Schema.Types.Mixed,
    position: {
      x: Number,
      y: Number
    }
  }],
  connections: [{
    source: String,
    target: String,
    condition: String
  }],
  triggers: [{
    type: {
      type: String,
      enum: ['webhook', 'schedule', 'manual', 'event']
    },
    schedule: String, // cron expression for scheduled triggers
    event: String,
    active: {
      type: Boolean,
      default: false
    }
  }],
  isActive: {
    type: Boolean,
    default: false
  },
  tags: [String],
  executionHistory: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Execution'
  }],
  stats: {
    totalExecutions: {
      type: Number,
      default: 0
    },
    successfulExecutions: {
      type: Number,
      default: 0
    },
    failedExecutions: {
      type: Number,
      default: 0
    },
    averageExecutionTime: {
      type: Number,
      default: 0
    }
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Workflow', workflowSchema);
