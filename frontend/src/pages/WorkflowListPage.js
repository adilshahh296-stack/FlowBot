import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuthStore } from '../store/authStore';
import { useWorkflowStore } from '../store/workflowStore';
import Navigation from '../components/shared/Navigation';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

export default function WorkflowListPage() {
  const navigate = useNavigate();
  const { token } = useAuthStore();
  const { workflows, fetchWorkflows, deleteWorkflow, toggleWorkflow, loading } = useWorkflowStore();
  const [localLoading, setLocalLoading] = useState(true);

  useEffect(() => {
    if (token) {
      fetchWorkflows(token).then(() => setLocalLoading(false));
    }
  }, [token]);

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this workflow?')) {
      await deleteWorkflow(id, token);
    }
  };

  const handleToggle = async (id) => {
    await toggleWorkflow(id, token);
  };

  return (
    <div>
      <Navigation />
      <div className="container mt-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800">Workflows</h1>
          <button
            onClick={() => navigate('/workflows/new')}
            className="btn btn-primary"
          >
            + New Workflow
          </button>
        </div>

        {localLoading ? (
          <div className="text-center">
            <div className="spinner mx-auto"></div>
          </div>
        ) : workflows.length > 0 ? (
          <div className="grid grid-2">
            {workflows.map((workflow) => (
              <div key={workflow._id} className="card cursor-pointer hover:shadow-lg transition-shadow">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-gray-800">{workflow.name}</h3>
                    <p className="text-sm text-gray-600">{workflow.description}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                    workflow.isActive ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                  }`}>
                    {workflow.isActive ? 'Active' : 'Inactive'}
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-4 mb-4 py-4 border-t border-gray-200">
                  <div>
                    <p className="text-gray-600 text-sm">Total Executions</p>
                    <p className="text-2xl font-bold text-gray-800">{workflow.stats?.totalExecutions || 0}</p>
                  </div>
                  <div>
                    <p className="text-gray-600 text-sm">Success Rate</p>
                    <p className="text-2xl font-bold text-green-600">
                      {workflow.stats?.totalExecutions > 0
                        ? Math.round((workflow.stats.successfulExecutions / workflow.stats.totalExecutions) * 100)
                        : 0}%
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-600 text-sm">Avg Time</p>
                    <p className="text-2xl font-bold text-gray-800">{workflow.stats?.averageExecutionTime || 0}ms</p>
                  </div>
                </div>

                <div className="flex gap-2 pt-4 border-t border-gray-200">
                  <button
                    onClick={() => navigate(`/workflows/${workflow._id}`)}
                    className="flex-1 btn btn-primary text-sm"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleToggle(workflow._id)}
                    className="flex-1 btn btn-secondary text-sm"
                  >
                    {workflow.isActive ? 'Disable' : 'Enable'}
                  </button>
                  <button
                    onClick={() => handleDelete(workflow._id)}
                    className="flex-1 btn btn-danger text-sm"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="card text-center py-16">
            <p className="text-gray-600 mb-4">No workflows yet. Create your first one!</p>
            <button
              onClick={() => navigate('/workflows/new')}
              className="btn btn-primary"
            >
              Create Workflow
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
