import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:8080/api',
    headers: {
        'Content-Type': 'application/json',
    },
});

// Request interceptor for adding auth token
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

// Response interceptor for error handling
api.interceptors.response.use(
    (response) => {
        // If the response follows the ApiResponse structure, unwrap the data
        if (response.data && typeof response.data === 'object' && 'success' in response.data) {
            if (response.data.success) {
                return { ...response, data: response.data.data };
            } else {
                return Promise.reject(new Error(response.data.message || 'API Error'));
            }
        }
        return response;
    },
    (error) => {
        console.error('API Error:', error);
        const message = error.response?.data?.message || error.message || 'An unexpected error occurred';
        return Promise.reject(new Error(message));
    }
);

export default api;
