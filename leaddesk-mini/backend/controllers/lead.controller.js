import { Lead } from '../models/Lead.model.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { ApiError } from '../utils/ApiError.js';
import { ApiResponse } from '../utils/ApiResponse.js';

// @route   POST /api/leads
// @access  Public
export const createLead = asyncHandler(async (req, res) => {
  const { name, email, budget, message } = req.body;

  const lead = await Lead.create({ name, email, budget, message });

  res.status(201).json(new ApiResponse(201, lead, 'Lead submitted successfully'));
});

// @route   GET /api/leads
// @access  Private
export const getLeads = asyncHandler(async (req, res) => {
  const { page = 1, limit = 10, status, search } = req.query;

  const filter = {};
  if (status) filter.status = status;
  if (search) {
    filter.$or = [
      { name: { $regex: search, $options: 'i' } },
      { email: { $regex: search, $options: 'i' } },
    ];
  }

  const skip = (page - 1) * limit;

  const [leads, total] = await Promise.all([
    Lead.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit),
    Lead.countDocuments(filter),
  ]);

  res.status(200).json(
    new ApiResponse(
      200,
      {
        leads,
        pagination: {
          total,
          page: Number(page),
          limit: Number(limit),
          totalPages: Math.ceil(total / limit),
        },
      },
      'Leads fetched successfully'
    )
  );
});

// @route   GET /api/leads/:id
// @access  Private
export const getLeadById = asyncHandler(async (req, res) => {
  const lead = await Lead.findById(req.params.id);
  if (!lead) throw new ApiError(404, 'Lead not found');
  res.status(200).json(new ApiResponse(200, lead, 'Lead fetched successfully'));
});

// @route   PUT /api/leads/:id
// @access  Private
export const updateLeadStatus = asyncHandler(async (req, res) => {
  const { status } = req.body;

  const lead = await Lead.findByIdAndUpdate(
    req.params.id,
    { status },
    { new: true, runValidators: true }
  );

  if (!lead) throw new ApiError(404, 'Lead not found');

  res.status(200).json(new ApiResponse(200, lead, 'Lead status updated'));
});

// @route   DELETE /api/leads/:id
// @access  Private
export const deleteLead = asyncHandler(async (req, res) => {
  const lead = await Lead.findByIdAndDelete(req.params.id);
  if (!lead) throw new ApiError(404, 'Lead not found');
  res.status(200).json(new ApiResponse(200, null, 'Lead deleted successfully'));
});
