const express = require("express");
const router = express.Router();
const {
  addMedicine,
  updateMedicine,
  deleteMedicine,
  updateStock,
  updatePrice,
  getExpiringMedicines,
  getAllMedicines,
} = require("../controllers/adminMedicineController");
const { protect, admin } = require("../middleware/auth");
const {
  medicineValidator,
  idValidator,
  handleValidationErrors,
} = require("../utils/validators");

// All admin routes require authentication and admin role
router.use(protect, admin);

router.get("/", getAllMedicines);
router.get("/expiring", getExpiringMedicines);
router.post("/", medicineValidator, handleValidationErrors, addMedicine);
router.put("/:id", idValidator, handleValidationErrors, updateMedicine);
router.delete("/:id", idValidator, handleValidationErrors, deleteMedicine);
router.put("/:id/stock", idValidator, handleValidationErrors, updateStock);
router.put("/:id/price", idValidator, handleValidationErrors, updatePrice);

module.exports = router;
