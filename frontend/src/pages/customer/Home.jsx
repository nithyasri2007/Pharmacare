import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../../context/cartContextDef";
import { useAuth } from "../../hooks/useAuth";
import Button from "../../components/common/Button";
import styles from "./Home.module.css";

const Home = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [adding, setAdding] = useState({});
  const { addToCart } = useCart();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  // Sample medicine data
  const sampleMedicines = [
    {
      id: 1,
      name: "Paracetamol 500mg",
      brand: "Crocin",
      price: 25.50,
      category: "Pain Relief",
      stock: 100
    },
    {
      id: 2,
      name: "Amoxicillin 250mg",
      brand: "Amoxil",
      price: 85.00,
      category: "Antibiotic",
      stock: 50
    },
    {
      id: 3,
      name: "Cetirizine 10mg",
      brand: "Zyrtec",
      price: 45.75,
      category: "Allergy",
      stock: 75
    },
    {
      id: 4,
      name: "Omeprazole 20mg",
      brand: "Prilosec",
      price: 120.00,
      category: "Gastric",
      stock: 30
    },
    {
      id: 5,
      name: "Ibuprofen 400mg",
      brand: "Advil",
      price: 35.25,
      category: "Pain Relief",
      stock: 80
    },
    {
      id: 6,
      name: "Metformin 500mg",
      brand: "Glucophage",
      price: 65.50,
      category: "Diabetes",
      stock: 60
    }
  ];

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
  };

  const handleAddToCart = async (medicineId) => {
    if (!isAuthenticated()) {
      navigate('/login');
      return;
    }

    setAdding(prev => ({ ...prev, [medicineId]: true }));
    
    const result = await addToCart(medicineId, 1);
    
    if (result.success) {
      navigate('/cart');
    } else {
      alert(result.message || 'Failed to add to cart');
      setAdding(prev => ({ ...prev, [medicineId]: false }));
    }
  };

  const filteredMedicines = searchTerm 
    ? sampleMedicines.filter(medicine => 
        medicine.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        medicine.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
        medicine.category.toLowerCase().includes(searchTerm.toLowerCase())
      )
    : sampleMedicines;

  return (
    <div className={styles.container}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <h1>Welcome to PharmaCare</h1>
          <p>Your trusted online pharmacy for quality medicines</p>
          
          {/* Search Bar */}
          <div className={styles.searchContainer}>
            <div className={styles.searchBox}>
              <span className={styles.searchIcon}>🔍</span>
              <input
                type="text"
                placeholder="Search medicines, brands, or categories..."
                value={searchTerm}
                onChange={handleSearch}
                className={styles.searchInput}
              />
            </div>
          </div>
          
          <div className={styles.heroButtons}>
            <Link to="/medicines" className={styles.button}>
              Browse All Medicines
            </Link>
            <Link to="/register" className={styles.buttonOutline}>
              Get Started
            </Link>
          </div>
        </div>
      </section>

      {/* Medicine Cards Section */}
      <section className={styles.medicines}>
        <h2>{searchTerm ? `Search Results (${filteredMedicines.length})` : 'Featured Medicines'}</h2>
        <div className={styles.medicineGrid}>
          {filteredMedicines.map(medicine => (
            <div key={medicine.id} className={styles.medicineCard}>
              <div className={styles.medicineImage}>
                <div className={styles.placeholder}>💊</div>
              </div>
              <div className={styles.medicineInfo}>
                <h3>{medicine.name}</h3>
                <p className={styles.brand}>{medicine.brand}</p>
                <p className={styles.category}>{medicine.category}</p>
                <div className={styles.priceStock}>
                  <span className={styles.price}>₹{medicine.price}</span>
                  <span className={styles.stock}>Stock: {medicine.stock}</span>
                </div>
                <Button 
                  onClick={() => handleAddToCart(medicine.id)}
                  disabled={adding[medicine.id] || !isAuthenticated()}
                  className={styles.addButton}
                >
                  {adding[medicine.id] ? 'Adding...' : '+ Add to Cart'}
                </Button>
                {!isAuthenticated() && (
                  <p className={styles.loginPrompt}>
                    <Link to="/login">Login</Link> to add to cart
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
        {filteredMedicines.length === 0 && searchTerm && (
          <div className={styles.noResults}>
            <p>No medicines found for "{searchTerm}"</p>
          </div>
        )}
      </section>

      {/* Features Section */}
      <section className={styles.features}>
        <h2>Why Choose Us?</h2>
        <div className={styles.featureGrid}>
          <div className={styles.featureCard}>
            <div className={styles.featureIcon}>💊</div>
            <h3>Quality Medicines</h3>
            <p>100% authentic medicines from trusted manufacturers</p>
          </div>

          <div className={styles.featureCard}>
            <div className={styles.featureIcon}>🛒</div>
            <h3>Easy Ordering</h3>
            <p>Simple and secure online ordering process</p>
          </div>

          <div className={styles.featureCard}>
            <div className={styles.featureIcon}>📋</div>
            <h3>Order Tracking</h3>
            <p>Track your orders in real-time from placement to delivery</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className={styles.cta}>
        <h2>Ready to Get Started?</h2>
        <p>Browse our wide selection of medicines and healthcare products</p>
        <Link to="/medicines" className={styles.ctaButton}>
          Shop Now
        </Link>
      </section>
    </div>
  );
};

export default Home;
