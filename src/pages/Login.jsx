import LoginForm from "../components/auth/LoginForm";

function Login() {
  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-brand">
          <div className="auth-logo">SP</div>

          <h1>SmartPark</h1>

          <p>
            Smart Parking Booking System
          </p>
        </div>

        <div className="auth-card">
          <div className="auth-header">
            <p className="eyebrow">WELCOME BACK</p>

            <h2>Login to your account</h2>

            <p>
              Manage your parking bookings from
              one place.
            </p>
          </div>

          <LoginForm />
        </div>

        <p className="auth-footer-text">
          © 2026 SmartPark. All rights reserved.
        </p>
      </div>
    </div>
  );
}

export default Login;