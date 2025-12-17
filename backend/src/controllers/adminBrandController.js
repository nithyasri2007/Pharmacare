const asyncHandler = require("express-async-handler");
const Brand = require("../models/Brand");
const Medicine = require("../models/Medicine");
const {
  successResponse,
  errorResponse,
} = require("../utils/responseFormatter");

// @desc    Add new brand
// @route   POST /api/admin/brands
// @access  Private/Admin
const addBrand = asyncHandler(async (req, res) => {
  const { name, description, manufacturer, country, imageUrl } = req.body;

  const brand = await Brand.create({
    name,
    description,
    manufacturer,
    country,
    imageUrl,
  });

  return successResponse(res, 201, "Brand added successfully", brand);
});

// @desc    Update brand
// @route   PUT /api/admin/brands/:id
// @access  Private/Admin
const updateBrand = asyncHandler(async (req, res) => {
  const brand = await Brand.findById(req.params.id);

  if (!brand) {
    return errorResponse(res, 404, "Brand not found");
  }

  const updatedBrand = await Brand.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });

  return successResponse(res, 200, "Brand updated successfully", updatedBrand);
});

// @desc    Delete brand
// @route   DELETE /api/admin/brands/:id
// @access  Private/Admin
const deleteBrand = asyncHandler(async (req, res) => {
  const brand = await Brand.findById(req.params.id);

  if (!brand) {
    return errorResponse(res, 404, "Brand not found");
  }

  // Check if any medicines are using this brand
  const medicinesCount = await Medicine.countDocuments({
    brand: req.params.id,
  });

  if (medicinesCount > 0) {
    return errorResponse(
      res,
      400,
      `Cannot delete brand. ${medicinesCount} medicine(s) are using this brand.`
    );
  }

  await brand.deleteOne();

  return successResponse(res, 200, "Brand deleted successfully", null);
});

// @desc    Get all brands with stats
// @route   GET /api/admin/brands
// @access  Private/Admin
const getAllBrands = asyncHandler(async (req, res) => {
  const brands = await Brand.find();

  // Get medicine count for each brand
  const brandsWithStats = await Promise.all(
    brands.map(async (brand) => {
      const medicineCount = await Medicine.countDocuments({ brand: brand._id });
      return {
        ...brand.toObject(),
        medicineCount,
      };
    })
  );

  return successResponse(
    res,
    200,
    "Brands fetched successfully",
    brandsWithStats
  );
});

module.exports = {
  addBrand,
  updateBrand,
  deleteBrand,
  getAllBrands,
};
