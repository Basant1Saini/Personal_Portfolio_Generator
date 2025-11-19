const express = require('express');
const {
  getPortfolios,
  getUserPortfolios,
  getPortfolio,
  createPortfolio,
  updatePortfolio,
  deletePortfolio
} = require('../controllers/portfolioController');
const auth = require('../middleware/auth');

const router = express.Router();

// Public routes
router.get('/', getPortfolios);
router.get('/:id', getPortfolio);

// Protected routes
router.get('/user/me', auth, getUserPortfolios);
router.post('/', auth, createPortfolio);
router.put('/:id', auth, updatePortfolio);
router.delete('/:id', auth, deletePortfolio);

module.exports = router;