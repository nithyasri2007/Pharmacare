import { useState, useEffect } from 'react';
import { useCart } from '../../context/cartContextDef';
import { useAuth } from '../../hooks/useAuth';
import { useNavigate } from 'react-router-dom';
import Button from '../../components/common/Button';
import Loading from '../../components/common/Loading';
import styles from './Cart.module.css';

const Cart = () => {
  const { cart, loading, updateQuantity, removeItem, clearCart, getCartTotal } = useCart();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [updating, setUpdating] = useState({});

  useEffect(() => {
    if (!isAuthenticated()) {
      navigate('/login');
    }
  }, [isAuthenticated, navigate]);

  const handleQuantityChange = async (itemId, newQuantity) => {
    if (newQuantity < 1) return;
    
    setUpdating(prev => ({ ...prev, [itemId]: true }));
    await updateQuantity(itemId, newQuantity);
    setUpdating(prev => ({ ...prev, [itemId]: false }));
  };

  const handleRemoveItem = async (itemId) => {
    setUpdating(prev => ({ ...prev, [itemId]: true }));
    await removeItem(itemId);
    setUpdating(prev => ({ ...prev, [itemId]: false }));
  };

  const handleClearCart = async () => {
    if (window.confirm('Are you sure you want to clear your cart?')) {
      await clearCart();
    }
  };

  const handleCheckout = () => {
    navigate('/checkout');
  };

  if (loading) return <Loading />;

  if (!cart || !cart.items || cart.items.length === 0) {
    return (
      <div className={styles.container}>
        <div className={styles.emptyCart}>
          <h2>Your Cart is Empty</h2>
          <p>Add some medicines to your cart to get started!</p>
          <Button onClick={() => navigate('/medicines')}>
            Browse Medicines
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1>Shopping Cart</h1>
        <Button variant="secondary" onClick={handleClearCart}>
          Clear Cart
        </Button>
      </div>

      <div className={styles.cartContent}>
        <div className={styles.cartItems}>
          {cart.items.map((item) => (
            <div key={item._id} className={styles.cartItem}>
              <div className={styles.itemInfo}>
                <h3>{item.medicine.name}</h3>
                <p className={styles.brand}>{item.medicine.brand}</p>
                <p className={styles.price}>₹{item.medicine.price}</p>
              </div>
              
              <div className={styles.quantityControls}>
                <button
                  onClick={() => handleQuantityChange(item._id, item.quantity - 1)}
                  disabled={updating[item._id] || item.quantity <= 1}
                  className={styles.quantityBtn}
                >
                  -
                </button>
                <span className={styles.quantity}>{item.quantity}</span>
                <button
                  onClick={() => handleQuantityChange(item._id, item.quantity + 1)}
                  disabled={updating[item._id]}
                  className={styles.quantityBtn}
                >
                  +
                </button>
              </div>

              <div className={styles.itemTotal}>
                <p>₹{(item.medicine.price * item.quantity).toFixed(2)}</p>
                <button
                  onClick={() => handleRemoveItem(item._id)}
                  disabled={updating[item._id]}
                  className={styles.removeBtn}
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className={styles.cartSummary}>
          <h3>Order Summary</h3>
          <div className={styles.summaryRow}>
            <span>Subtotal:</span>
            <span>₹{getCartTotal().toFixed(2)}</span>
          </div>
          <div className={styles.summaryRow}>
            <span>Delivery:</span>
            <span>₹50.00</span>
          </div>
          <div className={styles.summaryRow + ' ' + styles.total}>
            <span>Total:</span>
            <span>₹{(getCartTotal() + 50).toFixed(2)}</span>
          </div>
          <Button 
            variant="primary" 
            fullWidth 
            onClick={handleCheckout}
            className={styles.checkoutBtn}
          >
            Proceed to Checkout
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Cart;