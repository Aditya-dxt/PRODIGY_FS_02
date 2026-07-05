import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Login = () => {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const DEMO_EMAIL = "admin@prodigy.dev";
  const DEMO_PASSWORD = "Prodigy@123";

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const fillDemoCredentials = () => {
    setForm({ email: DEMO_EMAIL, password: DEMO_PASSWORD });
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      await login(form.email, form.password);
      navigate("/employees");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-brand">
          <span className="brand-mark">EMS</span>
        </div>
        <h1>Admin Sign In</h1>
        <p className="login-subtitle">Employee Management System</p>

        <div className="demo-box">
          <p className="demo-title">Demo Admin Access</p>
          <p className="demo-line">
            <strong>Email:</strong> {DEMO_EMAIL}
          </p>
          <p className="demo-line">
            <strong>Password:</strong> {DEMO_PASSWORD}
          </p>
          <button type="button" className="demo-fill-btn" onClick={fillDemoCredentials}>
            Autofill Demo Credentials
          </button>
        </div>

        {error && <p className="form-error">{error}</p>}

        <form onSubmit={handleSubmit}>
          <div className="form-field">
            <label>Email</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-field">
            <label>Password</label>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className="btn-primary btn-full" disabled={submitting}>
            {submitting ? "Signing in..." : "Sign In"}
          </button>
        </form>

        <p className="login-note">
          This is a demo instance for evaluation purposes — use the credentials above to explore
          the full employee management dashboard.
        </p>
      </div>
    </div>
  );
};

export default Login;