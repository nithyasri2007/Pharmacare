const { errorResponse } = require("../utils/responseFormatter");

// Error handler middleware
const errorHandler = (err, req, res, next) => {
  console.error(err.stack);

  // Mongoose duplicate key error
  if (err.code === 11000) {
    const field = Object.keys(err.keyValue)[0];
    return errorResponse(
      res,
      400,
      `${field} already exists. Please use a different ${field}.`
    );
  }

  // Mongoose validation error
  if (err.name === "ValidationError") {
    const errors = Object.values(err.errors).map((e) => e.message);
    return errorResponse(res, 400, "Validation failed", errors);
  }

  // Mongoose cast error
  if (err.name === "CastError") {
    return errorResponse(res, 400, "Invalid ID format");
  }

  // JWT errors
  if (err.name === "JsonWebTokenError") {
    return errorResponse(res, 401, "Invalid token");
  }

  if (err.name === "TokenExpiredError") {
    return errorResponse(res, 401, "Token expired");
  }

  // Default error
  return errorResponse(
    res,
    err.statusCode || 500,
    err.message || "Server Error"
  );
};

// Not found handler
const notFound = (req, res, next) => {
  return errorResponse(res, 404, `Route ${req.originalUrl} not found`);
};

module.exports = { errorHandler, notFound };
