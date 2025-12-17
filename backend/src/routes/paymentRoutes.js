const express = require("express");
const router = express.Router();
const {
  processPayment,
  getPaymentStatus,
  verifyPayment,
} = require("../controllers/paymentController");
const { protect } = require("../middleware/auth");

// Protected routes
router.post("/", protect, processPayment);
router.get("/:orderId", protect, getPaymentStatus);

// Public webhook (should verify signature in production)
router.post("/verify", verifyPayment);

module.exports = router;
