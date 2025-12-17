const asyncHandler = require("express-async-handler");
const Order = require("../models/Order");
const Cart = require("../models/Cart");
const Medicine = require("../models/Medicine");
const Payment = require("../models/Payment");
const {
  successResponse,
  errorResponse,
} = require("../utils/responseFormatter");

// @desc    Place order from cart
// @route   POST /api/orders
// @access  Private
const placeOrder = asyncHandler(async (req, res) => {
  const { shippingAddress, paymentMethod } = req.body;

  // Get user cart
  const cart = await Cart.findOne({ user: req.user._id }).populate(
    "items.medicine"
  );

  if (!cart || cart.items.length === 0) {
    return errorResponse(res, 400, "Cart is empty");
  }

  // Verify stock availability for all items
  for (const item of cart.items) {
    if (item.medicine.stock < item.quantity) {
      return errorResponse(
        res,
        400,
        `Insufficient stock for ${item.medicine.name}. Available: ${item.medicine.stock}`
      );
    }

    // Check if medicine is expired
    if (item.medicine.isExpired()) {
      return errorResponse(res, 400, `${item.medicine.name} has expired`);
    }
  }

  // Create order items with medicine details
  const orderItems = cart.items.map((item) => ({
    medicine: item.medicine._id,
    medicineName: item.medicine.name,
    quantity: item.quantity,
    price: item.price,
  }));

  // Create order
  const order = await Order.create({
    user: req.user._id,
    items: orderItems,
    totalAmount: cart.totalAmount,
    shippingAddress,
    status: "pending",
  });

  // Create payment record
  const payment = await Payment.create({
    order: order._id,
    user: req.user._id,
    amount: cart.totalAmount,
    method: paymentMethod,
    status: "pending",
  });

  // Update order with payment info
  order.paymentInfo = payment._id;
  await order.save();

  // Reduce stock for all items
  for (const item of cart.items) {
    const medicine = await Medicine.findById(item.medicine._id);
    medicine.stock -= item.quantity;
    await medicine.save();
  }

  // Clear cart
  cart.items = [];
  cart.totalAmount = 0;
  await cart.save();

  const populatedOrder = await Order.findById(order._id)
    .populate("user", "name email phone")
    .populate("paymentInfo");

  return successResponse(res, 201, "Order placed successfully", populatedOrder);
});

// @desc    Get user order history
// @route   GET /api/orders
// @access  Private
const getMyOrders = asyncHandler(async (req, res) => {
  const { page = 1, limit = 10, status } = req.query;

  let query = { user: req.user._id };

  if (status) {
    query.status = status;
  }

  const skip = (parseInt(page) - 1) * parseInt(limit);

  const orders = await Order.find(query)
    .populate("paymentInfo")
    .limit(parseInt(limit))
    .skip(skip)
    .sort({ createdAt: -1 });

  const totalOrders = await Order.countDocuments(query);

  return successResponse(res, 200, "Orders fetched successfully", {
    orders,
    currentPage: parseInt(page),
    totalPages: Math.ceil(totalOrders / parseInt(limit)),
    totalOrders,
  });
});

// @desc    Get order by ID
// @route   GET /api/orders/:id
// @access  Private
const getOrderById = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id)
    .populate("user", "name email phone address")
    .populate("items.medicine")
    .populate("paymentInfo");

  if (!order) {
    return errorResponse(res, 404, "Order not found");
  }

  // Check if order belongs to user (unless admin)
  if (
    order.user._id.toString() !== req.user._id.toString() &&
    req.user.role !== "admin"
  ) {
    return errorResponse(res, 403, "Not authorized to view this order");
  }

  return successResponse(res, 200, "Order details fetched successfully", order);
});

// @desc    Cancel order
// @route   PUT /api/orders/:id/cancel
// @access  Private
const cancelOrder = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id);

  if (!order) {
    return errorResponse(res, 404, "Order not found");
  }

  // Check if order belongs to user
  if (order.user.toString() !== req.user._id.toString()) {
    return errorResponse(res, 403, "Not authorized to cancel this order");
  }

  // Only pending and confirmed orders can be cancelled
  if (!["pending", "confirmed"].includes(order.status)) {
    return errorResponse(
      res,
      400,
      `Cannot cancel order with status: ${order.status}`
    );
  }

  // Restore stock
  for (const item of order.items) {
    const medicine = await Medicine.findById(item.medicine);
    if (medicine) {
      medicine.stock += item.quantity;
      await medicine.save();
    }
  }

  order.status = "cancelled";
  await order.save();

  // Update payment status
  if (order.paymentInfo) {
    const payment = await Payment.findById(order.paymentInfo);
    if (payment && payment.status === "completed") {
      payment.status = "failed"; // Needs refund
      await payment.save();
    }
  }

  return successResponse(res, 200, "Order cancelled successfully", order);
});

// @desc    Return order
// @route   PUT /api/orders/:id/return
// @access  Private
const returnOrder = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id);

  if (!order) {
    return errorResponse(res, 404, "Order not found");
  }

  // Check if order belongs to user
  if (order.user.toString() !== req.user._id.toString()) {
    return errorResponse(res, 403, "Not authorized to return this order");
  }

  // Only delivered orders can be returned
  if (order.status !== "delivered") {
    return errorResponse(res, 400, "Only delivered orders can be returned");
  }

  // Restore stock
  for (const item of order.items) {
    const medicine = await Medicine.findById(item.medicine);
    if (medicine) {
      medicine.stock += item.quantity;
      await medicine.save();
    }
  }

  order.status = "returned";
  await order.save();

  return successResponse(res, 200, "Order returned successfully", order);
});

module.exports = {
  placeOrder,
  getMyOrders,
  getOrderById,
  cancelOrder,
  returnOrder,
};
