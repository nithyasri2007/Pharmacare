const express = require('express');
const cors = require('cors');

const app = express();

// Middleware
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true,
}));
app.use(express.json());

// In-memory storage for testing
const users = [
  { id: 1, email: 'admin@admin.com', password: 'admin123', name: 'Admin User', role: 'admin', phone: '1234567890', address: 'Admin Office' },
  { id: 2, email: 'user@user.com', password: 'user123', name: 'Customer User', role: 'customer', phone: '0987654321', address: '123 Main St' }
];

const medicines = [
  { id: 1, name: 'Paracetamol 500mg', brand: 'Crocin', price: 25.50, stock: 100 },
  { id: 2, name: 'Ibuprofen 400mg', brand: 'Brufen', price: 45.00, stock: 50 },
  { id: 3, name: 'Amoxicillin 250mg', brand: 'Novamox', price: 120.00, stock: 30 }
];

const carts = {}; // userId: { items: [], totalAmount: 0 }

// Routes
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'Pharmacy Management System API - Simple Mode',
    version: '1.0.0',
  });
});

// Login endpoint
app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  console.log('Login attempt:', { email, password });
  
  const user = users.find(u => u.email === email && u.password === password);
  console.log('Found user:', user);
  
  if (user) {
    const loginData = {
      _id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      phone: user.phone,
      address: user.address,
      token: 'fake-jwt-token-' + user.id
    };
    console.log('Sending login data:', loginData);
    
    res.json({
      success: true,
      message: 'Login successful',
      data: loginData
    });
  } else {
    res.status(401).json({
      success: false,
      message: 'Invalid email or password'
    });
  }
});

// Register endpoint
app.post('/api/auth/register', (req, res) => {
  const { name, email, password, phone, address } = req.body;
  
  // Check if user exists
  const existingUser = users.find(u => u.email === email);
  if (existingUser) {
    return res.status(400).json({
      success: false,
      message: 'User already exists with this email'
    });
  }
  
  // Create new user
  const newUser = {
    id: users.length + 1,
    name,
    email,
    password,
    phone,
    address,
    role: 'customer'
  };
  
  users.push(newUser);
  
  users.push(newUser);
  
  res.status(201).json({
    success: true,
    message: 'User registered successfully',
    data: {
      _id: newUser.id,
      name: newUser.name,
      email: newUser.email,
      phone: newUser.phone,
      address: newUser.address,
      role: newUser.role,
      token: 'fake-jwt-token-' + newUser.id
    }
  });
});

// Cart endpoints
app.get('/api/cart', (req, res) => {
  const userId = 1; // Mock user ID
  const cart = carts[userId] || { items: [], totalAmount: 0 };
  console.log('Getting cart for user:', userId, cart);
  
  res.json({
    success: true,
    data: cart
  });
});

app.post('/api/cart/add', (req, res) => {
  const userId = 1; // Mock user ID
  const { medicineId, quantity = 1 } = req.body;
  console.log('Adding to cart:', { userId, medicineId, quantity });
  
  const medicine = medicines.find(m => m.id === parseInt(medicineId));
  console.log('Found medicine:', medicine);
  
  if (!medicine) {
    console.log('Medicine not found for ID:', medicineId);
    return res.status(404).json({ success: false, message: 'Medicine not found' });
  }
  
  if (!carts[userId]) {
    carts[userId] = { items: [], totalAmount: 0 };
  }
  
  const existingItem = carts[userId].items.find(item => item.medicine.id === medicine.id);
  
  if (existingItem) {
    existingItem.quantity += quantity;
    console.log('Updated existing item quantity:', existingItem.quantity);
  } else {
    const newItem = {
      _id: Date.now().toString(),
      medicine,
      quantity
    };
    carts[userId].items.push(newItem);
    console.log('Added new item:', newItem);
  }
  
  // Calculate total
  carts[userId].totalAmount = carts[userId].items.reduce((total, item) => 
    total + (item.medicine.price * item.quantity), 0
  );
  
  console.log('Updated cart:', carts[userId]);
  
  res.json({
    success: true,
    message: 'Added to cart',
    data: carts[userId]
  });
});

app.put('/api/cart/update/:itemId', (req, res) => {
  const userId = 1; // Mock user ID
  const { itemId } = req.params;
  const { quantity } = req.body;
  
  if (!carts[userId]) {
    return res.status(404).json({ success: false, message: 'Cart not found' });
  }
  
  const item = carts[userId].items.find(item => item._id === itemId);
  if (!item) {
    return res.status(404).json({ success: false, message: 'Item not found' });
  }
  
  item.quantity = quantity;
  
  // Calculate total
  carts[userId].totalAmount = carts[userId].items.reduce((total, item) => 
    total + (item.medicine.price * item.quantity), 0
  );
  
  res.json({
    success: true,
    data: carts[userId]
  });
});

app.delete('/api/cart/remove/:itemId', (req, res) => {
  const userId = 1; // Mock user ID
  const { itemId } = req.params;
  
  if (!carts[userId]) {
    return res.status(404).json({ success: false, message: 'Cart not found' });
  }
  
  carts[userId].items = carts[userId].items.filter(item => item._id !== itemId);
  
  // Calculate total
  carts[userId].totalAmount = carts[userId].items.reduce((total, item) => 
    total + (item.medicine.price * item.quantity), 0
  );
  
  res.json({
    success: true,
    data: carts[userId]
  });
});

app.delete('/api/cart/clear', (req, res) => {
  const userId = 1; // Mock user ID
  carts[userId] = { items: [], totalAmount: 0 };
  
  res.json({
    success: true,
    data: carts[userId]
  });
});

// Medicines endpoint
app.get('/api/medicines', (req, res) => {
  res.json({
    success: true,
    data: medicines,
    total: medicines.length
  });
});

app.get('/api/medicines/:id', (req, res) => {
  const medicine = medicines.find(m => m.id === parseInt(req.params.id));
  if (!medicine) {
    return res.status(404).json({ success: false, message: 'Medicine not found' });
  }
  
  res.json({
    success: true,
    data: medicine
  });
});

// Profile endpoints
app.get('/api/auth/profile', (req, res) => {
  const userId = 1; // Mock user ID
  const user = users.find(u => u.id === userId);
  
  if (user) {
    res.json({
      success: true,
      data: {
        _id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        address: user.address,
        role: user.role
      }
    });
  } else {
    res.status(404).json({ success: false, message: 'User not found' });
  }
});

app.put('/api/auth/profile', (req, res) => {
  const userId = 1; // Mock user ID
  const { name, phone, address, password } = req.body;
  
  const user = users.find(u => u.id === userId);
  if (!user) {
    return res.status(404).json({ success: false, message: 'User not found' });
  }
  
  // Update user data
  if (name) user.name = name;
  if (phone) user.phone = phone;
  if (address) user.address = address;
  if (password) user.password = password;
  
  res.json({
    success: true,
    message: 'Profile updated successfully',
    data: {
      _id: user.id,
      name: user.name,
      email: user.email,
      phone: user.phone,
      address: user.address,
      role: user.role
    }
  });
});

// Admin endpoints for medicine management
app.get('/api/admin/medicines', (req, res) => {
  res.json({
    success: true,
    data: medicines
  });
});

app.post('/api/admin/medicines', (req, res) => {
  const { name, brand, price, stock } = req.body;
  
  const newMedicine = {
    id: medicines.length + 1,
    name,
    brand,
    price: parseFloat(price),
    stock: parseInt(stock)
  };
  
  medicines.push(newMedicine);
  
  res.status(201).json({
    success: true,
    message: 'Medicine added successfully',
    data: newMedicine
  });
});

app.put('/api/admin/medicines/:id', (req, res) => {
  const medicineId = parseInt(req.params.id);
  const { name, brand, price, stock } = req.body;
  
  const medicineIndex = medicines.findIndex(m => m.id === medicineId);
  if (medicineIndex === -1) {
    return res.status(404).json({ success: false, message: 'Medicine not found' });
  }
  
  medicines[medicineIndex] = {
    ...medicines[medicineIndex],
    name,
    brand,
    price: parseFloat(price),
    stock: parseInt(stock)
  };
  
  res.json({
    success: true,
    message: 'Medicine updated successfully',
    data: medicines[medicineIndex]
  });
});

app.delete('/api/admin/medicines/:id', (req, res) => {
  const medicineId = parseInt(req.params.id);
  const medicineIndex = medicines.findIndex(m => m.id === medicineId);
  
  if (medicineIndex === -1) {
    return res.status(404).json({ success: false, message: 'Medicine not found' });
  }
  
  medicines.splice(medicineIndex, 1);
  
  res.json({
    success: true,
    message: 'Medicine deleted successfully'
  });
});

// Orders endpoints
const orders = [
  {
    _id: '1',
    userId: 1,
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
    userId: 1,
    orderNumber: 'ORD-002',
    items: [
      { medicine: { name: 'Amoxicillin 250mg', brand: 'Novamox' }, quantity: 1, price: 120.00 }
    ],
    totalAmount: 170.00,
    status: 'processing',
    orderDate: '2024-01-20',
    deliveryAddress: '123 Main St, City'
  }
];

app.get('/api/orders', (req, res) => {
  const userId = 1; // Mock user ID
  const userOrders = orders.filter(order => order.userId === userId);
  
  res.json({
    success: true,
    data: userOrders
  });
});

app.post('/api/orders', (req, res) => {
  const userId = 1; // Mock user ID
  const { items, totalAmount, deliveryAddress, phone, paymentMethod } = req.body;
  
  const newOrder = {
    _id: (orders.length + 1).toString(),
    userId,
    orderNumber: `ORD-${String(orders.length + 1).padStart(3, '0')}`,
    items,
    totalAmount,
    status: 'processing',
    orderDate: new Date().toISOString().split('T')[0],
    deliveryAddress,
    phone,
    paymentMethod
  };
  
  orders.push(newOrder);
  
  res.status(201).json({
    success: true,
    message: 'Order placed successfully',
    data: newOrder
  });
});

app.get('/api/orders/:id', (req, res) => {
  const order = orders.find(o => o._id === req.params.id);
  if (!order) {
    return res.status(404).json({ success: false, message: 'Order not found' });
  }
  
  res.json({
    success: true,
    data: order
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Simple server running on port ${PORT}`);
  console.log('Test credentials:');
  console.log('Admin: admin@admin.com / admin123');
  console.log('User: user@user.com / user123');
});

module.exports = app;