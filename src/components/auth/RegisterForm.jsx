import { useState } from "react";
import { Eye, EyeOff, UserPlus } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

import { registerUser } from "../../services/authService";

function RegisterForm() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] =
    useState(false);

  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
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

    // ===============================
    // FRONTEND VALIDATION
    // ===============================

    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.phone.trim() ||
      !formData.password ||
      !formData.confirmPassword
    ) {
      setError("Please fill in all fields.");
      return;
    }

    if (formData.name.trim().length < 2) {
      setError(
        "Name must be at least 2 characters."
      );
      return;
    }

    if (formData.password.length < 6) {
      setError(
        "Password must be at least 6 characters long."
      );
      return;
    }

    if (
      formData.password !==
      formData.confirmPassword
    ) {
      setError("Passwords do not match.");
      return;
    }

    // ===============================
    // REGISTER WITH BACKEND
    // ===============================

    try {
      setLoading(true);

      const response = await registerUser({
        name: formData.name.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        password: formData.password,
      });

      if (response.success) {
        // Backend registration successful
        // Password localStorage-e save korchi na

        navigate("/login", {
          replace: true,
          state: {
            message:
              "Registration successful. Please login with your account.",
          },
        });
      } else {
        setError(
          response.message ||
            "Registration failed."
        );
      }
    } catch (error) {
      console.error(
        "Registration Error:",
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
      {error && (
        <div className="auth-error">
          {error}
        </div>
      )}

      <div className="form-group">
        <label>Full Name</label>

        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Enter your full name"
          disabled={loading}
        />
      </div>

      <div className="form-group">
        <label>Email Address</label>

        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Enter your email"
          disabled={loading}
        />
      </div>

      <div className="form-group">
        <label>Phone Number</label>

        <input
          type="tel"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          placeholder="Enter your phone number"
          disabled={loading}
        />
      </div>

      <div className="form-group">
        <label>Password</label>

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
            placeholder="Create a password"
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

      <div className="form-group">
        <label>Confirm Password</label>

        <div className="password-input">
          <input
            type={
              showConfirmPassword
                ? "text"
                : "password"
            }
            name="confirmPassword"
            value={
              formData.confirmPassword
            }
            onChange={handleChange}
            placeholder="Confirm your password"
            disabled={loading}
          />

          <button
            type="button"
            onClick={() =>
              setShowConfirmPassword(
                !showConfirmPassword
              )
            }
            disabled={loading}
          >
            {showConfirmPassword ? (
              <EyeOff size={18} />
            ) : (
              <Eye size={18} />
            )}
          </button>
        </div>
      </div>

      <label className="terms-check">
        <input
          type="checkbox"
          required
          disabled={loading}
        />

        <span>
          I agree to the Terms & Conditions and
          Privacy Policy.
        </span>
      </label>

      <button
        type="submit"
        className="primary-btn auth-submit"
        disabled={loading}
      >
        <UserPlus size={18} />

        {loading
          ? "Creating Account..."
          : "Create Account"}
      </button>

      <div className="auth-switch">
        Already have an account?

        <Link to="/login">
          Login
        </Link>
      </div>
    </form>
  );
}

export default RegisterForm;