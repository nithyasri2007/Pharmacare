const express = require("express");
const router = express.Router();
const {
  addBrand,
  updateBrand,
  deleteBrand,
  getAllBrands,
} = require("../controllers/adminBrandController");
const { protect, admin } = require("../middleware/auth");
const {
  brandValidator,
  idValidator,
  handleValidationErrors,
} = require("../utils/validators");

// All admin routes require authentication and admin role
router.use(protect, admin);

router.get("/", getAllBrands);
router.post("/", brandValidator, handleValidationErrors, addBrand);
router.put("/:id", idValidator, handleValidationErrors, updateBrand);
router.delete("/:id", idValidator, handleValidationErrors, deleteBrand);

module.exports = router;
