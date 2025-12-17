const asyncHandler = require("express-async-handler");
const User = require("../models/User");
const { generateToken } = require("../config/jwt");
const {
  successResponse,
  errorResponse,
} = require("../utils/responseFormatter");

// @desc    Register a new user
// @route   POST /api/auth/register
// @access  Public
const register = asyncHandler(async (req, res) => {
  const { name, email, password, phone, address } = req.body;

  // Check if user already exists
  const userExists = await User.findOne({ email });

  if (userExists) {
    return errorResponse(res, 400, "User already exists with this email");
  }

  // Create user
  const user = await User.create({
    name,
    email,
    password,
    phone,
    address,
    role: "customer",
  });

  if (user) {
    const token = generateToken(user._id, user.role);

    return successResponse(res, 201, "User registered successfully", {
      _id: user._id,
      name: user.name,
      email: user.email,
      phone: user.phone,
      address: user.address,
      role: user.role,
      token,
    });
  } else {
    return errorResponse(res, 400, "Invalid user data");
  }
});

// @desc    Authenticate a user
// @route   POST /api/auth/login
// @access  Public
const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  // Check for user
  const user = await User.findOne({ email }).select("+password");

  if (!user) {
    return errorResponse(res, 401, "Invalid email or password");
  }

  // Check if account is active
  if (user.status === "inactive") {
    return errorResponse(
      res,
      401,
      "Account is inactive. Please contact admin."
    );
  }

  // Check password
  const isMatch = await user.comparePassword(password);

  if (!isMatch) {
    return errorResponse(res, 401, "Invalid email or password");
  }

  const token = generateToken(user._id, user.role);

  return successResponse(res, 200, "Login successful", {
    _id: user._id,
    name: user.name,
    email: user.email,
    phone: user.phone,
    address: user.address,
    role: user.role,
    token,
  });
});

// @desc    Get user profile
// @route   GET /api/auth/profile
// @access  Private
const getProfile = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);

  if (user) {
    return successResponse(res, 200, "Profile fetched successfully", {
      _id: user._id,
      name: user.name,
      email: user.email,
      phone: user.phone,
      address: user.address,
      role: user.role,
    });
  } else {
    return errorResponse(res, 404, "User not found");
  }
});

// @desc    Update user profile
// @route   PUT /api/auth/profile
// @access  Private
const updateProfile = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);

  if (user) {
    user.name = req.body.name || user.name;
    user.phone = req.body.phone || user.phone;
    user.address = req.body.address || user.address;

    // Only update password if provided
    if (req.body.password) {
      user.password = req.body.password;
    }

    const updatedUser = await user.save();

    return successResponse(res, 200, "Profile updated successfully", {
      _id: updatedUser._id,
      name: updatedUser.name,
      email: updatedUser.email,
      phone: updatedUser.phone,
      address: updatedUser.address,
      role: updatedUser.role,
    });
  } else {
    return errorResponse(res, 404, "User not found");
  }
});

module.exports = {
  register,
  login,
  getProfile,
  updateProfile,
};
