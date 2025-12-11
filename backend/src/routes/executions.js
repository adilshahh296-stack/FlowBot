const express = require('express');
const router = express.Router();
const { authenticate } = require('../middleware/auth');
const Execution = require('../models/Execution');
const Workflow = require('../models/Workflow');

// Get execution history
router.get('/', authenticate, async (req, res) => {
  try {
    const { page = 1, limit = 20, workflowId, status } = req.query;
    const query = {};

    // Get user's workflows
    const userWorkflows = await Workflow.find({ owner: req.userId }).select('_id');
    const workflowIds = userWorkflows.map(w => w._id);

    query.workflow = { $in: workflowIds };

    if (workflowId) {
      query.workflow = workflowId;
    }

    if (status) {
      query.status = status;
    }

    const executions = await Execution.find(query)
      .populate('workflow', 'name')
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await Execution.countDocuments(query);

    res.json({
      success: true,
      data: executions,
      pagination: {
        total,
        page: parseInt(page),
        limit: parseInt(limit),
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Get execution details
router.get('/:id', authenticate, async (req, res) => {
  try {
    const execution = await Execution.findById(req.params.id)
      .populate('workflow', 'name owner');

    if (!execution) {
      return res.status(404).json({
        success: false,
        error: 'Execution not found'
      });
    }

    // Check authorization
    if (execution.workflow.owner.toString() !== req.userId) {
      return res.status(403).json({
        success: false,
        error: 'Not authorized to view this execution'
      });
    }

    res.json({
      success: true,
      data: execution
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Retry execution
router.post('/:id/retry', authenticate, async (req, res) => {
  try {
    const execution = await Execution.findById(req.params.id)
      .populate('workflow', 'owner');

    if (!execution) {
      return res.status(404).json({
        success: false,
        error: 'Execution not found'
      });
    }

    if (execution.workflow.owner.toString() !== req.userId) {
      return res.status(403).json({
        success: false,
        error: 'Not authorized to retry this execution'
      });
    }

    const newExecution = new Execution({
      workflow: execution.workflow._id,
      triggeredBy: 'manual',
      status: 'running',
      steps: execution.steps.map(step => ({
        ...step,
        status: 'pending',
        output: undefined,
        error: undefined
      })),
      retryCount: execution.retryCount + 1
    });

    await newExecution.save();

    res.json({
      success: true,
      data: newExecution
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

module.exports = router;
