import { useState } from 'react';
import { useCart } from '../../context/cartContextDef';
import { useNavigate } from 'react-router-dom';
import Button from '../../components/common/Button';
import styles from './Checkout.module.css';

const Checkout = () => {
  const { cart, getCartTotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [orderData, setOrderData] = useState({
    address: '',
    phone: '',
    paymentMethod: 'cod'
  });

  const handleInputChange = (e) => {
    setOrderData({
      ...orderData,
      [e.target.name]: e.target.value
    });
  };

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Create order data
      const orderData = {
        items: cart.items,
        totalAmount: total,
        deliveryAddress: orderData.address,
        phone: orderData.phone,
        paymentMethod: orderData.paymentMethod
      };

      // Simulate order placement
      setTimeout(async () => {
        await clearCart();
        alert('Order placed successfully!');
        navigate('/orders');
        setLoading(false);
      }, 2000);
    } catch (error) {
      alert('Failed to place order');
      setLoading(false);
    }
  };

  if (!cart || cart.items.length === 0) {
    return (
      <div className={styles.container}>
        <div className={styles.emptyCart}>
          <h2>No items to checkout</h2>
          <Button onClick={() => navigate('/medicines')}>
            Browse Medicines
          </Button>
        </div>
      </div>
    );
  }

  const deliveryFee = 50;
  const total = getCartTotal() + deliveryFee;

  return (
    <div className={styles.container}>
      <h1>Checkout</h1>
      
      <div className={styles.checkoutContent}>
        <div className={styles.orderSummary}>
          <h3>Order Summary</h3>
          {cart.items.map((item) => (
            <div key={item._id} className={styles.orderItem}>
              <span>{item.medicine.name} x {item.quantity}</span>
              <span>₹{(item.medicine.price * item.quantity).toFixed(2)}</span>
            </div>
          ))}
          <div className={styles.orderTotal}>
            <div className={styles.totalRow}>
              <span>Subtotal:</span>
              <span>₹{getCartTotal().toFixed(2)}</span>
            </div>
            <div className={styles.totalRow}>
              <span>Delivery:</span>
              <span>₹{deliveryFee.toFixed(2)}</span>
            </div>
            <div className={styles.totalRow + ' ' + styles.finalTotal}>
              <span>Total:</span>
              <span>₹{total.toFixed(2)}</span>
            </div>
          </div>
        </div>

        <form onSubmit={handlePlaceOrder} className={styles.checkoutForm}>
          <h3>Delivery Information</h3>
          
          <div className={styles.formGroup}>
            <label htmlFor="address">Delivery Address</label>
            <textarea
              id="address"
              name="address"
              value={orderData.address}
              onChange={handleInputChange}
              required
              rows="3"
              placeholder="Enter your complete address"
            />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="phone">Phone Number</label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={orderData.phone}
              onChange={handleInputChange}
              required
              placeholder="Enter your phone number"
            />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="paymentMethod">Payment Method</label>
            <select
              id="paymentMethod"
              name="paymentMethod"
              value={orderData.paymentMethod}
              onChange={handleInputChange}
            >
              <option value="cod">Cash on Delivery</option>
              <option value="online">Online Payment</option>
            </select>
          </div>

          <Button 
            type="submit" 
            variant="primary" 
            fullWidth 
            disabled={loading}
            className={styles.placeOrderBtn}
          >
            {loading ? 'Placing Order...' : `Place Order - ₹${total.toFixed(2)}`}
          </Button>
        </form>
      </div>
    </div>
  );
};

export default Checkout;