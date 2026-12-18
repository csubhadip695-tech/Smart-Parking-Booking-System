import axios from "axios";

// ========================================
// USER API INSTANCE
// ========================================

const api = axios.create({
  baseURL: "http://localhost:5000/api",

  headers: {
    "Content-Type": "application/json",
  },

  timeout: 10000,
});

// ========================================
// REQUEST INTERCEPTOR
// ========================================
// Normal logged-in user-er JWT token
// automatically request-er Authorization header-e
// add korbe.

api.interceptors.request.use(
  (config) => {
    const token =
      localStorage.getItem(
        "smartparkToken"
      );

    if (token) {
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
// Authentication token invalid/expired hole
// user-side session clear kore login page-e
// redirect korbe.

api.interceptors.response.use(
  (response) => {
    return response;
  },

  (error) => {
    if (error.response) {
      const status =
        error.response.status;

      // Unauthorized
      if (status === 401) {
        localStorage.removeItem(
          "smartparkToken"
        );

        localStorage.removeItem(
          "smartparkCurrentUser"
        );

        localStorage.removeItem(
          "smartparkAuth"
        );

        // Current page admin page hole
        // admin session-e interfere korbe na.
        const currentPath =
          window.location.pathname;

        if (
          !currentPath.startsWith(
            "/admin"
          )
        ) {
          window.location.href =
            "/login";
        }
      }
    }

    return Promise.reject(error);
  }
);

export default api;