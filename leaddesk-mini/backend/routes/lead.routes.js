import { Router } from 'express';
import {
  createLead,
  getLeads,
  getLeadById,
  updateLeadStatus,
  deleteLead,
} from '../controllers/lead.controller.js';
import {
  createLeadValidator,
  updateLeadStatusValidator,
  leadIdValidator,
  getLeadsQueryValidator,
} from '../validators/lead.validator.js';
import { handleValidationErrors } from '../middleware/error.middleware.js';
import { protect } from '../middleware/auth.middleware.js';
import { leadSubmissionLimiter } from '../middleware/rateLimiter.middleware.js';

const router = Router();

router.post('/', leadSubmissionLimiter, createLeadValidator, handleValidationErrors, createLead);

router.get('/', protect, getLeadsQueryValidator, handleValidationErrors, getLeads);
router.get('/:id', protect, leadIdValidator, handleValidationErrors, getLeadById);
router.put('/:id', protect, updateLeadStatusValidator, handleValidationErrors, updateLeadStatus);
router.delete('/:id', protect, leadIdValidator, handleValidationErrors, deleteLead);

export default router;
