import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import {
  getCurrentUser,
  loginUser as loginApi,
  registerUser as registerApi,
} from "../services/authService";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // ===============================
  // CHECK AUTHENTICATION
  // ===============================

  useEffect(() => {
    const checkAuth = async () => {
      const token =
        localStorage.getItem("smartparkToken");

      if (!token) {
        setUser(null);
        setLoading(false);
        return;
      }

      try {
        const response =
          await getCurrentUser();

        if (
          response.success &&
          response.user
        ) {
          setUser(response.user);

          localStorage.setItem(
            "smartparkCurrentUser",
            JSON.stringify(response.user)
          );

          localStorage.setItem(
            "smartparkAuth",
            "true"
          );
        } else {
          logout();
        }
      } catch (error) {
        console.error(
          "Auth Check Error:",
          error
        );

        logout();
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, []);

  // ===============================
  // LOGIN
  // ===============================

  const login = async (email, password) => {
    const response = await loginApi({
      email,
      password,
    });

    if (
      response.success &&
      response.user &&
      response.token
    ) {
      if (response.user.role === "admin") {
        localStorage.setItem(
          "smartparkAdminToken",
          response.token
        );

        localStorage.setItem(
          "smartparkAdminUser",
          JSON.stringify(response.user)
        );

        localStorage.removeItem(
          "smartparkToken"
        );

        localStorage.removeItem(
          "smartparkCurrentUser"
        );

        localStorage.removeItem(
          "smartparkAuth"
        );

        setUser(null);
      } else {
        localStorage.setItem(
          "smartparkToken",
          response.token
        );

        localStorage.setItem(
          "smartparkCurrentUser",
          JSON.stringify(response.user)
        );

        localStorage.setItem(
          "smartparkAuth",
          "true"
        );

        localStorage.removeItem(
          "smartparkAdminToken"
        );

        localStorage.removeItem(
          "smartparkAdminUser"
        );

        setUser(response.user);
      }
    }

    return response;
  };

  // ===============================
  // REGISTER
  // ===============================

  const register = async (userData) => {
    const response =
      await registerApi(userData);

    return response;
  };

  // ===============================
  // LOGOUT
  // ===============================

  const logout = () => {
    localStorage.removeItem(
      "smartparkToken"
    );

    localStorage.removeItem(
      "smartparkCurrentUser"
    );

    localStorage.removeItem(
      "smartparkAuth"
    );

    setUser(null);
  };

  // ===============================
  // AUTH CONTEXT VALUE
  // ===============================

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        register,
        logout,
        isAuthenticated: !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

// ===============================
// CUSTOM HOOK
// ===============================

export function useAuth() {
  return useContext(AuthContext);
}

export default AuthContext;