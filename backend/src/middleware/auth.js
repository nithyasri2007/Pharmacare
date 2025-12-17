const jwt = require("jsonwebtoken");
const asyncHandler = require("express-async-handler");
const User = require("../models/User");
const { errorResponse } = require("../utils/responseFormatter");

// Protect routes - verify JWT token
const protect = asyncHandler(async (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    try {
      // Get token from header
      token = req.headers.authorization.split(" ")[1];

      // Verify token
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // Get user from token
      req.user = await User.findById(decoded.id).select("-password");

      if (!req.user) {
        return errorResponse(res, 401, "User not found");
      }

      if (req.user.status === "inactive") {
        return errorResponse(res, 401, "Account is inactive");
      }

      next();
    } catch (error) {
      console.error(error);
      return errorResponse(res, 401, "Not authorized, invalid token");
    }
  }

  if (!token) {
    return errorResponse(res, 401, "Not authorized, no token");
  }
});

// Admin authorization
const admin = (req, res, next) => {
  if (req.user && req.user.role === "admin") {
    next();
  } else {
    return errorResponse(res, 403, "Access denied. Admin privileges required.");
  }
};

// Customer authorization
const customer = (req, res, next) => {
  if (req.user && req.user.role === "customer") {
    next();
  } else {
    return errorResponse(
      res,
      403,
      "Access denied. Customer privileges required."
    );
  }
};

module.exports = { protect, admin, customer };
