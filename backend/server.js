require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./src/config/database");
const { errorHandler, notFound } = require("./src/middleware/errorHandler");

// Import routes
const authRoutes = require("./src/routes/authRoutes");
const medicineRoutes = require("./src/routes/medicineRoutes");
const cartRoutes = require("./src/routes/cartRoutes");
const orderRoutes = require("./src/routes/orderRoutes");
const paymentRoutes = require("./src/routes/paymentRoutes");

// Admin routes
const adminMedicineRoutes = require("./src/routes/adminMedicineRoutes");
const adminCategoryRoutes = require("./src/routes/adminCategoryRoutes");
const adminBrandRoutes = require("./src/routes/adminBrandRoutes");
const adminOrderRoutes = require("./src/routes/adminOrderRoutes");
const adminCustomerRoutes = require("./src/routes/adminCustomerRoutes");
const adminReportRoutes = require("./src/routes/adminReportRoutes");

// Connect to database
connectDB();

// Initialize Express app
const app = express();

// Middleware
app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:5173",
    credentials: true,
  })
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// API Routes
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Welcome to Pharmacy Management System API",
    version: "1.0.0",
  });
});

// Customer routes
app.use("/api/auth", authRoutes);
app.use("/api/medicines", medicineRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/payments", paymentRoutes);

// Admin routes
app.use("/api/admin/medicines", adminMedicineRoutes);
app.use("/api/admin/categories", adminCategoryRoutes);
app.use("/api/admin/brands", adminBrandRoutes);
app.use("/api/admin/orders", adminOrderRoutes);
app.use("/api/admin/customers", adminCustomerRoutes);
app.use("/api/admin/reports", adminReportRoutes);

// Error handling
app.use(notFound);
app.use(errorHandler);

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(
    `Server running in ${
      process.env.NODE_ENV || "development"
    } mode on port ${PORT}`
  );
});

module.exports = app;
