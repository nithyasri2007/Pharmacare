import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { adminService } from '../../services';
import styles from './Dashboard.module.css';

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalMedicines: 0,
    totalOrders: 0,
    totalCustomers: 0,
    lowStock: 0
  });

  useEffect(() => {
    // Mock stats
    setStats({
      totalMedicines: 3,
      totalOrders: 2,
      totalCustomers: 1,
      lowStock: 1
    });
  }, []);

  return (
    <div className={styles.container}>
      <h1>Admin Dashboard</h1>
      
      <div className={styles.statsGrid}>
        <div className={styles.statCard}>
          <h3>Total Medicines</h3>
          <p className={styles.statNumber}>{stats.totalMedicines}</p>
        </div>
        <div className={styles.statCard}>
          <h3>Total Orders</h3>
          <p className={styles.statNumber}>{stats.totalOrders}</p>
        </div>
        <div className={styles.statCard}>
          <h3>Total Customers</h3>
          <p className={styles.statNumber}>{stats.totalCustomers}</p>
        </div>
        <div className={styles.statCard}>
          <h3>Low Stock Items</h3>
          <p className={styles.statNumber}>{stats.lowStock}</p>
        </div>
      </div>

      <div className={styles.quickActions}>
        <h2>Quick Actions</h2>
        <div className={styles.actionGrid}>
          <Link to="/admin/medicines" className={styles.actionCard}>
            <h3>Manage Medicines</h3>
            <p>Add, edit, or remove medicines</p>
          </Link>
          <Link to="/admin/orders" className={styles.actionCard}>
            <h3>Manage Orders</h3>
            <p>View and update order status</p>
          </Link>
          <Link to="/admin/customers" className={styles.actionCard}>
            <h3>Manage Customers</h3>
            <p>View customer information</p>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;