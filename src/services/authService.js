import api from "./api";

// ===============================
// REGISTER USER
// POST /api/auth/register
// ===============================
export const registerUser = async (
  userData
) => {
  const response = await api.post(
    "/auth/register",
    userData
  );

  return response.data;
};

// ===============================
// LOGIN USER
// POST /api/auth/login
// ===============================
export const loginUser = async (
  loginData
) => {
  const response = await api.post(
    "/auth/login",
    loginData
  );

  return response.data;
};

// ===============================
// CURRENT LOGGED-IN USER
// GET /api/auth/me
// ===============================
export const getCurrentUser = async () => {
  const response = await api.get(
    "/auth/me"
  );

  return response.data;
};