const asyncHandler = require("express-async-handler");
const Medicine = require("../models/Medicine");
const Category = require("../models/Category");
const Brand = require("../models/Brand");
const {
  successResponse,
  errorResponse,
} = require("../utils/responseFormatter");

// @desc    Search medicines with filters
// @route   GET /api/medicines
// @access  Public
const searchMedicines = asyncHandler(async (req, res) => {
  const {
    name,
    category,
    brand,
    minPrice,
    maxPrice,
    page = 1,
    limit = 10,
  } = req.query;

  let query = { status: "active" };

  // Search by name (case-insensitive)
  if (name) {
    query.$or = [
      { name: { $regex: name, $options: "i" } },
      { description: { $regex: name, $options: "i" } },
    ];
  }

  // Filter by category
  if (category) {
    query.category = category;
  }

  // Filter by brand
  if (brand) {
    query.brand = brand;
  }

  // Filter by price range
  if (minPrice || maxPrice) {
    query.price = {};
    if (minPrice) query.price.$gte = parseFloat(minPrice);
    if (maxPrice) query.price.$lte = parseFloat(maxPrice);
  }

  // Filter out expired medicines
  query.expiryDate = { $gt: new Date() };

  const skip = (parseInt(page) - 1) * parseInt(limit);

  const medicines = await Medicine.find(query)
    .populate("category", "name")
    .populate("brand", "name")
    .limit(parseInt(limit))
    .skip(skip)
    .sort({ createdAt: -1 });

  const totalMedicines = await Medicine.countDocuments(query);

  return successResponse(res, 200, "Medicines fetched successfully", {
    medicines,
    currentPage: parseInt(page),
    totalPages: Math.ceil(totalMedicines / parseInt(limit)),
    totalMedicines,
  });
});

// @desc    Get medicine details by ID
// @route   GET /api/medicines/:id
// @access  Public
const getMedicineById = asyncHandler(async (req, res) => {
  const medicine = await Medicine.findById(req.params.id)
    .populate("category", "name description imageUrl")
    .populate("brand", "name manufacturer country");

  if (medicine) {
    // Check if medicine is expired
    if (medicine.isExpired()) {
      return errorResponse(res, 400, "This medicine has expired");
    }

    return successResponse(
      res,
      200,
      "Medicine details fetched successfully",
      medicine
    );
  } else {
    return errorResponse(res, 404, "Medicine not found");
  }
});

// @desc    Get all categories
// @route   GET /api/categories
// @access  Public
const getCategories = asyncHandler(async (req, res) => {
  const categories = await Category.find({ status: "active" });
  return successResponse(
    res,
    200,
    "Categories fetched successfully",
    categories
  );
});

// @desc    Get all brands
// @route   GET /api/brands
// @access  Public
const getBrands = asyncHandler(async (req, res) => {
  const brands = await Brand.find({ status: "active" });
  return successResponse(res, 200, "Brands fetched successfully", brands);
});

module.exports = {
  searchMedicines,
  getMedicineById,
  getCategories,
  getBrands,
};
