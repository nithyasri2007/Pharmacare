import { Link, useNavigate } from "react-router-dom";
import { FaShoppingCart, FaUser, FaSignOutAlt, FaPills } from "react-icons/fa";
import { useAuth } from "../../hooks/useAuth";
import { useCart } from "../../context/cartContextDef";
import styles from "./Header.module.css";

const Header = () => {
  const { user, logout, isAuthenticated, isAdmin } = useAuth();
  const { getCartCount } = useCart();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <Link to="/" className={styles.logo}>
          <FaPills className={styles.logoIcon} />
          <span>PharmaCare</span>
        </Link>

        <nav className={styles.nav}>
          <Link to="/medicines" className={styles.navLink}>
            Medicines
          </Link>

          {isAuthenticated() && !isAdmin() && (
            <>
              <Link to="/orders" className={styles.navLink}>
                My Orders
              </Link>
              <Link to="/cart" className={styles.cartLink}>
                <FaShoppingCart />
                <span className={styles.cartCount}>{getCartCount()}</span>
              </Link>
            </>
          )}

          {isAdmin() && (
            <Link to="/admin/dashboard" className={styles.navLink}>
              Dashboard
            </Link>
          )}

          {isAuthenticated() ? (
            <div className={styles.userMenu}>
              <Link
                to={isAdmin() ? "/admin/profile" : "/profile"}
                className={styles.navLink}
              >
                <FaUser />
                <span>{user?.name}</span>
              </Link>
              <button onClick={handleLogout} className={styles.logoutBtn}>
                <FaSignOutAlt />
                Logout
              </button>
            </div>
          ) : (
            <div className={styles.authLinks}>
              <Link to="/login" className={styles.navLink}>
                Login
              </Link>
              <Link to="/register" className={styles.btn}>
                Register
              </Link>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Header;
