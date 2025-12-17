const express = require("express");
const router = express.Router();
const {
  searchMedicines,
  getMedicineById,
  getCategories,
  getBrands,
} = require("../controllers/medicineController");
const { idValidator, handleValidationErrors } = require("../utils/validators");

// Public routes
router.get("/", searchMedicines);
router.get("/categories", getCategories);
router.get("/brands", getBrands);
router.get("/:id", idValidator, handleValidationErrors, getMedicineById);

module.exports = router;
