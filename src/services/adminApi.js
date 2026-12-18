import axios from "axios";

const adminApi = axios.create({
  baseURL:
    "http://localhost:5000/api",

  timeout: 15000,

  headers: {
    "Content-Type":
      "application/json",
  },
});

// ========================================
// REQUEST INTERCEPTOR
// ========================================

adminApi.interceptors.request.use(
  (config) => {
    const token =
      localStorage.getItem(
        "smartparkAdminToken"
      );

    if (token) {
      config.headers =
        config.headers || {};

      config.headers.Authorization =
        `Bearer ${token}`;
    }

    return config;
  },

  (error) => {
    return Promise.reject(error);
  }
);

// ========================================
// RESPONSE INTERCEPTOR
// ========================================

adminApi.interceptors.response.use(
  (response) => {
    return response;
  },

  (error) => {
    if (
      error.response?.status === 401 ||
      error.response?.status === 403
    ) {
      console.error(
        "Admin authentication error:",
        error.response.data
      );
    }

    return Promise.reject(error);
  }
);

export default adminApi;