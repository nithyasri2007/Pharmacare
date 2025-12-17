const express = require("express");
const router = express.Router();
const {
  getCart,
  addToCart,
  updateCartItem,
  removeFromCart,
  clearCart,
} = require("../controllers/cartController");
const { protect } = require("../middleware/auth");
const {
  cartItemValidator,
  idValidator,
  handleValidationErrors,
} = require("../utils/validators");

// All cart routes are protected
router.get("/", protect, getCart);
router.post(
  "/add",
  protect,
  cartItemValidator,
  handleValidationErrors,
  addToCart
);
router.put(
  "/update/:itemId",
  protect,
  idValidator,
  handleValidationErrors,
  updateCartItem
);
router.delete(
  "/remove/:itemId",
  protect,
  idValidator,
  handleValidationErrors,
  removeFromCart
);
router.delete("/clear", protect, clearCart);

module.exports = router;
