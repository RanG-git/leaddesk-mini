import { Lead } from '../models/Lead.model.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { ApiResponse } from '../utils/ApiResponse.js';

// @route   GET /api/dashboard
// @access  Private
export const getDashboardStats = asyncHandler(async (req, res) => {
  const [total, newCount, contactedCount, closedCount, recentLeads] = await Promise.all([
    Lead.countDocuments(),
    Lead.countDocuments({ status: 'New' }),
    Lead.countDocuments({ status: 'Contacted' }),
    Lead.countDocuments({ status: 'Closed' }),
    Lead.find().sort({ createdAt: -1 }).limit(5),
  ]);

  res.status(200).json(
    new ApiResponse(
      200,
      {
        stats: {
          total,
          new: newCount,
          contacted: contactedCount,
          closed: closedCount,
        },
        recentLeads,
      },
      'Dashboard stats fetched successfully'
    )
  );
});
