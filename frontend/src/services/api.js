import axios from 'axios';

// Backend API base URL
const API = axios.create({
    baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
    headers: {
        'Content-Type': 'application/json'
    }
});

// Auth functions
export const signup = (userData) => API.post('/auth/signup', userData);
export const signin = (userData) => API.post('/auth/signin', userData);
export const checkHealth = () => API.get('/health');

export default API;