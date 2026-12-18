import RegisterForm from "../components/auth/RegisterForm";

function Register() {
  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-brand">
          <div className="auth-logo">SP</div>
          <h1>SmartPark</h1>
          <p>Smart Parking Booking System</p>
        </div>

        <div className="auth-card">
          <div className="auth-header">
            <p className="eyebrow">GET STARTED</p>
            <h2>Create your account</h2>
            <p>
              Register now and start booking your parking
              slot easily.
            </p>
          </div>

          <RegisterForm />
        </div>

        <p className="auth-footer-text">
          © 2026 SmartPark. All rights reserved.
        </p>
      </div>
    </div>
  );
}

export default Register;