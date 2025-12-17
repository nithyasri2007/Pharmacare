const asyncHandler = require("express-async-handler");
const Cart = require("../models/Cart");
const Medicine = require("../models/Medicine");
const {
  successResponse,
  errorResponse,
} = require("../utils/responseFormatter");

// @desc    Get user cart
// @route   GET /api/cart
// @access  Private
const getCart = asyncHandler(async (req, res) => {
  let cart = await Cart.findOne({ user: req.user._id }).populate({
    path: "items.medicine",
    select: "name price stock imageUrl expiryDate",
  });

  if (!cart) {
    cart = await Cart.create({ user: req.user._id, items: [] });
  }

  return successResponse(res, 200, "Cart fetched successfully", cart);
});

// @desc    Add item to cart
// @route   POST /api/cart/add
// @access  Private
const addToCart = asyncHandler(async (req, res) => {
  const { medicineId, quantity } = req.body;

  // Check if medicine exists
  const medicine = await Medicine.findById(medicineId);

  if (!medicine) {
    return errorResponse(res, 404, "Medicine not found");
  }

  // Check stock availability
  if (medicine.stock < quantity) {
    return errorResponse(res, 400, "Insufficient stock available");
  }

  // Check if medicine is expired
  if (medicine.isExpired()) {
    return errorResponse(res, 400, "This medicine has expired");
  }

  // Get or create cart
  let cart = await Cart.findOne({ user: req.user._id });

  if (!cart) {
    cart = await Cart.create({ user: req.user._id, items: [] });
  }

  // Check if item already exists in cart
  const existingItemIndex = cart.items.findIndex(
    (item) => item.medicine.toString() === medicineId
  );

  if (existingItemIndex > -1) {
    // Update quantity
    cart.items[existingItemIndex].quantity += quantity;
  } else {
    // Add new item
    cart.items.push({
      medicine: medicineId,
      quantity,
      price: medicine.price,
    });
  }

  await cart.save();

  // Populate cart before sending response
  cart = await Cart.findOne({ user: req.user._id }).populate({
    path: "items.medicine",
    select: "name price stock imageUrl",
  });

  return successResponse(res, 200, "Item added to cart successfully", cart);
});

// @desc    Update cart item quantity
// @route   PUT /api/cart/update/:itemId
// @access  Private
const updateCartItem = asyncHandler(async (req, res) => {
  const { quantity } = req.body;
  const { itemId } = req.params;

  const cart = await Cart.findOne({ user: req.user._id });

  if (!cart) {
    return errorResponse(res, 404, "Cart not found");
  }

  const itemIndex = cart.items.findIndex(
    (item) => item._id.toString() === itemId
  );

  if (itemIndex === -1) {
    return errorResponse(res, 404, "Item not found in cart");
  }

  // Check stock availability
  const medicine = await Medicine.findById(cart.items[itemIndex].medicine);

  if (medicine.stock < quantity) {
    return errorResponse(res, 400, "Insufficient stock available");
  }

  cart.items[itemIndex].quantity = quantity;
  await cart.save();

  // Populate cart before sending response
  const updatedCart = await Cart.findOne({ user: req.user._id }).populate({
    path: "items.medicine",
    select: "name price stock imageUrl",
  });

  return successResponse(res, 200, "Cart updated successfully", updatedCart);
});

// @desc    Remove item from cart
// @route   DELETE /api/cart/remove/:itemId
// @access  Private
const removeFromCart = asyncHandler(async (req, res) => {
  const { itemId } = req.params;

  const cart = await Cart.findOne({ user: req.user._id });

  if (!cart) {
    return errorResponse(res, 404, "Cart not found");
  }

  cart.items = cart.items.filter((item) => item._id.toString() !== itemId);
  await cart.save();

  const updatedCart = await Cart.findOne({ user: req.user._id }).populate({
    path: "items.medicine",
    select: "name price stock imageUrl",
  });

  return successResponse(
    res,
    200,
    "Item removed from cart successfully",
    updatedCart
  );
});

// @desc    Clear cart
// @route   DELETE /api/cart/clear
// @access  Private
const clearCart = asyncHandler(async (req, res) => {
  const cart = await Cart.findOne({ user: req.user._id });

  if (!cart) {
    return errorResponse(res, 404, "Cart not found");
  }

  cart.items = [];
  cart.totalAmount = 0;
  await cart.save();

  return successResponse(res, 200, "Cart cleared successfully", cart);
});

module.exports = {
  getCart,
  addToCart,
  updateCartItem,
  removeFromCart,
  clearCart,
};
