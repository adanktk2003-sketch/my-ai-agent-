import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

const apiClient = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const leadService = {
  // Get all leads
  getAllLeads: async (params = {}) => {
    try {
      const response = await apiClient.get('/leads', { params });
      return response.data;
    } catch (error) {
      console.error('Error fetching leads:', error);
      throw error;
    }
  },

  // Get qualified leads
  getQualifiedLeads: async () => {
    try {
      const response = await apiClient.get('/leads/qualified');
      return response.data;
    } catch (error) {
      console.error('Error fetching qualified leads:', error);
      throw error;
    }
  },

  // Get stats
  getStats: async () => {
    try {
      const response = await apiClient.get('/stats');
      return response.data;
    } catch (error) {
      console.error('Error fetching stats:', error);
      throw error;
    }
  },
  
  // Trigger outreach
  triggerOutreach: async () => {
    try {
      const response = await apiClient.post('/outreach');
      return response.data;
    } catch (error) {
      console.error('Error triggering outreach:', error);
      throw error;
    }
  }
};
