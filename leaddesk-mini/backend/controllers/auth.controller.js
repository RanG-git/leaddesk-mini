import jwt from 'jsonwebtoken';
import { Admin } from '../models/Admin.model.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { ApiError } from '../utils/ApiError.js';
import { ApiResponse } from '../utils/ApiResponse.js';
import { env } from '../config/env.js';

const signToken = (adminId) =>
  jwt.sign({ id: adminId }, env.jwtSecret, { expiresIn: env.jwtExpiresIn });

// @route   POST /api/auth/login
// @access  Public
export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const admin = await Admin.findOne({ email: email.toLowerCase() }).select('+password');

  if (!admin || !(await admin.comparePassword(password))) {
    throw new ApiError(401, 'Invalid email or password');
  }

  const token = signToken(admin._id);

  res
    .status(200)
    .json(new ApiResponse(200, { token, email: admin.email }, 'Login successful'));
});

// @route   GET /api/auth/me
// @access  Private
export const getCurrentAdmin = asyncHandler(async (req, res) => {
  res.status(200).json(new ApiResponse(200, req.admin, 'Current admin fetched'));
});

// @route   POST /api/auth/logout
// @access  Private
export const logout = asyncHandler(async (req, res) => {
  res.status(200).json(new ApiResponse(200, null, 'Logged out successfully'));
});
