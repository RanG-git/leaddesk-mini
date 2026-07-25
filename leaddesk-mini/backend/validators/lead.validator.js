import { body, param, query } from 'express-validator';

export const createLeadValidator = [
  body('name')
    .trim()
    .notEmpty().withMessage('Name is required')
    .isLength({ max: 100 }).withMessage('Name is too long'),
  body('email')
    .trim()
    .notEmpty().withMessage('Email is required')
    .isEmail().withMessage('Please provide a valid email'),
  body('budget')
    .notEmpty().withMessage('Budget range is required')
    .isIn(['<$1k', '$1k-$5k', '$5k-$10k', '$10k+'])
    .withMessage('Please select a valid budget range'),
  body('message')
    .trim()
    .notEmpty().withMessage('Message is required')
    .isLength({ min: 10, max: 1000 })
    .withMessage('Message must be between 10 and 1000 characters'),
];

export const updateLeadStatusValidator = [
  param('id').isMongoId().withMessage('Invalid lead id'),
  body('status')
    .notEmpty().withMessage('Status is required')
    .isIn(['New', 'Contacted', 'Closed'])
    .withMessage('Status must be New, Contacted, or Closed'),
];

export const leadIdValidator = [
  param('id').isMongoId().withMessage('Invalid lead id'),
];

export const getLeadsQueryValidator = [
  query('page').optional().isInt({ min: 1 }).toInt(),
  query('limit').optional().isInt({ min: 1, max: 100 }).toInt(),
  query('status').optional().isIn(['New', 'Contacted', 'Closed']),
  query('search').optional().trim().isLength({ max: 100 }),
];
