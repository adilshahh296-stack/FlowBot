import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';

export default function Navigation() {
  const navigate = useNavigate();
  const { user, logout } = useAuthStore();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-white shadow">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <div className="text-2xl font-bold text-blue-600 cursor-pointer" onClick={() => navigate('/dashboard')}>
          n8n Automation
        </div>

        <div className="flex gap-6 items-center">
          <a href="/dashboard" className="text-gray-700 hover:text-blue-600">Dashboard</a>
          <a href="/workflows" className="text-gray-700 hover:text-blue-600">Workflows</a>
          <a href="/integrations" className="text-gray-700 hover:text-blue-600">Integrations</a>
          
          <div className="flex items-center gap-3 pl-6 border-l border-gray-200">
            <span className="text-gray-700">{user?.username || 'User'}</span>
            <button
              onClick={() => navigate('/profile')}
              className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center"
            >
              {user?.firstName?.charAt(0) || 'U'}
            </button>
            <button
              onClick={handleLogout}
              className="text-gray-700 hover:text-red-600"
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
