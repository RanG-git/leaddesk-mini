import { Router } from 'express';
import { login, getCurrentAdmin, logout } from '../controllers/auth.controller.js';
import { loginValidator } from '../validators/auth.validator.js';
import { handleValidationErrors } from '../middleware/error.middleware.js';
import { protect } from '../middleware/auth.middleware.js';
import { loginLimiter } from '../middleware/rateLimiter.middleware.js';

const router = Router();

router.post('/login', loginLimiter, loginValidator, handleValidationErrors, login);
router.get('/me', protect, getCurrentAdmin);
router.post('/logout', protect, logout);

export default router;
