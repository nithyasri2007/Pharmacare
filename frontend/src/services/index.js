import api from "./api";

// Auth Services
export const authService = {
  // Register new customer
  register: async (userData) => {
    const response = await api.post("/auth/register", userData);
    return response.data;
  },

  // Login user
  login: async (credentials) => {
    const response = await api.post("/auth/login", credentials);
    if (response.data.success && response.data.data.token) {
      localStorage.setItem("token", response.data.data.token);
      localStorage.setItem("user", JSON.stringify(response.data.data));
    }
    return response.data;
  },

  // Get user profile
  getProfile: async () => {
    const response = await api.get("/auth/profile");
    return response.data;
  },

  // Update profile
  updateProfile: async (userData) => {
    const response = await api.put("/auth/profile", userData);
    return response.data;
  },

  // Logout
  logout: () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  },

  // Get current user from localStorage
  getCurrentUser: () => {
    const user = localStorage.getItem("user");
    return user ? JSON.parse(user) : null;
  },
};

// Medicine Services
export const medicineService = {
  // Search medicines with filters
  searchMedicines: async (params) => {
    const response = await api.get("/medicines", { params });
    return response.data;
  },

  // Get medicine by ID
  getMedicineById: async (id) => {
    const response = await api.get(`/medicines/${id}`);
    return response.data;
  },

  // Get all categories
  getCategories: async () => {
    const response = await api.get("/medicines/categories");
    return response.data;
  },

  // Get all brands
  getBrands: async () => {
    const response = await api.get("/medicines/brands");
    return response.data;
  },
};

// Cart Services
export const cartService = {
  // Get cart
  getCart: async () => {
    const response = await api.get("/cart");
    return response.data;
  },

  // Add to cart
  addToCart: async (item) => {
    console.log('Cart service - adding item:', item);
    try {
      const response = await api.post("/cart/add", item);
      console.log('Cart service - response:', response.data);
      return response.data;
    } catch (error) {
      console.error('Cart service - error:', error);
      throw error;
    }
  },

  // Update cart item
  updateCartItem: async (itemId, quantity) => {
    const response = await api.put(`/cart/update/${itemId}`, { quantity });
    return response.data;
  },

  // Remove from cart
  removeFromCart: async (itemId) => {
    const response = await api.delete(`/cart/remove/${itemId}`);
    return response.data;
  },

  // Clear cart
  clearCart: async () => {
    const response = await api.delete("/cart/clear");
    return response.data;
  },
};

// Order Services
export const orderService = {
  // Place order
  placeOrder: async (orderData) => {
    const response = await api.post("/orders", orderData);
    return response.data;
  },

  // Get my orders
  getMyOrders: async (params) => {
    const response = await api.get("/orders", { params });
    return response.data;
  },

  // Get order by ID
  getOrderById: async (id) => {
    const response = await api.get(`/orders/${id}`);
    return response.data;
  },

  // Cancel order
  cancelOrder: async (id) => {
    const response = await api.put(`/orders/${id}/cancel`);
    return response.data;
  },

  // Return order
  returnOrder: async (id) => {
    const response = await api.put(`/orders/${id}/return`);
    return response.data;
  },
};

// Payment Services
export const paymentService = {
  // Process payment
  processPayment: async (paymentData) => {
    const response = await api.post("/payments", paymentData);
    return response.data;
  },

  // Get payment status
  getPaymentStatus: async (orderId) => {
    const response = await api.get(`/payments/${orderId}`);
    return response.data;
  },
};

// Admin Services
export const adminService = {
  // Medicines
  getAllMedicines: async (params) => {
    const response = await api.get("/admin/medicines", { params });
    return response.data;
  },

  addMedicine: async (medicineData) => {
    const response = await api.post("/admin/medicines", medicineData);
    return response.data;
  },

  updateMedicine: async (id, medicineData) => {
    const response = await api.put(`/admin/medicines/${id}`, medicineData);
    return response.data;
  },

  deleteMedicine: async (id) => {
    const response = await api.delete(`/admin/medicines/${id}`);
    return response.data;
  },

  updateStock: async (id, stock) => {
    const response = await api.put(`/admin/medicines/${id}/stock`, { stock });
    return response.data;
  },

  updatePrice: async (id, price) => {
    const response = await api.put(`/admin/medicines/${id}/price`, { price });
    return response.data;
  },

  getExpiringMedicines: async (days) => {
    const response = await api.get("/admin/medicines/expiring", {
      params: { days },
    });
    return response.data;
  },

  // Categories
  getAllCategories: async () => {
    const response = await api.get("/admin/categories");
    return response.data;
  },

  addCategory: async (categoryData) => {
    const response = await api.post("/admin/categories", categoryData);
    return response.data;
  },

  updateCategory: async (id, categoryData) => {
    const response = await api.put(`/admin/categories/${id}`, categoryData);
    return response.data;
  },

  deleteCategory: async (id) => {
    const response = await api.delete(`/admin/categories/${id}`);
    return response.data;
  },

  // Brands
  getAllBrands: async () => {
    const response = await api.get("/admin/brands");
    return response.data;
  },

  addBrand: async (brandData) => {
    const response = await api.post("/admin/brands", brandData);
    return response.data;
  },

  updateBrand: async (id, brandData) => {
    const response = await api.put(`/admin/brands/${id}`, brandData);
    return response.data;
  },

  deleteBrand: async (id) => {
    const response = await api.delete(`/admin/brands/${id}`);
    return response.data;
  },

  // Orders
  getAllOrders: async (params) => {
    const response = await api.get("/admin/orders", { params });
    return response.data;
  },

  updateOrderStatus: async (id, status) => {
    const response = await api.put(`/admin/orders/${id}/status`, { status });
    return response.data;
  },

  getOrderStats: async () => {
    const response = await api.get("/admin/orders/stats");
    return response.data;
  },

  // Customers
  getAllCustomers: async (params) => {
    const response = await api.get("/admin/customers", { params });
    return response.data;
  },

  getCustomerById: async (id) => {
    const response = await api.get(`/admin/customers/${id}`);
    return response.data;
  },

  updateCustomerStatus: async (id, status) => {
    const response = await api.put(`/admin/customers/${id}/status`, { status });
    return response.data;
  },

  getCustomerOrders: async (id, params) => {
    const response = await api.get(`/admin/customers/${id}/orders`, { params });
    return response.data;
  },

  // Reports
  getSalesReport: async (params) => {
    const response = await api.get("/admin/reports/sales", { params });
    return response.data;
  },

  getStockReport: async (params) => {
    const response = await api.get("/admin/reports/stock", { params });
    return response.data;
  },

  getRevenueAnalytics: async (params) => {
    const response = await api.get("/admin/reports/revenue", { params });
    return response.data;
  },

  getTopMedicines: async (params) => {
    const response = await api.get("/admin/reports/top-medicines", { params });
    return response.data;
  },
};
