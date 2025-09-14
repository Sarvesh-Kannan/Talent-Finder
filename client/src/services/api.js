import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

// Create axios instance
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// API functions
export const getCandidates = async (page = 1, limit = 20, filters = {}) => {
  try {
    const queryParams = new URLSearchParams({
      page,
      limit,
      ...filters,
    });
    
    const response = await api.get(`/candidates?${queryParams}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching candidates:', error);
    throw error;
  }
};

export const getCandidateByEmail = async (email) => {
  try {
    const response = await api.get(`/candidates/${email}`);
    return response.data;
  } catch (error) {
    console.error(`Error fetching candidate ${email}:`, error);
    throw error;
  }
};

export const getTopCandidates = async (count = 5) => {
  try {
    const response = await api.get(`/top-candidates?count=${count}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching top candidates:', error);
    throw error;
  }
};

export const getAnalytics = async () => {
  try {
    const response = await api.get('/analytics');
    return response.data;
  } catch (error) {
    console.error('Error fetching analytics:', error);
    throw error;
  }
};

export default api; 