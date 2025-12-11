import create from 'zustand';
import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

export const useWorkflowStore = create((set) => ({
  workflows: [],
  currentWorkflow: null,
  loading: false,
  error: null,

  fetchWorkflows: async (token) => {
    set({ loading: true, error: null });
    try {
      const response = await axios.get(`${API_URL}/api/workflows`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      set({ workflows: response.data.data, loading: false });
    } catch (error) {
      set({ error: error.message, loading: false });
    }
  },

  fetchWorkflow: async (id, token) => {
    set({ loading: true, error: null });
    try {
      const response = await axios.get(`${API_URL}/api/workflows/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      set({ currentWorkflow: response.data.data, loading: false });
    } catch (error) {
      set({ error: error.message, loading: false });
    }
  },

  createWorkflow: async (data, token) => {
    set({ loading: true, error: null });
    try {
      const response = await axios.post(`${API_URL}/api/workflows`, data, {
        headers: { Authorization: `Bearer ${token}` }
      });
      set((state) => ({
        workflows: [...state.workflows, response.data.data],
        currentWorkflow: response.data.data,
        loading: false
      }));
      return response.data.data;
    } catch (error) {
      set({ error: error.message, loading: false });
    }
  },

  updateWorkflow: async (id, data, token) => {
    set({ loading: true, error: null });
    try {
      const response = await axios.put(`${API_URL}/api/workflows/${id}`, data, {
        headers: { Authorization: `Bearer ${token}` }
      });
      set((state) => ({
        workflows: state.workflows.map(w => w._id === id ? response.data.data : w),
        currentWorkflow: response.data.data,
        loading: false
      }));
      return response.data.data;
    } catch (error) {
      set({ error: error.message, loading: false });
    }
  },

  deleteWorkflow: async (id, token) => {
    set({ loading: true, error: null });
    try {
      await axios.delete(`${API_URL}/api/workflows/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      set((state) => ({
        workflows: state.workflows.filter(w => w._id !== id),
        loading: false
      }));
    } catch (error) {
      set({ error: error.message, loading: false });
    }
  },

  toggleWorkflow: async (id, token) => {
    set({ loading: true, error: null });
    try {
      const response = await axios.post(`${API_URL}/api/workflows/${id}/toggle`, {}, {
        headers: { Authorization: `Bearer ${token}` }
      });
      set((state) => ({
        workflows: state.workflows.map(w => w._id === id ? response.data.data : w),
        loading: false
      }));
    } catch (error) {
      set({ error: error.message, loading: false });
    }
  },

  executeWorkflow: async (id, token) => {
    set({ loading: true, error: null });
    try {
      const response = await axios.post(`${API_URL}/api/workflows/${id}/execute`, {}, {
        headers: { Authorization: `Bearer ${token}` }
      });
      return response.data.data;
    } catch (error) {
      set({ error: error.message, loading: false });
    }
  }
}));
