const express = require("express");
const router = express.Router();
const {
  getAllCustomers,
  getCustomerById,
  updateCustomerStatus,
  getCustomerOrders,
} = require("../controllers/adminCustomerController");
const { protect, admin } = require("../middleware/auth");
const { idValidator, handleValidationErrors } = require("../utils/validators");

// All admin routes require authentication and admin role
router.use(protect, admin);

router.get("/", getAllCustomers);
router.get("/:id", idValidator, handleValidationErrors, getCustomerById);
router.put(
  "/:id/status",
  idValidator,
  handleValidationErrors,
  updateCustomerStatus
);
router.get(
  "/:id/orders",
  idValidator,
  handleValidationErrors,
  getCustomerOrders
);

module.exports = router;
