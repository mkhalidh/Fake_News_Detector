import axios from "axios";

// API URLs from environment variables
const AUTH_API_URL = import.meta.env.VITE_AUTH_API_URL || "http://localhost:5000/api";
const ML_API_URL = import.meta.env.VITE_ML_API_URL || "http://localhost:8000";

// Create axios instances for different services
const authApi = axios.create({
    baseURL: AUTH_API_URL,
    headers: {
        "Content-Type": "application/json",
    },
});

const mlApi = axios.create({
    baseURL: ML_API_URL,
    headers: {
        "Content-Type": "application/json",
    },
});

// Add token to auth API requests
authApi.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

// Auth APIs
export const signup = async (userData) => {
  try {
    const response = await authApi.post("/signup", userData);

    if (response.data?.token && response.data?.data?.user) {
      localStorage.setItem("token", response.data.token);
      localStorage.setItem("user", JSON.stringify(response.data.data.user));
    } else {
      throw new Error("Signup failed: invalid server response");
    }

    return response.data;
  } catch (error) {
    throw error.response?.data?.message || error.message;
  }
};



export const login = async (credentials) => {
  try {
    const response = await authApi.post("/login", credentials);

    if (response.data?.token && response.data?.data?.user) {
      localStorage.setItem("token", response.data.token);
      localStorage.setItem("user", JSON.stringify(response.data.data.user));
    } else {
      throw new Error("Login failed: invalid server response");
    }

    return response.data;
  } catch (error) {
    throw error.response?.data?.message || error.message;
  }
};



export const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
};

// Safely parse user from localStorage
export const getCurrentUser = () => {
  try {
    const userStr = localStorage.getItem("user");
    if (!userStr || userStr === "undefined") return null;
    return JSON.parse(userStr);
  } catch (err) {
    console.error("Failed to parse user from localStorage:", err);
    localStorage.removeItem("user");
    return null;
  }
};




// User Profile APIs
export const updateProfile = async (userData) => {
  try {
    const response = await authApi.put("/profile", userData); // <-- removed /auth
    localStorage.setItem("user", JSON.stringify(response.data.user));
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const changePassword = async (passwordData) => {
  try {
    const response = await authApi.post("/change-password", passwordData); // <-- removed /auth
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

// User Stats APIs
export const getUserStats = async () => {
    try {
        const response = await authApi.get("/stats");
        return response.data;
    } catch (error) {
        throw error.response?.data || error.message;
    }
};

export const getUserPredictions = async (page = 1, limit = 10) => {
    try {
        const response = await authApi.get(`/predictions?page=${page}&limit=${limit}`);
        return response.data;
    } catch (error) {
        throw error.response?.data || error.message;
    }
};