const express = require("express");
const router = express.Router();
const {
  addCategory,
  updateCategory,
  deleteCategory,
  getAllCategories,
} = require("../controllers/adminCategoryController");
const { protect, admin } = require("../middleware/auth");
const {
  categoryValidator,
  idValidator,
  handleValidationErrors,
} = require("../utils/validators");

// All admin routes require authentication and admin role
router.use(protect, admin);

router.get("/", getAllCategories);
router.post("/", categoryValidator, handleValidationErrors, addCategory);
router.put("/:id", idValidator, handleValidationErrors, updateCategory);
router.delete("/:id", idValidator, handleValidationErrors, deleteCategory);

module.exports = router;
