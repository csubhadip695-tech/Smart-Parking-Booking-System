import { useState } from "react";
import {
  Settings as SettingsIcon,
  Bell,
  Shield,
  Globe,
  Moon,
  Mail,
  Smartphone,
  Lock,
  Save,
} from "lucide-react";

function Settings() {
  const [settings, setSettings] = useState({
    emailNotifications: true,
    bookingNotifications: true,
    promotionalEmails: false,
    smsNotifications: true,
    darkMode: false,
    language: "English",
  });

  const handleToggle = (name) => {
    setSettings((prev) => ({
      ...prev,
      [name]: !prev[name],
    }));
  };

  const handleLanguage = (e) => {
    setSettings((prev) => ({
      ...prev,
      language: e.target.value,
    }));
  };

  const handleSave = () => {
    alert("Settings saved successfully!");
  };

  return (
    <div className="dashboard-page settings-page">

      {/* Header */}

      <div className="page-header settings-header">
        <div>
          <p className="eyebrow">ACCOUNT</p>

          <h1>Settings</h1>

          <p>
            Manage your preferences, notifications and
            account settings.
          </p>
        </div>

        <button
          type="button"
          className="primary-btn"
          onClick={handleSave}
        >
          <Save size={17} />
          Save Changes
        </button>
      </div>

      <div className="settings-layout">

        {/* Main Settings */}

        <div className="settings-main">

          {/* Notifications */}

          <section className="settings-card">

            <div className="settings-card-header">
              <div className="settings-icon">
                <Bell size={20} />
              </div>

              <div>
                <h2>Notifications</h2>

                <p>
                  Choose how you want to receive
                  notifications.
                </p>
              </div>
            </div>

            <div className="settings-divider"></div>

            <SettingRow
              icon={<Mail size={18} />}
              title="Email Notifications"
              description="Receive important account and booking updates."
              enabled={settings.emailNotifications}
              onClick={() =>
                handleToggle("emailNotifications")
              }
            />

            <SettingRow
              icon={<Bell size={18} />}
              title="Booking Notifications"
              description="Get notified about booking confirmations and changes."
              enabled={settings.bookingNotifications}
              onClick={() =>
                handleToggle("bookingNotifications")
              }
            />

            <SettingRow
              icon={<Mail size={18} />}
              title="Promotional Emails"
              description="Receive offers, discounts and promotional updates."
              enabled={settings.promotionalEmails}
              onClick={() =>
                handleToggle("promotionalEmails")
              }
            />

            <SettingRow
              icon={<Smartphone size={18} />}
              title="SMS Notifications"
              description="Receive important booking updates via SMS."
              enabled={settings.smsNotifications}
              onClick={() =>
                handleToggle("smsNotifications")
              }
            />

          </section>

          {/* Preferences */}

          <section className="settings-card">

            <div className="settings-card-header">
              <div className="settings-icon">
                <Globe size={20} />
              </div>

              <div>
                <h2>Preferences</h2>

                <p>
                  Customize your SmartPark experience.
                </p>
              </div>
            </div>

            <div className="settings-divider"></div>

            <div className="preference-row">

              <div className="preference-left">
                <div className="preference-icon">
                  <Globe size={18} />
                </div>

                <div>
                  <h3>Language</h3>
                  <p>Select your preferred language.</p>
                </div>
              </div>

              <select
                value={settings.language}
                onChange={handleLanguage}
                className="settings-select"
              >
                <option value="English">English</option>
                <option value="Bengali">Bengali</option>
                <option value="Hindi">Hindi</option>
              </select>

            </div>

            <div className="preference-row">

              <div className="preference-left">
                <div className="preference-icon">
                  <Moon size={18} />
                </div>

                <div>
                  <h3>Dark Mode</h3>
                  <p>Use dark theme across the application.</p>
                </div>
              </div>

              <Toggle
                enabled={settings.darkMode}
                onClick={() =>
                  handleToggle("darkMode")
                }
              />

            </div>

          </section>

        </div>

        {/* Right Side */}

        <aside className="settings-sidebar">

          {/* Security */}

          <div className="settings-security-card">

            <div className="security-top">
              <div className="security-large-icon">
                <Shield size={23} />
              </div>

              <span>SECURE</span>
            </div>

            <h2>Account Security</h2>

            <p>
              Your account is protected. Keep your
              password strong and never share it with
              anyone.
            </p>

            <button
              type="button"
              className="change-password-btn"
            >
              <Lock size={16} />
              Change Password
            </button>

          </div>

          {/* Account */}

          <div className="settings-account-card">

            <div className="account-card-header">
              <SettingsIcon size={18} />

              <h3>Account</h3>
            </div>

            <div className="account-item">
              <span>Account Status</span>
              <strong className="active-account">
                Active
              </strong>
            </div>

            <div className="account-item">
              <span>Member Since</span>
              <strong>September 2026</strong>
            </div>

          </div>

        </aside>

      </div>

    </div>
  );
}


/* Setting Row */

function SettingRow({
  icon,
  title,
  description,
  enabled,
  onClick,
}) {
  return (
    <div className="setting-row">

      <div className="setting-left">

        <div className="setting-row-icon">
          {icon}
        </div>

        <div>
          <h3>{title}</h3>
          <p>{description}</p>
        </div>

      </div>

      <Toggle
        enabled={enabled}
        onClick={onClick}
      />

    </div>
  );
}


/* Toggle */

function Toggle({ enabled, onClick }) {
  return (
    <button
      type="button"
      className={`settings-toggle ${
        enabled ? "enabled" : ""
      }`}
      onClick={onClick}
      aria-label="Toggle setting"
    >
      <span></span>
    </button>
  );
}

export default Settings;