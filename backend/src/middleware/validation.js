const { body } = require('express-validator');

const studentValidation = [
  body('name')
    .trim()
    .notEmpty()
    .withMessage('Name is required')
    .isLength({ min: 2 })
    .withMessage('Name must be at least 2 characters long'),

  body('subjects')
    .isArray({ min: 1 })
    .withMessage('Subjects must be a non-empty array'),

  body('subjects.*.subject')
    .trim()
    .notEmpty()
    .withMessage('Subject name is required'),

  body('subjects.*.score')
    .isInt({ min: 0, max: 100 })
    .withMessage('Score must be a number between 0 and 100'),
];

module.exports = studentValidation;
