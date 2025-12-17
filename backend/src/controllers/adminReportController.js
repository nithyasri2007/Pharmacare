const asyncHandler = require("express-async-handler");
const Order = require("../models/Order");
const Medicine = require("../models/Medicine");
const User = require("../models/User");
const {
  successResponse,
  errorResponse,
} = require("../utils/responseFormatter");

// @desc    Get sales report
// @route   GET /api/admin/reports/sales
// @access  Private/Admin
const getSalesReport = asyncHandler(async (req, res) => {
  const { period = "monthly", startDate, endDate } = req.query;

  let dateQuery = {};

  if (startDate && endDate) {
    // Custom date range
    dateQuery.createdAt = {
      $gte: new Date(startDate),
      $lte: new Date(endDate),
    };
  } else {
    // Predefined periods
    const now = new Date();
    const startOfDay = new Date(now.setHours(0, 0, 0, 0));
    const startOfWeek = new Date(now.setDate(now.getDate() - now.getDay()));
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);

    switch (period) {
      case "daily":
        dateQuery.createdAt = { $gte: startOfDay };
        break;
      case "weekly":
        dateQuery.createdAt = { $gte: startOfWeek };
        break;
      case "monthly":
        dateQuery.createdAt = { $gte: startOfMonth };
        break;
    }
  }

  const orders = await Order.find({
    ...dateQuery,
    status: { $in: ["confirmed", "processing", "shipped", "delivered"] },
  });

  const totalSales = orders.reduce((sum, order) => sum + order.totalAmount, 0);
  const totalOrders = orders.length;

  // Get top-selling medicines
  const medicineStats = {};
  orders.forEach((order) => {
    order.items.forEach((item) => {
      const medId = item.medicine.toString();
      if (!medicineStats[medId]) {
        medicineStats[medId] = {
          medicine: item.medicineName,
          quantity: 0,
          revenue: 0,
        };
      }
      medicineStats[medId].quantity += item.quantity;
      medicineStats[medId].revenue += item.price * item.quantity;
    });
  });

  const topMedicines = Object.values(medicineStats)
    .sort((a, b) => b.quantity - a.quantity)
    .slice(0, 10);

  return successResponse(res, 200, "Sales report generated successfully", {
    period,
    totalSales,
    totalOrders,
    averageOrderValue: totalOrders > 0 ? totalSales / totalOrders : 0,
    topMedicines,
  });
});

// @desc    Get stock report
// @route   GET /api/admin/reports/stock
// @access  Private/Admin
const getStockReport = asyncHandler(async (req, res) => {
  const { type = "all" } = req.query;

  let query = {};

  switch (type) {
    case "low":
      query.stock = { $lte: 10, $gt: 0 };
      break;
    case "out":
      query.stock = 0;
      break;
    case "expiring":
      const thirtyDaysFromNow = new Date();
      thirtyDaysFromNow.setDate(thirtyDaysFromNow.getDate() + 30);
      query.expiryDate = { $lte: thirtyDaysFromNow, $gt: new Date() };
      break;
  }

  const medicines = await Medicine.find(query)
    .populate("category", "name")
    .populate("brand", "name")
    .sort({ stock: 1 });

  const totalMedicines = await Medicine.countDocuments();
  const lowStockCount = await Medicine.countDocuments({
    stock: { $lte: 10, $gt: 0 },
  });
  const outOfStockCount = await Medicine.countDocuments({ stock: 0 });

  const thirtyDaysFromNow = new Date();
  thirtyDaysFromNow.setDate(thirtyDaysFromNow.getDate() + 30);
  const expiringCount = await Medicine.countDocuments({
    expiryDate: { $lte: thirtyDaysFromNow, $gt: new Date() },
  });

  return successResponse(res, 200, "Stock report generated successfully", {
    medicines,
    summary: {
      total: totalMedicines,
      lowStock: lowStockCount,
      outOfStock: outOfStockCount,
      expiringSoon: expiringCount,
    },
  });
});

// @desc    Get revenue analytics
// @route   GET /api/admin/reports/revenue
// @access  Private/Admin
const getRevenueAnalytics = asyncHandler(async (req, res) => {
  const { months = 6 } = req.query;

  const monthsAgo = new Date();
  monthsAgo.setMonth(monthsAgo.getMonth() - parseInt(months));

  const orders = await Order.find({
    createdAt: { $gte: monthsAgo },
    status: { $in: ["confirmed", "processing", "shipped", "delivered"] },
  });

  // Group by month
  const monthlyRevenue = {};
  orders.forEach((order) => {
    const monthKey = `${order.createdAt.getFullYear()}-${String(
      order.createdAt.getMonth() + 1
    ).padStart(2, "0")}`;
    if (!monthlyRevenue[monthKey]) {
      monthlyRevenue[monthKey] = 0;
    }
    monthlyRevenue[monthKey] += order.totalAmount;
  });

  const revenueData = Object.keys(monthlyRevenue)
    .sort()
    .map((month) => ({
      month,
      revenue: monthlyRevenue[month],
    }));

  const totalRevenue = orders.reduce(
    (sum, order) => sum + order.totalAmount,
    0
  );
  const totalCustomers = await User.countDocuments({ role: "customer" });

  return successResponse(res, 200, "Revenue analytics generated successfully", {
    totalRevenue,
    totalOrders: orders.length,
    totalCustomers,
    monthlyRevenue: revenueData,
  });
});

// @desc    Get top selling medicines
// @route   GET /api/admin/reports/top-medicines
// @access  Private/Admin
const getTopMedicines = asyncHandler(async (req, res) => {
  const { limit = 10, period = "all" } = req.query;

  let dateQuery = {};

  if (period !== "all") {
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const startOfWeek = new Date(now.setDate(now.getDate() - now.getDay()));

    switch (period) {
      case "weekly":
        dateQuery.createdAt = { $gte: startOfWeek };
        break;
      case "monthly":
        dateQuery.createdAt = { $gte: startOfMonth };
        break;
    }
  }

  const orders = await Order.find({
    ...dateQuery,
    status: { $in: ["confirmed", "processing", "shipped", "delivered"] },
  }).populate("items.medicine");

  const medicineStats = {};

  orders.forEach((order) => {
    order.items.forEach((item) => {
      const medId = item.medicine
        ? item.medicine._id.toString()
        : item.medicine;
      if (!medicineStats[medId]) {
        medicineStats[medId] = {
          medicineId: medId,
          medicineName: item.medicineName,
          totalQuantity: 0,
          totalRevenue: 0,
          orderCount: 0,
        };
      }
      medicineStats[medId].totalQuantity += item.quantity;
      medicineStats[medId].totalRevenue += item.price * item.quantity;
      medicineStats[medId].orderCount += 1;
    });
  });

  const topMedicines = Object.values(medicineStats)
    .sort((a, b) => b.totalQuantity - a.totalQuantity)
    .slice(0, parseInt(limit));

  return successResponse(
    res,
    200,
    "Top medicines fetched successfully",
    topMedicines
  );
});

module.exports = {
  getSalesReport,
  getStockReport,
  getRevenueAnalytics,
  getTopMedicines,
};
