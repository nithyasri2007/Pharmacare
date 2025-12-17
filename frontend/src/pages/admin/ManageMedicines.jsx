import { useState, useEffect } from 'react';
import { adminService } from '../../services';
import Button from '../../components/common/Button';
import Loading from '../../components/common/Loading';
import styles from './ManageMedicines.module.css';

const ManageMedicines = () => {
  const [medicines, setMedicines] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingMedicine, setEditingMedicine] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    brand: '',
    price: '',
    stock: ''
  });

  useEffect(() => {
    fetchMedicines();
  }, []);

  const fetchMedicines = async () => {
    try {
      // Mock data - replace with actual API call
      const mockMedicines = [
        { id: 1, name: 'Paracetamol 500mg', brand: 'Crocin', price: 25.50, stock: 100 },
        { id: 2, name: 'Ibuprofen 400mg', brand: 'Brufen', price: 45.00, stock: 50 },
        { id: 3, name: 'Amoxicillin 250mg', brand: 'Novamox', price: 120.00, stock: 30 }
      ];
      setMedicines(mockMedicines);
    } catch (error) {
      console.error('Error fetching medicines:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const medicineData = {
      ...formData,
      price: parseFloat(formData.price),
      stock: parseInt(formData.stock)
    };

    if (editingMedicine) {
      // Update existing medicine
      setMedicines(medicines.map(med => 
        med.id === editingMedicine.id ? { ...med, ...medicineData } : med
      ));
    } else {
      // Add new medicine
      const newMedicine = {
        id: Date.now(),
        ...medicineData
      };
      setMedicines([...medicines, newMedicine]);
    }

    resetForm();
  };

  const handleEdit = (medicine) => {
    setEditingMedicine(medicine);
    setFormData({
      name: medicine.name,
      brand: medicine.brand,
      price: medicine.price.toString(),
      stock: medicine.stock.toString()
    });
    setShowForm(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this medicine?')) {
      setMedicines(medicines.filter(med => med.id !== id));
    }
  };

  const resetForm = () => {
    setFormData({ name: '', brand: '', price: '', stock: '' });
    setEditingMedicine(null);
    setShowForm(false);
  };

  if (loading) return <Loading />;

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1>Manage Medicines</h1>
        <Button onClick={() => setShowForm(true)}>
          Add New Medicine
        </Button>
      </div>

      {showForm && (
        <div className={styles.formModal}>
          <div className={styles.formContainer}>
            <h2>{editingMedicine ? 'Edit Medicine' : 'Add New Medicine'}</h2>
            <form onSubmit={handleSubmit} className={styles.form}>
              <div className={styles.formGroup}>
                <label>Medicine Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className={styles.formGroup}>
                <label>Brand</label>
                <input
                  type="text"
                  name="brand"
                  value={formData.brand}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className={styles.formGroup}>
                <label>Price (₹)</label>
                <input
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleInputChange}
                  step="0.01"
                  required
                />
              </div>
              <div className={styles.formGroup}>
                <label>Stock Quantity</label>
                <input
                  type="number"
                  name="stock"
                  value={formData.stock}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className={styles.formActions}>
                <Button type="submit" variant="primary">
                  {editingMedicine ? 'Update' : 'Add'} Medicine
                </Button>
                <Button type="button" variant="secondary" onClick={resetForm}>
                  Cancel
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className={styles.medicinesList}>
        {medicines.map((medicine) => (
          <div key={medicine.id} className={styles.medicineCard}>
            <div className={styles.medicineInfo}>
              <h3>{medicine.name}</h3>
              <p className={styles.brand}>{medicine.brand}</p>
              <p className={styles.price}>₹{medicine.price}</p>
              <p className={styles.stock}>Stock: {medicine.stock}</p>
            </div>
            <div className={styles.actions}>
              <Button size="small" onClick={() => handleEdit(medicine)}>
                Edit
              </Button>
              <Button 
                size="small" 
                variant="danger" 
                onClick={() => handleDelete(medicine.id)}
              >
                Delete
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ManageMedicines;