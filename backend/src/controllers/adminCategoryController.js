const asyncHandler = require("express-async-handler");
const Category = require("../models/Category");
const Medicine = require("../models/Medicine");
const {
  successResponse,
  errorResponse,
} = require("../utils/responseFormatter");

// @desc    Add new category
// @route   POST /api/admin/categories
// @access  Private/Admin
const addCategory = asyncHandler(async (req, res) => {
  const { name, description, imageUrl } = req.body;

  const category = await Category.create({
    name,
    description,
    imageUrl,
  });

  return successResponse(res, 201, "Category added successfully", category);
});

// @desc    Update category
// @route   PUT /api/admin/categories/:id
// @access  Private/Admin
const updateCategory = asyncHandler(async (req, res) => {
  const category = await Category.findById(req.params.id);

  if (!category) {
    return errorResponse(res, 404, "Category not found");
  }

  const updatedCategory = await Category.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true, runValidators: true }
  );

  return successResponse(
    res,
    200,
    "Category updated successfully",
    updatedCategory
  );
});

// @desc    Delete category
// @route   DELETE /api/admin/categories/:id
// @access  Private/Admin
const deleteCategory = asyncHandler(async (req, res) => {
  const category = await Category.findById(req.params.id);

  if (!category) {
    return errorResponse(res, 404, "Category not found");
  }

  // Check if any medicines are using this category
  const medicinesCount = await Medicine.countDocuments({
    category: req.params.id,
  });

  if (medicinesCount > 0) {
    return errorResponse(
      res,
      400,
      `Cannot delete category. ${medicinesCount} medicine(s) are using this category.`
    );
  }

  await category.deleteOne();

  return successResponse(res, 200, "Category deleted successfully", null);
});

// @desc    Get all categories with stats
// @route   GET /api/admin/categories
// @access  Private/Admin
const getAllCategories = asyncHandler(async (req, res) => {
  const categories = await Category.find();

  // Get medicine count for each category
  const categoriesWithStats = await Promise.all(
    categories.map(async (category) => {
      const medicineCount = await Medicine.countDocuments({
        category: category._id,
      });
      return {
        ...category.toObject(),
        medicineCount,
      };
    })
  );

  return successResponse(
    res,
    200,
    "Categories fetched successfully",
    categoriesWithStats
  );
});

module.exports = {
  addCategory,
  updateCategory,
  deleteCategory,
  getAllCategories,
};
