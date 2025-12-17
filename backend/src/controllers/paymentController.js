const asyncHandler = require("express-async-handler");
const Payment = require("../models/Payment");
const Order = require("../models/Order");
const {
  successResponse,
  errorResponse,
} = require("../utils/responseFormatter");

// @desc    Process payment
// @route   POST /api/payments
// @access  Private
const processPayment = asyncHandler(async (req, res) => {
  const { orderId, transactionId } = req.body;

  const order = await Order.findById(orderId);

  if (!order) {
    return errorResponse(res, 404, "Order not found");
  }

  // Check if order belongs to user
  if (order.user.toString() !== req.user._id.toString()) {
    return errorResponse(res, 403, "Not authorized");
  }

  const payment = await Payment.findById(order.paymentInfo);

  if (!payment) {
    return errorResponse(res, 404, "Payment record not found");
  }

  // Simulate payment processing
  // In production, integrate with payment gateway (Stripe, Razorpay, etc.)
  payment.status = "completed";
  payment.transactionId =
    transactionId || `TXN-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
  payment.paidAt = new Date();
  await payment.save();

  // Update order status
  order.status = "confirmed";
  await order.save();

  return successResponse(res, 200, "Payment processed successfully", payment);
});

// @desc    Get payment status
// @route   GET /api/payments/:orderId
// @access  Private
const getPaymentStatus = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.orderId);

  if (!order) {
    return errorResponse(res, 404, "Order not found");
  }

  // Check if order belongs to user (unless admin)
  if (
    order.user.toString() !== req.user._id.toString() &&
    req.user.role !== "admin"
  ) {
    return errorResponse(res, 403, "Not authorized");
  }

  const payment = await Payment.findById(order.paymentInfo).populate("order");

  if (!payment) {
    return errorResponse(res, 404, "Payment not found");
  }

  return successResponse(
    res,
    200,
    "Payment status fetched successfully",
    payment
  );
});

// @desc    Verify payment (webhook)
// @route   POST /api/payments/verify
// @access  Public (but should be verified with payment gateway signature)
const verifyPayment = asyncHandler(async (req, res) => {
  const { orderId, status, transactionId } = req.body;

  // In production, verify the webhook signature from payment gateway
  const order = await Order.findById(orderId);

  if (!order) {
    return errorResponse(res, 404, "Order not found");
  }

  const payment = await Payment.findById(order.paymentInfo);

  if (!payment) {
    return errorResponse(res, 404, "Payment not found");
  }

  payment.status = status;
  payment.transactionId = transactionId;
  if (status === "completed") {
    payment.paidAt = new Date();
    order.status = "confirmed";
    await order.save();
  } else if (status === "failed") {
    order.status = "cancelled";
    await order.save();
  }

  await payment.save();

  return successResponse(res, 200, "Payment verification completed", payment);
});

module.exports = {
  processPayment,
  getPaymentStatus,
  verifyPayment,
};
