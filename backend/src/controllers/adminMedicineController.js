const asyncHandler = require("express-async-handler");
const Medicine = require("../models/Medicine");
const Category = require("../models/Category");
const Brand = require("../models/Brand");
const {
  successResponse,
  errorResponse,
} = require("../utils/responseFormatter");

// @desc    Add new medicine
// @route   POST /api/admin/medicines
// @access  Private/Admin
const addMedicine = asyncHandler(async (req, res) => {
  const {
    name,
    description,
    category,
    brand,
    price,
    stock,
    expiryDate,
    manufacturer,
    dosage,
    sideEffects,
    imageUrl,
  } = req.body;

  // Verify category exists
  const categoryExists = await Category.findById(category);
  if (!categoryExists) {
    return errorResponse(res, 404, "Category not found");
  }

  // Verify brand exists
  const brandExists = await Brand.findById(brand);
  if (!brandExists) {
    return errorResponse(res, 404, "Brand not found");
  }

  const medicine = await Medicine.create({
    name,
    description,
    category,
    brand,
    price,
    stock,
    expiryDate,
    manufacturer,
    dosage,
    sideEffects,
    imageUrl,
  });

  const populatedMedicine = await Medicine.findById(medicine._id)
    .populate("category", "name")
    .populate("brand", "name");

  return successResponse(
    res,
    201,
    "Medicine added successfully",
    populatedMedicine
  );
});

// @desc    Update medicine
// @route   PUT /api/admin/medicines/:id
// @access  Private/Admin
const updateMedicine = asyncHandler(async (req, res) => {
  const medicine = await Medicine.findById(req.params.id);

  if (!medicine) {
    return errorResponse(res, 404, "Medicine not found");
  }

  // Verify category if being updated
  if (req.body.category) {
    const categoryExists = await Category.findById(req.body.category);
    if (!categoryExists) {
      return errorResponse(res, 404, "Category not found");
    }
  }

  // Verify brand if being updated
  if (req.body.brand) {
    const brandExists = await Brand.findById(req.body.brand);
    if (!brandExists) {
      return errorResponse(res, 404, "Brand not found");
    }
  }

  const updatedMedicine = await Medicine.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true, runValidators: true }
  )
    .populate("category", "name")
    .populate("brand", "name");

  return successResponse(
    res,
    200,
    "Medicine updated successfully",
    updatedMedicine
  );
});

// @desc    Delete medicine
// @route   DELETE /api/admin/medicines/:id
// @access  Private/Admin
const deleteMedicine = asyncHandler(async (req, res) => {
  const medicine = await Medicine.findById(req.params.id);

  if (!medicine) {
    return errorResponse(res, 404, "Medicine not found");
  }

  await medicine.deleteOne();

  return successResponse(res, 200, "Medicine deleted successfully", null);
});

// @desc    Update medicine stock
// @route   PUT /api/admin/medicines/:id/stock
// @access  Private/Admin
const updateStock = asyncHandler(async (req, res) => {
  const { stock } = req.body;

  const medicine = await Medicine.findById(req.params.id);

  if (!medicine) {
    return errorResponse(res, 404, "Medicine not found");
  }

  medicine.stock = stock;
  await medicine.save();

  return successResponse(res, 200, "Stock updated successfully", medicine);
});

// @desc    Update medicine price
// @route   PUT /api/admin/medicines/:id/price
// @access  Private/Admin
const updatePrice = asyncHandler(async (req, res) => {
  const { price } = req.body;

  const medicine = await Medicine.findById(req.params.id);

  if (!medicine) {
    return errorResponse(res, 404, "Medicine not found");
  }

  medicine.price = price;
  await medicine.save();

  return successResponse(res, 200, "Price updated successfully", medicine);
});

// @desc    Get expiring medicines
// @route   GET /api/admin/medicines/expiring
// @access  Private/Admin
const getExpiringMedicines = asyncHandler(async (req, res) => {
  const { days = 30 } = req.query;

  const expiryDate = new Date();
  expiryDate.setDate(expiryDate.getDate() + parseInt(days));

  const medicines = await Medicine.find({
    expiryDate: { $lte: expiryDate, $gt: new Date() },
  })
    .populate("category", "name")
    .populate("brand", "name")
    .sort({ expiryDate: 1 });

  return successResponse(
    res,
    200,
    "Expiring medicines fetched successfully",
    medicines
  );
});

// @desc    Get all medicines (admin view)
// @route   GET /api/admin/medicines
// @access  Private/Admin
const getAllMedicines = asyncHandler(async (req, res) => {
  const { page = 1, limit = 20 } = req.query;

  const skip = (parseInt(page) - 1) * parseInt(limit);

  const medicines = await Medicine.find()
    .populate("category", "name")
    .populate("brand", "name")
    .limit(parseInt(limit))
    .skip(skip)
    .sort({ createdAt: -1 });

  const totalMedicines = await Medicine.countDocuments();

  return successResponse(res, 200, "Medicines fetched successfully", {
    medicines,
    currentPage: parseInt(page),
    totalPages: Math.ceil(totalMedicines / parseInt(limit)),
    totalMedicines,
  });
});

module.exports = {
  addMedicine,
  updateMedicine,
  deleteMedicine,
  updateStock,
  updatePrice,
  getExpiringMedicines,
  getAllMedicines,
};
