import { useState, useEffect } from 'react';
import { orderService } from '../../services';
import Loading from '../../components/common/Loading';
import Button from '../../components/common/Button';
import styles from './Orders.module.css';

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      // Mock orders data
      const mockOrders = [
        {
          _id: '1',
          orderNumber: 'ORD-001',
          items: [
            { medicine: { name: 'Paracetamol 500mg', brand: 'Crocin' }, quantity: 2, price: 25.50 },
            { medicine: { name: 'Ibuprofen 400mg', brand: 'Brufen' }, quantity: 1, price: 45.00 }
          ],
          totalAmount: 96.00,
          status: 'delivered',
          orderDate: '2024-01-15',
          deliveryAddress: '123 Main St, City'
        },
        {
          _id: '2',
          orderNumber: 'ORD-002',
          items: [
            { medicine: { name: 'Amoxicillin 250mg', brand: 'Novamox' }, quantity: 1, price: 120.00 }
          ],
          totalAmount: 170.00,
          status: 'processing',
          orderDate: '2024-01-20',
          deliveryAddress: '123 Main St, City'
        },
        {
          _id: '3',
          orderNumber: 'ORD-003',
          items: [
            { medicine: { name: 'Paracetamol 500mg', brand: 'Crocin' }, quantity: 3, price: 25.50 }
          ],
          totalAmount: 126.50,
          status: 'shipped',
          orderDate: '2024-01-22',
          deliveryAddress: '123 Main St, City'
        }
      ];
      
      setOrders(mockOrders);
    } catch (error) {
      console.error('Error fetching orders:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'delivered': return '#4CAF50';
      case 'shipped': return '#2196F3';
      case 'processing': return '#ff9800';
      case 'cancelled': return '#f44336';
      default: return '#666';
    }
  };

  const filteredOrders = orders.filter(order => 
    filter === 'all' || order.status === filter
  );

  if (loading) return <Loading />;

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1>My Orders</h1>
        <div className={styles.filters}>
          <button 
            className={`${styles.filterBtn} ${filter === 'all' ? styles.active : ''}`}
            onClick={() => setFilter('all')}
          >
            All Orders
          </button>
          <button 
            className={`${styles.filterBtn} ${filter === 'processing' ? styles.active : ''}`}
            onClick={() => setFilter('processing')}
          >
            Processing
          </button>
          <button 
            className={`${styles.filterBtn} ${filter === 'shipped' ? styles.active : ''}`}
            onClick={() => setFilter('shipped')}
          >
            Shipped
          </button>
          <button 
            className={`${styles.filterBtn} ${filter === 'delivered' ? styles.active : ''}`}
            onClick={() => setFilter('delivered')}
          >
            Delivered
          </button>
        </div>
      </div>

      {filteredOrders.length === 0 ? (
        <div className={styles.emptyOrders}>
          <h3>No orders found</h3>
          <p>You haven't placed any orders yet.</p>
          <Button onClick={() => window.location.href = '/medicines'}>
            Start Shopping
          </Button>
        </div>
      ) : (
        <div className={styles.ordersList}>
          {filteredOrders.map((order) => (
            <div key={order._id} className={styles.orderCard}>
              <div className={styles.orderHeader}>
                <div>
                  <h3>Order #{order.orderNumber}</h3>
                  <p className={styles.orderDate}>Placed on {new Date(order.orderDate).toLocaleDateString()}</p>
                </div>
                <div className={styles.orderStatus}>
                  <span 
                    className={styles.statusBadge}
                    style={{ backgroundColor: getStatusColor(order.status) }}
                  >
                    {order.status.toUpperCase()}
                  </span>
                </div>
              </div>

              <div className={styles.orderItems}>
                {order.items.map((item, index) => (
                  <div key={index} className={styles.orderItem}>
                    <div className={styles.itemInfo}>
                      <span className={styles.itemName}>{item.medicine.name}</span>
                      <span className={styles.itemBrand}>{item.medicine.brand}</span>
                    </div>
                    <div className={styles.itemDetails}>
                      <span>Qty: {item.quantity}</span>
                      <span>₹{(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className={styles.orderFooter}>
                <div className={styles.deliveryAddress}>
                  <strong>Delivery Address:</strong> {order.deliveryAddress}
                </div>
                <div className={styles.orderTotal}>
                  <strong>Total: ₹{order.totalAmount.toFixed(2)}</strong>
                </div>
              </div>

              <div className={styles.orderActions}>
                <Button variant="secondary" size="small">
                  View Details
                </Button>
                {order.status === 'processing' && (
                  <Button variant="danger" size="small">
                    Cancel Order
                  </Button>
                )}
                {order.status === 'delivered' && (
                  <Button variant="primary" size="small">
                    Reorder
                  </Button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Orders;