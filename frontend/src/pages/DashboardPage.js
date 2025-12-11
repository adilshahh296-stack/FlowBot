import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuthStore } from '../store/authStore';
import Navigation from '../components/shared/Navigation';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';
const COLORS = ['#3b82f6', '#ef4444', '#10b981'];

export default function DashboardPage() {
  const navigate = useNavigate();
  const { token } = useAuthStore();
  const [stats, setStats] = useState(null);
  const [recentExecutions, setRecentExecutions] = useState([]);
  const [performance, setPerformance] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const headers = { Authorization: `Bearer ${token}` };

        const [statsRes, executionsRes, perfRes] = await Promise.all([
          axios.get(`${API_URL}/api/dashboard/stats`, { headers }),
          axios.get(`${API_URL}/api/dashboard/recent-executions`, { headers }),
          axios.get(`${API_URL}/api/dashboard/performance`, { headers })
        ]);

        setStats(statsRes.data.data);
        setRecentExecutions(executionsRes.data.data);
        setPerformance(perfRes.data.data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
        setLoading(false);
      }
    };

    if (token) {
      fetchDashboardData();
    }
  }, [token]);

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
        <h1 className="text-4xl font-bold mb-8 text-gray-800">Dashboard</h1>

        {/* Statistics Cards */}
        <div className="grid grid-3 mb-8">
          <div className="card">
            <h3 className="text-gray-600 text-sm font-medium">Total Workflows</h3>
            <p className="text-3xl font-bold text-gray-800 mt-2">{stats?.totalWorkflows || 0}</p>
          </div>
          <div className="card">
            <h3 className="text-gray-600 text-sm font-medium">Active Workflows</h3>
            <p className="text-3xl font-bold text-green-600 mt-2">{stats?.activeWorkflows || 0}</p>
          </div>
          <div className="card">
            <h3 className="text-gray-600 text-sm font-medium">Total Executions</h3>
            <p className="text-3xl font-bold text-blue-600 mt-2">{stats?.totalExecutions || 0}</p>
          </div>
          <div className="card">
            <h3 className="text-gray-600 text-sm font-medium">Successful</h3>
            <p className="text-3xl font-bold text-green-600 mt-2">{stats?.successfulExecutions || 0}</p>
          </div>
          <div className="card">
            <h3 className="text-gray-600 text-sm font-medium">Failed</h3>
            <p className="text-3xl font-bold text-red-600 mt-2">{stats?.failedExecutions || 0}</p>
          </div>
          <div className="card">
            <h3 className="text-gray-600 text-sm font-medium">Avg Execution Time</h3>
            <p className="text-3xl font-bold text-gray-800 mt-2">{stats?.averageExecutionTime || 0}ms</p>
          </div>
        </div>

        {/* Charts */}
        <div className="grid grid-2 mb-8">
          <div className="card">
            <h2 className="text-xl font-bold mb-4 text-gray-800">Workflow Performance</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={performance}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="workflowName" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="successRate" fill="#3b82f6" name="Success Rate %" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="card">
            <h2 className="text-xl font-bold mb-4 text-gray-800">Execution Status</h2>
            {stats && (
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={[
                      { name: 'Successful', value: stats.successfulExecutions },
                      { name: 'Failed', value: stats.failedExecutions },
                      { name: 'Pending', value: stats.totalExecutions - stats.successfulExecutions - stats.failedExecutions }
                    ]}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, value }) => `${name}: ${value}`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {COLORS.map((color, index) => (
                      <Cell key={`cell-${index}`} fill={color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>

        {/* Recent Executions */}
        <div className="card">
          <h2 className="text-xl font-bold mb-4 text-gray-800">Recent Executions</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 text-gray-700 font-semibold">Workflow</th>
                  <th className="text-left py-3 px-4 text-gray-700 font-semibold">Status</th>
                  <th className="text-left py-3 px-4 text-gray-700 font-semibold">Triggered By</th>
                  <th className="text-left py-3 px-4 text-gray-700 font-semibold">Date</th>
                </tr>
              </thead>
              <tbody>
                {recentExecutions.length > 0 ? (
                  recentExecutions.map((execution) => (
                    <tr key={execution._id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-3 px-4 text-gray-800">{execution.workflow?.name}</td>
                      <td className="py-3 px-4">
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                          execution.status === 'success' ? 'bg-green-100 text-green-800' :
                          execution.status === 'failed' ? 'bg-red-100 text-red-800' :
                          execution.status === 'running' ? 'bg-blue-100 text-blue-800' :
                          'bg-gray-100 text-gray-800'
                        }`}>
                          {execution.status}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-gray-600">{execution.triggeredBy}</td>
                      <td className="py-3 px-4 text-gray-600">{new Date(execution.createdAt).toLocaleString()}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="4" className="py-8 text-center text-gray-500">
                      No executions yet
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
