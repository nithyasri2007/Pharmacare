const express = require("express");
const router = express.Router();
const {
  placeOrder,
  getMyOrders,
  getOrderById,
  cancelOrder,
  returnOrder,
} = require("../controllers/orderController");
const { protect } = require("../middleware/auth");
const {
  orderValidator,
  idValidator,
  handleValidationErrors,
} = require("../utils/validators");

// All order routes are protected
router.post("/", protect, orderValidator, handleValidationErrors, placeOrder);
router.get("/", protect, getMyOrders);
router.get("/:id", protect, idValidator, handleValidationErrors, getOrderById);
router.put(
  "/:id/cancel",
  protect,
  idValidator,
  handleValidationErrors,
  cancelOrder
);
router.put(
  "/:id/return",
  protect,
  idValidator,
  handleValidationErrors,
  returnOrder
);

module.exports = router;
