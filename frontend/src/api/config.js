import axios from 'axios';

// API URLs from environment variables
export const AUTH_API_URL = import.meta.env.VITE_AUTH_API_URL || 'http://localhost:3000/api/auth';
export const PREDICTION_API_URL = import.meta.env.VITE_PREDICTION_API_URL || 'http://localhost:3000/api/predictions';
export const ML_API_URL = import.meta.env.VITE_ML_API_URL || 'http://localhost:8000';

// ---------------------------
// Create axios instances
// ---------------------------
export const authApi = axios.create({
    baseURL: AUTH_API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

export const predictionApi = axios.create({
    baseURL: PREDICTION_API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

export const mlApi = axios.create({
    baseURL: ML_API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// ---------------------------
// Add token to auth and prediction API requests
// ---------------------------
[authApi, predictionApi].forEach(api => {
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
});

// ---------------------------
// Add response interceptor for auth & prediction APIs
// ---------------------------
[authApi, predictionApi].forEach(api => {
    api.interceptors.response.use(
        (response) => response,
        (error) => {
            // Handle token expiration
            if (error.response?.status === 401) {
                localStorage.removeItem('token');
                localStorage.removeItem('user');
                window.location.href = '/login';
            }
            return Promise.reject(error.response?.data || error.message);
        }
    );
});

// Optional: mlApi can have its own interceptor if needed
mlApi.interceptors.response.use(
    response => response,
    error => Promise.reject(error.response?.data || error.message)
);
