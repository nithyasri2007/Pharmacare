import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../../context/cartContextDef';
import { medicineService } from '../../services';
import Button from '../../components/common/Button';
import Loading from '../../components/common/Loading';
import styles from './Medicines.module.css';

const Medicines = () => {
  const [medicines, setMedicines] = useState([]);
  const [loading, setLoading] = useState(true);
  const [adding, setAdding] = useState({});
  const { addToCart } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    fetchMedicines();
  }, []);

  const fetchMedicines = async () => {
    try {
      const data = await medicineService.searchMedicines();
      if (data.success) {
        setMedicines(data.data);
      }
    } catch (error) {
      console.error('Error fetching medicines:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = async (medicineId) => {
    setAdding(prev => ({ ...prev, [medicineId]: true }));
    
    const result = await addToCart(medicineId, 1);
    
    if (result.success) {
      navigate('/cart');
    } else {
      alert(result.message || 'Failed to add to cart');
      setAdding(prev => ({ ...prev, [medicineId]: false }));
    }
  };

  if (loading) return <Loading />;

  return (
    <div className={styles.container}>
      <h1>Available Medicines</h1>
      
      <div className={styles.medicineGrid}>
        {medicines.map((medicine) => (
          <div key={medicine.id} className={styles.medicineCard}>
            <div className={styles.medicineInfo}>
              <h3>{medicine.name}</h3>
              <p className={styles.brand}>{medicine.brand}</p>
              <p className={styles.price}>₹{medicine.price}</p>
              <p className={styles.stock}>Stock: {medicine.stock}</p>
            </div>
            
            <Button
              onClick={() => handleAddToCart(medicine.id)}
              disabled={adding[medicine.id] || medicine.stock === 0}
              variant="primary"
              fullWidth
            >
              {adding[medicine.id] ? 'Adding...' : 'Add to Cart'}
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Medicines;