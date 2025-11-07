import axios from "axios";
import { CommonConstant } from "../constants/common.constant";

const axiosInstance = axios.create({
  baseURL: "http://localhost:3001",
  headers: {
    "Content-Type": "application/json",
  },
});

// Request interceptor to add the authorization token
axiosInstance.interceptors.request.use(
  (config) => {
    // Get the token from local storage or any storage mechanism
    const token = localStorage.getItem(CommonConstant.USER_TOKEN);

    // If the token is available, add it to the request headers
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => {
    // Handle request errors
    return Promise.reject(error);
  }
);

// Response interceptor (optional)
axiosInstance.interceptors.response.use(
  (response) => {
    // Handle the response data
    return response;
  },
  (error) => {
    // Handle response errors
    if (error.response && error.response.status === 401) {
      // Handle unauthorized access (e.g., redirect to login page)
      console.log("Unauthorized access, redirecting to login...");
    }

    return Promise.reject(error);
  }
);

// axiosInstance.defaults.headers.common["X-Requested-With"] = "XMLHttpRequest";

// axiosInstance.get("/sanctum/csrf-cookie");

export default axiosInstance;
