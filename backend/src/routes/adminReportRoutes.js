const express = require("express");
const router = express.Router();
const {
  getSalesReport,
  getStockReport,
  getRevenueAnalytics,
  getTopMedicines,
} = require("../controllers/adminReportController");
const { protect, admin } = require("../middleware/auth");

// All admin routes require authentication and admin role
router.use(protect, admin);

router.get("/sales", getSalesReport);
router.get("/stock", getStockReport);
router.get("/revenue", getRevenueAnalytics);
router.get("/top-medicines", getTopMedicines);

module.exports = router;
