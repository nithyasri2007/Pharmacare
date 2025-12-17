const asyncHandler = require("express-async-handler");
const User = require("../models/User");
const Order = require("../models/Order");
const {
  successResponse,
  errorResponse,
} = require("../utils/responseFormatter");

// @desc    Get all customers
// @route   GET /api/admin/customers
// @access  Private/Admin
const getAllCustomers = asyncHandler(async (req, res) => {
  const { page = 1, limit = 20, status } = req.query;

  let query = { role: "customer" };

  if (status) {
    query.status = status;
  }

  const skip = (parseInt(page) - 1) * parseInt(limit);

  const customers = await User.find(query)
    .select("-password")
    .limit(parseInt(limit))
    .skip(skip)
    .sort({ createdAt: -1 });

  const totalCustomers = await User.countDocuments(query);

  return successResponse(res, 200, "Customers fetched successfully", {
    customers,
    currentPage: parseInt(page),
    totalPages: Math.ceil(totalCustomers / parseInt(limit)),
    totalCustomers,
  });
});

// @desc    Get customer details
// @route   GET /api/admin/customers/:id
// @access  Private/Admin
const getCustomerById = asyncHandler(async (req, res) => {
  const customer = await User.findById(req.params.id).select("-password");

  if (!customer) {
    return errorResponse(res, 404, "Customer not found");
  }

  if (customer.role !== "customer") {
    return errorResponse(res, 400, "User is not a customer");
  }

  // Get customer order count
  const orderCount = await Order.countDocuments({ user: customer._id });

  // Get total spending
  const orders = await Order.find({ user: customer._id, status: "delivered" });
  const totalSpent = orders.reduce((sum, order) => sum + order.totalAmount, 0);

  const customerData = {
    ...customer.toObject(),
    orderCount,
    totalSpent,
  };

  return successResponse(
    res,
    200,
    "Customer details fetched successfully",
    customerData
  );
});

// @desc    Update customer status
// @route   PUT /api/admin/customers/:id/status
// @access  Private/Admin
const updateCustomerStatus = asyncHandler(async (req, res) => {
  const { status } = req.body;

  const customer = await User.findById(req.params.id).select("-password");

  if (!customer) {
    return errorResponse(res, 404, "Customer not found");
  }

  if (customer.role !== "customer") {
    return errorResponse(res, 400, "User is not a customer");
  }

  customer.status = status;
  await customer.save();

  return successResponse(
    res,
    200,
    "Customer status updated successfully",
    customer
  );
});

// @desc    Get customer order history
// @route   GET /api/admin/customers/:id/orders
// @access  Private/Admin
const getCustomerOrders = asyncHandler(async (req, res) => {
  const { page = 1, limit = 10 } = req.query;

  const customer = await User.findById(req.params.id);

  if (!customer) {
    return errorResponse(res, 404, "Customer not found");
  }

  const skip = (parseInt(page) - 1) * parseInt(limit);

  const orders = await Order.find({ user: customer._id })
    .populate("paymentInfo")
    .limit(parseInt(limit))
    .skip(skip)
    .sort({ createdAt: -1 });

  const totalOrders = await Order.countDocuments({ user: customer._id });

  return successResponse(res, 200, "Customer orders fetched successfully", {
    orders,
    currentPage: parseInt(page),
    totalPages: Math.ceil(totalOrders / parseInt(limit)),
    totalOrders,
  });
});

module.exports = {
  getAllCustomers,
  getCustomerById,
  updateCustomerStatus,
  getCustomerOrders,
};
