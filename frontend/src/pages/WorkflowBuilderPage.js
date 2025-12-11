import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuthStore } from '../store/authStore';
import { useWorkflowStore } from '../store/workflowStore';
import Navigation from '../components/shared/Navigation';
import WorkflowBuilder from '../components/WorkflowBuilder/WorkflowBuilder';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

export default function WorkflowBuilderPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { token } = useAuthStore();
  const { currentWorkflow, createWorkflow, updateWorkflow } = useWorkflowStore();
  const [workflow, setWorkflow] = useState({
    name: 'New Workflow',
    description: '',
    nodes: [],
    connections: [],
    triggers: []
  });
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (id && token) {
      setLoading(true);
      axios.get(`${API_URL}/api/workflows/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      })
        .then(res => {
          setWorkflow(res.data.data);
          setLoading(false);
        })
        .catch(err => {
          console.error('Error loading workflow:', err);
          setLoading(false);
        });
    }
  }, [id, token]);

  const handleSave = async () => {
    setSaving(true);
    try {
      if (id) {
        await updateWorkflow(id, workflow, token);
      } else {
        const newWorkflow = await createWorkflow(workflow, token);
        navigate(`/workflows/${newWorkflow._id}`);
      }
      alert('Workflow saved successfully!');
    } catch (error) {
      alert('Error saving workflow: ' + error.message);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div>
        <Navigation />
        <div className="container mt-8 text-center">
          <div className="spinner mx-auto"></div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <Navigation />
      <div className="container mt-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <input
              type="text"
              value={workflow.name}
              onChange={(e) => setWorkflow({ ...workflow, name: e.target.value })}
              className="text-4xl font-bold text-gray-800 border-none focus:outline-none"
              placeholder="Workflow Name"
            />
            <input
              type="text"
              value={workflow.description}
              onChange={(e) => setWorkflow({ ...workflow, description: e.target.value })}
              className="text-gray-600 border-none focus:outline-none"
              placeholder="Description"
            />
          </div>
          <button
            onClick={handleSave}
            disabled={saving}
            className="btn btn-primary"
          >
            {saving ? 'Saving...' : 'Save Workflow'}
          </button>
        </div>

        <WorkflowBuilder
          workflow={workflow}
          onChange={setWorkflow}
        />
      </div>
    </div>
  );
}
