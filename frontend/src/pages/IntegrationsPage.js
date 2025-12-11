import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useAuthStore } from '../store/authStore';
import Navigation from '../components/shared/Navigation';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

export default function IntegrationsPage() {
  const { token } = useAuthStore();
  const [availableIntegrations, setAvailableIntegrations] = useState([]);
  const [userIntegrations, setUserIntegrations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedIntegration, setSelectedIntegration] = useState(null);

  useEffect(() => {
    const fetchIntegrations = async () => {
      try {
        const headers = { Authorization: `Bearer ${token}` };
        const [availableRes, userRes] = await Promise.all([
          axios.get(`${API_URL}/api/integrations/available`, { headers }),
          axios.get(`${API_URL}/api/integrations`, { headers })
        ]);
        setAvailableIntegrations(availableRes.data.data);
        setUserIntegrations(userRes.data.data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching integrations:', error);
        setLoading(false);
      }
    };

    if (token) {
      fetchIntegrations();
    }
  }, [token]);

  const handleConnect = (integration) => {
    setSelectedIntegration(integration);
    // In real implementation, this would open OAuth flow
    alert(`Connecting to ${integration.name}...`);
  };

  const handleDisconnect = async (integrationId) => {
    if (window.confirm('Are you sure you want to disconnect this integration?')) {
      try {
        await axios.delete(`${API_URL}/api/integrations/${integrationId}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setUserIntegrations(userIntegrations.filter(i => i._id !== integrationId));
      } catch (error) {
        alert('Error disconnecting integration: ' + error.message);
      }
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
        <h1 className="text-4xl font-bold mb-8 text-gray-800">Integrations</h1>

        {/* Available Integrations */}
        <h2 className="text-2xl font-bold mb-4 text-gray-800">Available</h2>
        <div className="grid grid-3 mb-12">
          {availableIntegrations.map((integration) => {
            const isConnected = userIntegrations.some(u => u.type === integration.id);
            return (
              <div key={integration.id} className="card">
                <h3 className="text-xl font-bold text-gray-800 mb-2">{integration.name}</h3>
                <p className="text-gray-600 text-sm mb-4">{integration.description}</p>
                <button
                  onClick={() => handleConnect(integration)}
                  disabled={isConnected}
                  className={`btn w-full ${isConnected ? 'btn-secondary' : 'btn-primary'}`}
                >
                  {isConnected ? 'Connected' : 'Connect'}
                </button>
              </div>
            );
          })}
        </div>

        {/* Connected Integrations */}
        <h2 className="text-2xl font-bold mb-4 text-gray-800">Connected</h2>
        <div className="grid grid-3">
          {userIntegrations.length > 0 ? (
            userIntegrations.map((integration) => (
              <div key={integration._id} className="card">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-bold text-gray-800">{integration.name}</h3>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                    integration.isActive ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                  }`}>
                    {integration.isActive ? 'Active' : 'Inactive'}
                  </span>
                </div>
                <p className="text-sm text-gray-600 mb-4">Type: {integration.type}</p>
                <div className="flex gap-2">
                  <button className="flex-1 btn btn-secondary text-sm">Edit</button>
                  <button
                    onClick={() => handleDisconnect(integration._id)}
                    className="flex-1 btn btn-danger text-sm"
                  >
                    Disconnect
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="card col-span-3 text-center py-8">
              <p className="text-gray-600">No integrations connected yet</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
