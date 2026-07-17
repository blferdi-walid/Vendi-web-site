// ...existing code...
const { body } = require('express-validator');

const validateProduct = () => {
  return [
    body('name')
      .notEmpty().withMessage('name is required')
      .isLength({ min: 2 }).withMessage('minimum length is 2'),
    body('price')
      .notEmpty().withMessage('price is required')
      .isFloat({ gt: 0 }).withMessage('price must be a number greater than 0')
  ]
}

module.exports = { validateProduct }