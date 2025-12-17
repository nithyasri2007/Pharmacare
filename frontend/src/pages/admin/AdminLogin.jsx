import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import Button from "../../components/common/Button";
import styles from "../customer/Login.module.css";

const AdminLogin = () => {
  const [formData, setFormData] = useState({
    email: "admin@admin.com",
    password: "admin123",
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
        // Check user role directly from login result
        setTimeout(() => {
          const currentUser = JSON.parse(localStorage.getItem('user') || '{}');
          console.log('Current user after login:', currentUser);
          if (currentUser.role === 'admin') {
            navigate("/admin/dashboard");
          } else {
            setError("Access denied. Admin credentials required.");
          }
          setLoading(false);
        }, 100);
      } else {
        setError(result.message || "Login failed");
        setLoading(false);
      }
    } catch (err) {
      console.error('Admin login error:', err);
      setError(err.message || "An error occurred during login");
      setLoading(false);
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h1>Admin Login</h1>
        <p className={styles.subtitle}>Access admin dashboard</p>

        <div style={{ background: '#e3f2fd', padding: '10px', borderRadius: '4px', marginBottom: '20px', fontSize: '14px' }}>
          <strong>Demo Credentials:</strong><br />
          Email: admin@admin.com<br />
          Password: admin123
        </div>

        {error && <div className={styles.error}>{error}</div>}

        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.formGroup}>
            <label htmlFor="email">Admin Email</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder="Enter admin email"
            />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
              placeholder="Enter admin password"
            />
          </div>

          <Button type="submit" variant="primary" fullWidth disabled={loading}>
            {loading ? "Logging in..." : "Login as Admin"}
          </Button>

          <p className={styles.switchAuth}>
            <Link to="/login">← Back to Customer Login</Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default AdminLogin;