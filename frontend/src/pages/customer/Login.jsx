import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import Button from "../../components/common/Button";
import { styles } from "./Login.styles.js";

const Login = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const { login, isAdmin } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const result = await login(formData);

      if (result.success) {
        // Wait for user state to update, then check role
        setTimeout(() => {
          const currentUser = JSON.parse(localStorage.getItem('user') || '{}');
          console.log('Current user after login:', currentUser);
          console.log('User role:', currentUser.role);
          if (currentUser.role === 'admin') {
            console.log('Redirecting to admin dashboard');
            navigate("/admin/dashboard");
          } else {
            console.log('Redirecting to home');
            navigate("/");
          }
        }, 200);
      } else {
        setError(result.message || "Login failed");
      }
    } catch (err) {
      console.error('Login error:', err);
      if (err.message && err.message.includes('Network error')) {
        setError('Cannot connect to server. Please start the backend server.');
      } else {
        setError(err.message || "An error occurred during login");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.card.h1}>Welcome Back</h1>
        <p style={styles.subtitle}>Login to your account</p>

        {error && <div style={styles.error}>{error}</div>}

        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.formGroup}>
            <label htmlFor="email" style={styles.formGroup.label}>Email</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder="Enter your email"
              style={styles.formGroup.input}
            />
          </div>

          <div style={styles.formGroup}>
            <label htmlFor="password" style={styles.formGroup.label}>Password</label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
              placeholder="Enter your password"
              style={styles.formGroup.input}
            />
          </div>

          <button type="submit" disabled={loading} style={{
            width: '100%',
            padding: '0.75rem',
            background: '#10b981',
            color: 'white',
            border: 'none',
            borderRadius: '0.5rem',
            fontWeight: 600,
            cursor: 'pointer',
            opacity: loading ? 0.6 : 1
          }}>
            {loading ? "Logging in..." : "Login"}
          </button>

          <p style={styles.switchAuth}>
            Don't have an account? <Link to="/register" style={styles.switchAuth.a}>Register here</Link>
          </p>

          <p style={styles.adminLink}>
            <Link to="/admin/login" style={styles.adminLink.a}>Admin Login</Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;
