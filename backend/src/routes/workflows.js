const express = require('express');
const router = express.Router();
const { authenticate } = require('../middleware/auth');
const Workflow = require('../models/Workflow');
const Execution = require('../models/Execution');

// Get all workflows
router.get('/', authenticate, async (req, res) => {
  try {
    const workflows = await Workflow.find({ owner: req.userId })
      .select('name description isActive stats createdAt')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      data: workflows
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Get workflow by ID
router.get('/:id', authenticate, async (req, res) => {
  try {
    const workflow = await Workflow.findById(req.params.id);

    if (!workflow) {
      return res.status(404).json({
        success: false,
        error: 'Workflow not found'
      });
    }

    if (workflow.owner.toString() !== req.userId) {
      return res.status(403).json({
        success: false,
        error: 'Not authorized to access this workflow'
      });
    }

    res.json({
      success: true,
      data: workflow
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Create workflow
router.post('/', authenticate, async (req, res) => {
  try {
    const { name, description, nodes, connections, triggers } = req.body;

    const workflow = new Workflow({
      name,
      description,
      owner: req.userId,
      nodes: nodes || [],
      connections: connections || [],
      triggers: triggers || []
    });

    await workflow.save();

    res.status(201).json({
      success: true,
      data: workflow
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Update workflow
router.put('/:id', authenticate, async (req, res) => {
  try {
    let workflow = await Workflow.findById(req.params.id);

    if (!workflow) {
      return res.status(404).json({
        success: false,
        error: 'Workflow not found'
      });
    }

    if (workflow.owner.toString() !== req.userId) {
      return res.status(403).json({
        success: false,
        error: 'Not authorized to update this workflow'
      });
    }

    const { name, description, nodes, connections, triggers, isActive, tags } = req.body;

    workflow.name = name || workflow.name;
    workflow.description = description || workflow.description;
    workflow.nodes = nodes || workflow.nodes;
    workflow.connections = connections || workflow.connections;
    workflow.triggers = triggers || workflow.triggers;
    if (isActive !== undefined) workflow.isActive = isActive;
    workflow.tags = tags || workflow.tags;
    workflow.updatedAt = new Date();

    await workflow.save();

    res.json({
      success: true,
      data: workflow
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Delete workflow
router.delete('/:id', authenticate, async (req, res) => {
  try {
    const workflow = await Workflow.findById(req.params.id);

    if (!workflow) {
      return res.status(404).json({
        success: false,
        error: 'Workflow not found'
      });
    }

    if (workflow.owner.toString() !== req.userId) {
      return res.status(403).json({
        success: false,
        error: 'Not authorized to delete this workflow'
      });
    }

    await Workflow.findByIdAndRemove(req.params.id);

    res.json({
      success: true,
      message: 'Workflow deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Toggle workflow active status
router.post('/:id/toggle', authenticate, async (req, res) => {
  try {
    let workflow = await Workflow.findById(req.params.id);

    if (!workflow) {
      return res.status(404).json({
        success: false,
        error: 'Workflow not found'
      });
    }

    if (workflow.owner.toString() !== req.userId) {
      return res.status(403).json({
        success: false,
        error: 'Not authorized to update this workflow'
      });
    }

    workflow.isActive = !workflow.isActive;
    await workflow.save();

    res.json({
      success: true,
      data: workflow
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Execute workflow
router.post('/:id/execute', authenticate, async (req, res) => {
  try {
    const workflow = await Workflow.findById(req.params.id);

    if (!workflow) {
      return res.status(404).json({
        success: false,
        error: 'Workflow not found'
      });
    }

    if (workflow.owner.toString() !== req.userId) {
      return res.status(403).json({
        success: false,
        error: 'Not authorized to execute this workflow'
      });
    }

    // Create execution record
    const execution = new Execution({
      workflow: workflow._id,
      triggeredBy: 'manual',
      status: 'running',
      steps: workflow.nodes.map(node => ({
        nodeId: node.id,
        nodeName: node.name,
        status: 'pending'
      }))
    });

    await execution.save();

    // Emit real-time update via Socket.IO
    const io = req.app.get('io');
    io.to(`workflow-${workflow._id}`).emit('execution-started', {
      workflowId: workflow._id,
      executionId: execution._id
    });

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

module.exports = router;
