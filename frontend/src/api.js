// src/api.js
import axios from "axios";

// Create an axios instance
const api = axios.create({
  baseURL: "http://127.0.0.1:8000", // तुमच्या FastAPI backend URL प्रमाणे बदल करा
  headers: {
    "Content-Type": "application/json",
  },
});

// Optional: Add interceptors for error handling / auth if needed
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error("API Error:", error.response || error);
    return Promise.reject(error);
  }
);

export default api;