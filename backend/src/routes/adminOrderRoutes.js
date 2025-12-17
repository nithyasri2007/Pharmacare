const express = require("express");
const router = express.Router();
const {
  getAllOrders,
  updateOrderStatus,
  getOrderStats,
} = require("../controllers/adminOrderController");
const { protect, admin } = require("../middleware/auth");
const { idValidator, handleValidationErrors } = require("../utils/validators");

// All admin routes require authentication and admin role
router.use(protect, admin);

router.get("/", getAllOrders);
router.get("/stats", getOrderStats);
router.put(
  "/:id/status",
  idValidator,
  handleValidationErrors,
  updateOrderStatus
);

module.exports = router;
