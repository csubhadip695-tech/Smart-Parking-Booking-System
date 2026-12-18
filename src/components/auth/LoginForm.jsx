
import { useState } from "react";

import {
  Eye,
  EyeOff,
  LogIn,
} from "lucide-react";

import {
  Link,
  useLocation,
  useNavigate,
} from "react-router-dom";

import { useAuth } from "../../context/AuthContext";

function LoginForm() {
  const navigate = useNavigate();
  const location = useLocation();

  // AuthContext
  const { login } = useAuth();

  const [showPassword, setShowPassword] =
    useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const successMessage =
    location.state?.message || "";

  // ===============================
  // HANDLE INPUT
  // ===============================

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    setError("");
  };

  // ===============================
  // LOGIN
  // ===============================

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");

    if (
      !formData.email.trim() ||
      !formData.password
    ) {
      setError(
        "Please enter email and password."
      );

      return;
    }

    try {
      setLoading(true);

      // Login through AuthContext
      const response = await login(
        formData.email.trim(),
        formData.password
      );

      if (
        !response ||
        !response.success ||
        !response.user ||
        !response.token
      ) {
        setError(
          response?.message ||
            "Login failed. Please try again."
        );

        return;
      }

      const loggedInUser = response.user;

      // ===============================
      // ADMIN LOGIN
      // ===============================

      if (loggedInUser.role === "admin") {
        localStorage.setItem(
          "smartparkAdminToken",
          response.token
        );

        localStorage.setItem(
          "smartparkAdminUser",
          JSON.stringify(loggedInUser)
        );

        // Remove normal user session
        localStorage.removeItem(
          "smartparkToken"
        );

        localStorage.removeItem(
          "smartparkCurrentUser"
        );

        localStorage.removeItem(
          "smartparkAuth"
        );

        localStorage.removeItem(
          "smartparkRegisteredUser"
        );

        navigate("/admin/dashboard", {
          replace: true,
        });

        return;
      }

      // ===============================
      // NORMAL USER LOGIN
      // ===============================

      localStorage.setItem(
        "smartparkToken",
        response.token
      );

      localStorage.setItem(
        "smartparkCurrentUser",
        JSON.stringify(loggedInUser)
      );

      localStorage.setItem(
        "smartparkAuth",
        "true"
      );

      // Remove admin session
      localStorage.removeItem(
        "smartparkAdminToken"
      );

      localStorage.removeItem(
        "smartparkAdminUser"
      );

      localStorage.removeItem(
        "smartparkRegisteredUser"
      );

      // Go to USER dashboard
      navigate("/dashboard", {
        replace: true,
      });

    } catch (error) {
      console.error(
        "Login Error:",
        error
      );

      const backendMessage =
        error.response?.data?.message;

      if (backendMessage) {
        setError(backendMessage);
      } else if (
        error.response?.data?.errors?.length
      ) {
        setError(
          error.response.data.errors[0].msg
        );
      } else {
        setError(
          "Unable to connect to server. Please try again."
        );
      }

    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      className="auth-form"
      onSubmit={handleSubmit}
    >
      {/* SUCCESS MESSAGE */}

      {successMessage && (
        <div className="auth-success">
          {successMessage}
        </div>
      )}

      {/* ERROR MESSAGE */}

      {error && (
        <div className="auth-error">
          {error}
        </div>
      )}

      {/* EMAIL */}

      <div className="form-group">
        <label>
          Email Address
        </label>

        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Enter your email"
          disabled={loading}
          autoComplete="email"
        />
      </div>

      {/* PASSWORD */}

      <div className="form-group">
        <div className="password-label-row">
          <label>
            Password
          </label>

          <Link to="/forgot-password">
            Forgot Password?
          </Link>
        </div>

        <div className="password-input">
          <input
            type={
              showPassword
                ? "text"
                : "password"
            }
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Enter your password"
            disabled={loading}
            autoComplete="current-password"
          />

          <button
            type="button"
            onClick={() =>
              setShowPassword(!showPassword)
            }
            disabled={loading}
          >
            {showPassword ? (
              <EyeOff size={18} />
            ) : (
              <Eye size={18} />
            )}
          </button>
        </div>
      </div>

      {/* REMEMBER ME */}

      <label className="remember-check">
        <input
          type="checkbox"
          disabled={loading}
        />

        <span>
          Remember me
        </span>
      </label>

      {/* LOGIN BUTTON */}

      <button
        type="submit"
        className="primary-btn auth-submit"
        disabled={loading}
      >
        <LogIn size={18} />

        {loading
          ? "Logging in..."
          : "Login"}
      </button>

      {/* REGISTER */}

      <div className="auth-switch">
        Don't have an account?

        <Link to="/register">
          Create Account
        </Link>
      </div>
    </form>
  );
}

export default LoginForm;
