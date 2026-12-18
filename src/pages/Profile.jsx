import {
  User,
  Mail,
  Phone,
  MapPin,
  Edit3,
  Save,
  X,
  ShieldCheck,
  CalendarCheck,
} from "lucide-react";

import { useState } from "react";

function Profile() {
  const getSavedUser = () => {
    const currentUser = localStorage.getItem(
      "smartparkCurrentUser"
    );

    if (currentUser) {
      try {
        const parsedUser =
          JSON.parse(currentUser);

        return {
          name: parsedUser.name || "",
          email: parsedUser.email || "",
          phone: parsedUser.phone || "",
        };
      } catch {
        // Ignore invalid localStorage data
      }
    }

    const registeredUser =
      localStorage.getItem(
        "smartparkRegisteredUser"
      );

    if (registeredUser) {
      try {
        const parsedUser =
          JSON.parse(registeredUser);

        return {
          name: parsedUser.name || "",
          email: parsedUser.email || "",
          phone: parsedUser.phone || "",
        };
      } catch {
        // Ignore invalid localStorage data
      }
    }

    return {
      name: "",
      email: "",
      phone: "",
    };
  };

  const [user, setUser] =
    useState(getSavedUser);

  const [formData, setFormData] =
    useState(getSavedUser);

  const [editMode, setEditMode] =
    useState(false);

  const [message, setMessage] =
    useState("");

  const [error, setError] =
    useState("");

  const handleEdit = () => {
    setFormData(user);
    setEditMode(true);
    setMessage("");
    setError("");
  };

  const handleCancel = () => {
    setFormData(user);
    setEditMode(false);
    setMessage("");
    setError("");
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setMessage("");
    setError("");
  };

  const handleSave = () => {
    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.phone.trim()
    ) {
      setError(
        "Please fill in all required fields."
      );
      setMessage("");
      return;
    }

    const updatedUser = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
    };

    // Update currently logged-in user
    localStorage.setItem(
      "smartparkCurrentUser",
      JSON.stringify(updatedUser)
    );

    // Update registered user
    const registeredUser =
      localStorage.getItem(
        "smartparkRegisteredUser"
      );

    if (registeredUser) {
      try {
        const oldUser =
          JSON.parse(registeredUser);

        localStorage.setItem(
          "smartparkRegisteredUser",
          JSON.stringify({
            ...oldUser,
            name: updatedUser.name,
            email: updatedUser.email,
            phone: updatedUser.phone,
          })
        );
      } catch {
        // Ignore invalid registered user data
      }
    }

    setUser(updatedUser);
    setFormData(updatedUser);
    setEditMode(false);
    setError("");
    setMessage(
      "Profile updated successfully."
    );

    // Navbar update instantly
    window.dispatchEvent(
      new Event("profileUpdated")
    );
  };

  const getInitials = (name) => {
    if (!name || !name.trim()) {
      return "U";
    }

    return name
      .trim()
      .split(/\s+/)
      .map((word) => word[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();
  };

  return (
    <div className="dashboard-page profile-page">

      {/* =========================
          PAGE HEADER
      ========================= */}

      <div className="page-header">
        <div>
          <p className="eyebrow">
            ACCOUNT
          </p>

          <h1>My Profile</h1>

          <p>
            Manage your personal information
            and account details.
          </p>
        </div>

        {!editMode ? (
          <button
            type="button"
            className="primary-btn"
            onClick={handleEdit}
          >
            <Edit3 size={17} />
            Edit Profile
          </button>
        ) : (
          <div className="profile-action-group">
            <button
              type="button"
              className="secondary-btn"
              onClick={handleCancel}
            >
              <X size={17} />
              Cancel
            </button>

            <button
              type="button"
              className="primary-btn"
              onClick={handleSave}
            >
              <Save size={17} />
              Save Changes
            </button>
          </div>
        )}
      </div>

      {/* =========================
          MESSAGES
      ========================= */}

      {message && (
        <div className="profile-message">
          {message}
        </div>
      )}

      {error && (
        <div className="auth-error">
          {error}
        </div>
      )}

      {/* =========================
          PROFILE LAYOUT
      ========================= */}

      <div className="profile-layout">

        {/* =========================
            PROFILE CARD
        ========================= */}

        <section className="profile-main-card">

          <div className="profile-cover"></div>

          <div className="profile-main-content">

            <div className="profile-avatar-large">
              {getInitials(user.name)}
            </div>

            <div className="profile-name-section">
              <h2>
                {user.name || "Your Name"}
              </h2>

              <p>
                SmartPark User
              </p>
            </div>

            <div className="profile-details">

              <div className="profile-detail-item">
                <Mail size={17} />

                <div>
                  <span>
                    Email Address
                  </span>

                  <strong>
                    {user.email ||
                      "Not available"}
                  </strong>
                </div>
              </div>

              <div className="profile-detail-item">
                <Phone size={17} />

                <div>
                  <span>
                    Phone Number
                  </span>

                  <strong>
                    {user.phone ||
                      "Not available"}
                  </strong>
                </div>
              </div>

              <div className="profile-detail-item">
                <MapPin size={17} />

                <div>
                  <span>
                    Location
                  </span>

                  <strong>
                    Not added yet
                  </strong>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* =========================
            PERSONAL INFORMATION
        ========================= */}

        <section className="profile-info-card">

          <div className="profile-card-heading">

            <div className="profile-card-icon">
              <User size={20} />
            </div>

            <div>
              <h2>
                Personal Information
              </h2>

              <p>
                Your registered account
                information.
              </p>
            </div>

          </div>

          <div className="profile-form">

            {/* Name */}

            <div className="profile-form-group">
              <label>
                Full Name
              </label>

              {editMode ? (
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                />
              ) : (
                <div className="profile-value">
                  {user.name ||
                    "Not available"}
                </div>
              )}
            </div>

            {/* Email */}

            <div className="profile-form-group">
              <label>
                Email Address
              </label>

              {editMode ? (
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                />
              ) : (
                <div className="profile-value">
                  {user.email ||
                    "Not available"}
                </div>
              )}
            </div>

            {/* Phone */}

            <div className="profile-form-group">
              <label>
                Phone Number
              </label>

              {editMode ? (
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Enter your phone"
                />
              ) : (
                <div className="profile-value">
                  {user.phone ||
                    "Not available"}
                </div>
              )}
            </div>

          </div>
        </section>

        {/* =========================
            ACCOUNT OVERVIEW
        ========================= */}

        <section className="profile-security-card">

          <div className="profile-card-heading">

            <div className="profile-card-icon">
              <ShieldCheck size={20} />
            </div>

            <div>
              <h2>
                Account Overview
              </h2>

              <p>
                Your SmartPark account status.
              </p>
            </div>

          </div>

          <div className="profile-stat-list">

            <div className="profile-stat">

              <div>
                <CalendarCheck size={18} />
              </div>

              <span>
                Total Bookings
              </span>

              <strong>
                0
              </strong>

            </div>

            <div className="profile-stat">

              <div>
                <ShieldCheck size={18} />
              </div>

              <span>
                Account Status
              </span>

              <strong className="status-active">
                Active
              </strong>

            </div>

          </div>
        </section>

      </div>
    </div>
  );
}

export default Profile;