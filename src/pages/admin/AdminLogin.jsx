import { useState } from "react";
import { Eye, EyeOff, ShieldCheck } from "lucide-react";
import { useNavigate } from "react-router-dom";

import { adminLogin } from "../../services/adminService";

function AdminLogin() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] =
    useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");

    if (
      !formData.email.trim() ||
      !formData.password
    ) {
      setError(
        "Please enter admin email and password."
      );
      return;
    }

    try {
      setLoading(true);

      const response = await adminLogin({
        email: formData.email.trim(),
        password: formData.password,
      });

      if (response.success) {
        localStorage.setItem(
          "smartparkAdminToken",
          response.token
        );

        localStorage.setItem(
          "smartparkAdminUser",
          JSON.stringify(response.user)
        );

        navigate("/admin/dashboard", {
          replace: true,
        });
      } else {
        setError(
          response.message ||
            "Admin login failed."
        );
      }
    } catch (error) {
      console.error(
        "Admin Login Error:",
        error
      );

      setError(
        error.response?.data?.message ||
          "Unable to connect to server."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-login-page">
      <div className="admin-login-card">

        <div className="admin-login-icon">
          <ShieldCheck size={32} />
        </div>

        <h1>Admin Login</h1>

        <p>
          Smart Parking Management Panel
        </p>

        {error && (
          <div className="auth-error">
            {error}
          </div>
        )}

        <form
          className="auth-form"
          onSubmit={handleSubmit}
        >
          <div className="form-group">
            <label>
              Admin Email
            </label>

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter admin email"
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <label>
              Password
            </label>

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
                placeholder="Enter admin password"
                disabled={loading}
              />

              <button
                type="button"
                onClick={() =>
                  setShowPassword(
                    !showPassword
                  )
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

          <button
            type="submit"
            className="primary-btn auth-submit"
            disabled={loading}
          >
            <ShieldCheck size={18} />

            {loading
              ? "Signing in..."
              : "Admin Login"}
          </button>
        </form>

      </div>
    </div>
  );
}

export default AdminLogin;