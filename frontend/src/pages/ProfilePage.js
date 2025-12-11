import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useAuthStore } from '../store/authStore';
import Navigation from '../components/shared/Navigation';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

export default function ProfilePage() {
  const { token, user, logout } = useAuthStore();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await axios.get(`${API_URL}/api/users/profile`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setProfile(response.data.data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching profile:', error);
        setLoading(false);
      }
    };

    if (token) {
      fetchProfile();
    }
  }, [token]);

  const handleSave = async () => {
    setSaving(true);
    try {
      await axios.put(`${API_URL}/api/users/profile`, profile, {
        headers: { Authorization: `Bearer ${token}` }
      });
      alert('Profile updated successfully!');
    } catch (error) {
      alert('Error updating profile: ' + error.message);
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
      <div className="container mt-8 max-w-2xl">
        <h1 className="text-4xl font-bold mb-8 text-gray-800">Profile Settings</h1>

        <div className="card mb-8">
          <h2 className="text-2xl font-bold mb-6 text-gray-800">Personal Information</h2>

          {profile && (
            <form onSubmit={(e) => { e.preventDefault(); handleSave(); }}>
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="form-group">
                  <label className="form-label">First Name</label>
                  <input
                    type="text"
                    className="form-input"
                    value={profile.firstName || ''}
                    onChange={(e) => setProfile({ ...profile, firstName: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Last Name</label>
                  <input
                    type="text"
                    className="form-input"
                    value={profile.lastName || ''}
                    onChange={(e) => setProfile({ ...profile, lastName: e.target.value })}
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Email</label>
                <input
                  type="email"
                  className="form-input"
                  value={profile.email || ''}
                  disabled
                />
              </div>

              <div className="form-group">
                <label className="form-label">Username</label>
                <input
                  type="text"
                  className="form-input"
                  value={profile.username || ''}
                  disabled
                />
              </div>

              <h3 className="text-xl font-bold mb-4 mt-8 text-gray-800">Preferences</h3>

              <div className="form-group">
                <label className="form-label">Theme</label>
                <select
                  className="form-input"
                  value={profile.settings?.theme || 'light'}
                  onChange={(e) => setProfile({
                    ...profile,
                    settings: { ...profile.settings, theme: e.target.value }
                  })}
                >
                  <option value="light">Light</option>
                  <option value="dark">Dark</option>
                </select>
              </div>

              <div className="mb-4">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={profile.settings?.notifications || false}
                    onChange={(e) => setProfile({
                      ...profile,
                      settings: { ...profile.settings, notifications: e.target.checked }
                    })}
                    className="mr-2"
                  />
                  <span className="text-gray-700">Enable notifications</span>
                </label>
              </div>

              <div className="mb-6">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={profile.settings?.emailNotifications || false}
                    onChange={(e) => setProfile({
                      ...profile,
                      settings: { ...profile.settings, emailNotifications: e.target.checked }
                    })}
                    className="mr-2"
                  />
                  <span className="text-gray-700">Email notifications</span>
                </label>
              </div>

              <button
                type="submit"
                disabled={saving}
                className="btn btn-primary w-full"
              >
                {saving ? 'Saving...' : 'Save Changes'}
              </button>
            </form>
          )}
        </div>

        <div className="card">
          <h2 className="text-2xl font-bold mb-6 text-gray-800">Account</h2>
          <button
            onClick={() => {
              logout();
              window.location.href = '/login';
            }}
            className="btn btn-danger w-full"
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}
