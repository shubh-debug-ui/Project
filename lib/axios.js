import axios from "axios";

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000",
  timeout: 10000, // 10 seconds timeout
});

// Request interceptor to add JWT token
api.interceptors.request.use(
  (config) => {
    const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Only mark as network error if it's actually a network issue
    // Check for specific network error conditions
    const isNetworkError = 
      error.code === "ECONNABORTED" || // Timeout
      error.code === "ERR_NETWORK" || // Network error
      (error.message === "Network Error" && !error.response) || // Network error without response
      (error.request && !error.response); // Request made but no response received
    
    if (isNetworkError) {
      error.networkError = true;
      error.message = "Cannot connect to server. Please make sure the backend is running on http://localhost:3000";
    } else if (error.response) {
      // Server responded with an error status
      // Handle specific status codes
      if (error.response.status === 401) {
        // Unauthorized - clear token and redirect to login
        if (typeof window !== "undefined") {
          localStorage.removeItem("token");
          // Don't redirect if we're already on login page
          if (window.location.pathname !== "/login") {
            window.location.href = "/login";
          }
        }
      }
      // For other errors, let the component handle the error message
    }
    
    return Promise.reject(error);
  }
);

export default api;
export { api };
