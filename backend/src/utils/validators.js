const { validationResult } = require("express-validator");
const { body, param, query } = require("express-validator");

// Validation Error Handler
const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: "Validation failed",
      errors: errors.array(),
    });
  }
  next();
};

// User Registration Validation
const registerValidator = [
  body("name")
    .trim()
    .notEmpty()
    .withMessage("Name is required")
    .isLength({ min: 2 })
    .withMessage("Name must be at least 2 characters"),
  body("email")
    .trim()
    .notEmpty()
    .withMessage("Email is required")
    .isEmail()
    .withMessage("Please provide a valid email"),
  body("password")
    .notEmpty()
    .withMessage("Password is required")
    .isLength({ min: 6 })
    .withMessage("Password must be at least 6 characters"),
  body("phone")
    .trim()
    .notEmpty()
    .withMessage("Phone is required")
    .matches(/^[0-9]{10}$/)
    .withMessage("Phone must be a valid 10-digit number"),
  body("address").optional().trim(),
];

// Login Validation
const loginValidator = [
  body("email")
    .trim()
    .notEmpty()
    .withMessage("Email is required")
    .isEmail()
    .withMessage("Please provide a valid email"),
  body("password").notEmpty().withMessage("Password is required"),
];

// Medicine Validation
const medicineValidator = [
  body("name").trim().notEmpty().withMessage("Medicine name is required"),
  body("description").optional().trim(),
  body("category")
    .notEmpty()
    .withMessage("Category is required")
    .isMongoId()
    .withMessage("Invalid category ID"),
  body("brand")
    .notEmpty()
    .withMessage("Brand is required")
    .isMongoId()
    .withMessage("Invalid brand ID"),
  body("price")
    .notEmpty()
    .withMessage("Price is required")
    .isFloat({ min: 0 })
    .withMessage("Price must be a positive number"),
  body("stock")
    .notEmpty()
    .withMessage("Stock is required")
    .isInt({ min: 0 })
    .withMessage("Stock must be a non-negative integer"),
  body("expiryDate")
    .notEmpty()
    .withMessage("Expiry date is required")
    .isISO8601()
    .withMessage("Invalid date format"),
  body("manufacturer").optional().trim(),
  body("dosage").optional().trim(),
  body("sideEffects").optional().trim(),
  body("imageUrl").optional().trim().isURL().withMessage("Invalid URL"),
];

// Category Validation
const categoryValidator = [
  body("name").trim().notEmpty().withMessage("Category name is required"),
  body("description").optional().trim(),
  body("imageUrl").optional().trim().isURL().withMessage("Invalid URL"),
];

// Brand Validation
const brandValidator = [
  body("name").trim().notEmpty().withMessage("Brand name is required"),
  body("description").optional().trim(),
  body("manufacturer").optional().trim(),
  body("country").optional().trim(),
  body("imageUrl").optional().trim().isURL().withMessage("Invalid URL"),
];

// Cart Item Validation
const cartItemValidator = [
  body("medicineId")
    .notEmpty()
    .withMessage("Medicine ID is required")
    .isMongoId()
    .withMessage("Invalid medicine ID"),
  body("quantity")
    .notEmpty()
    .withMessage("Quantity is required")
    .isInt({ min: 1 })
    .withMessage("Quantity must be at least 1"),
];

// Order Validation
const orderValidator = [
  body("shippingAddress")
    .trim()
    .notEmpty()
    .withMessage("Shipping address is required"),
  body("paymentMethod")
    .notEmpty()
    .withMessage("Payment method is required")
    .isIn(["cash", "card", "upi", "wallet"])
    .withMessage("Invalid payment method"),
];

// ID Parameter Validation
const idValidator = [param("id").isMongoId().withMessage("Invalid ID format")];

module.exports = {
  handleValidationErrors,
  registerValidator,
  loginValidator,
  medicineValidator,
  categoryValidator,
  brandValidator,
  cartItemValidator,
  orderValidator,
  idValidator,
};
