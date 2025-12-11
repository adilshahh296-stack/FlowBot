const express = require('express');
const router = express.Router();
const { authenticate } = require('../middleware/auth');
const Workflow = require('../models/Workflow');
const Execution = require('../models/Execution');

// Get dashboard statistics
router.get('/stats', authenticate, async (req, res) => {
  try {
    const workflows = await Workflow.find({ owner: req.userId });
    const workflowIds = workflows.map(w => w._id);

    const stats = {
      totalWorkflows: workflows.length,
      activeWorkflows: workflows.filter(w => w.isActive).length,
      totalExecutions: 0,
      successfulExecutions: 0,
      failedExecutions: 0,
      averageExecutionTime: 0
    };

    const executions = await Execution.find({ workflow: { $in: workflowIds } });

    stats.totalExecutions = executions.length;
    stats.successfulExecutions = executions.filter(e => e.status === 'success').length;
    stats.failedExecutions = executions.filter(e => e.status === 'failed').length;

    if (executions.length > 0) {
      const totalTime = executions.reduce((sum, e) => sum + (e.totalExecutionTime || 0), 0);
      stats.averageExecutionTime = Math.round(totalTime / executions.length);
    }

    res.json({
      success: true,
      data: stats
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Get recent executions
router.get('/recent-executions', authenticate, async (req, res) => {
  try {
    const { limit = 10 } = req.query;

    const workflows = await Workflow.find({ owner: req.userId }).select('_id');
    const workflowIds = workflows.map(w => w._id);

    const executions = await Execution.find({ workflow: { $in: workflowIds } })
      .populate('workflow', 'name')
      .sort({ createdAt: -1 })
      .limit(parseInt(limit));

    res.json({
      success: true,
      data: executions
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Get performance metrics
router.get('/performance', authenticate, async (req, res) => {
  try {
    const workflows = await Workflow.find({ owner: req.userId });

    const performance = workflows.map(workflow => ({
      workflowId: workflow._id,
      workflowName: workflow.name,
      totalExecutions: workflow.stats.totalExecutions,
      successRate: workflow.stats.totalExecutions > 0
        ? Math.round((workflow.stats.successfulExecutions / workflow.stats.totalExecutions) * 100)
        : 0,
      averageExecutionTime: workflow.stats.averageExecutionTime
    }));

    res.json({
      success: true,
      data: performance
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

module.exports = router;
