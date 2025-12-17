const asyncHandler = require("express-async-handler");
const Order = require("../models/Order");
const {
  successResponse,
  errorResponse,
} = require("../utils/responseFormatter");

// @desc    Get all orders
// @route   GET /api/admin/orders
// @access  Private/Admin
const getAllOrders = asyncHandler(async (req, res) => {
  const { page = 1, limit = 20, status, startDate, endDate } = req.query;

  let query = {};

  // Filter by status
  if (status) {
    query.status = status;
  }

  // Filter by date range
  if (startDate || endDate) {
    query.createdAt = {};
    if (startDate) query.createdAt.$gte = new Date(startDate);
    if (endDate) query.createdAt.$lte = new Date(endDate);
  }

  const skip = (parseInt(page) - 1) * parseInt(limit);

  const orders = await Order.find(query)
    .populate("user", "name email phone")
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

// @desc    Update order status
// @route   PUT /api/admin/orders/:id/status
// @access  Private/Admin
const updateOrderStatus = asyncHandler(async (req, res) => {
  const { status } = req.body;

  const order = await Order.findById(req.params.id);

  if (!order) {
    return errorResponse(res, 404, "Order not found");
  }

  order.status = status;
  await order.save();

  const updatedOrder = await Order.findById(order._id)
    .populate("user", "name email phone")
    .populate("paymentInfo");

  return successResponse(
    res,
    200,
    "Order status updated successfully",
    updatedOrder
  );
});

// @desc    Get order statistics
// @route   GET /api/admin/orders/stats
// @access  Private/Admin
const getOrderStats = asyncHandler(async (req, res) => {
  const totalOrders = await Order.countDocuments();
  const pendingOrders = await Order.countDocuments({ status: "pending" });
  const confirmedOrders = await Order.countDocuments({ status: "confirmed" });
  const processingOrders = await Order.countDocuments({ status: "processing" });
  const shippedOrders = await Order.countDocuments({ status: "shipped" });
  const deliveredOrders = await Order.countDocuments({ status: "delivered" });
  const cancelledOrders = await Order.countDocuments({ status: "cancelled" });
  const returnedOrders = await Order.countDocuments({ status: "returned" });

  const stats = {
    total: totalOrders,
    pending: pendingOrders,
    confirmed: confirmedOrders,
    processing: processingOrders,
    shipped: shippedOrders,
    delivered: deliveredOrders,
    cancelled: cancelledOrders,
    returned: returnedOrders,
  };

  return successResponse(
    res,
    200,
    "Order statistics fetched successfully",
    stats
  );
});

module.exports = {
  getAllOrders,
  updateOrderStatus,
  getOrderStats,
};
