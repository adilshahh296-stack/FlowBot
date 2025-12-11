import create from 'zustand';
import { persist } from 'zustand/middleware';
import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

export const useAuthStore = create(
  persist(
    (set) => ({
      token: null,
      user: null,
      loading: false,
      error: null,

      login: async (email, password) => {
        set({ loading: true, error: null });
        try {
          const response = await axios.post(`${API_URL}/api/auth/login`, {
            email,
            password
          });
          const { token, user } = response.data.data;
          set({ token, user, loading: false });
          return response.data;
        } catch (error) {
          const errorMsg = error.response?.data?.error || 'Login failed';
          set({ error: errorMsg, loading: false });
          throw error;
        }
      },

      register: async (username, email, password, firstName, lastName) => {
        set({ loading: true, error: null });
        try {
          const response = await axios.post(`${API_URL}/api/auth/register`, {
            username,
            email,
            password,
            firstName,
            lastName
          });
          const { token, user } = response.data.data;
          set({ token, user, loading: false });
          return response.data;
        } catch (error) {
          const errorMsg = error.response?.data?.error || 'Registration failed';
          set({ error: errorMsg, loading: false });
          throw error;
        }
      },

      logout: () => {
        set({ token: null, user: null });
      },

      checkAuth: async () => {
        const token = localStorage.getItem('state')
          ? JSON.parse(localStorage.getItem('state')).state?.token
          : null;

        if (token) {
          try {
            axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
            const response = await axios.get(`${API_URL}/api/auth/me`);
            set({ user: response.data.data });
          } catch (error) {
            set({ token: null, user: null });
          }
        }
      },

      setToken: (token) => set({ token })
    }),
    {
      name: 'auth-store'
    }
  )
);
