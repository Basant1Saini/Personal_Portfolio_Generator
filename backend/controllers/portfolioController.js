const Portfolio = require('../models/Portfolio');
const Project = require('../models/Project');

// Get all portfolios
const getPortfolios = async (req, res) => {
  try {
    const portfolios = await Portfolio.find({ isPublic: true })
      .populate('user', 'name avatar')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: portfolios.length,
      data: portfolios
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

// Get user's portfolios
const getUserPortfolios = async (req, res) => {
  try {
    const portfolios = await Portfolio.find({ user: req.user.id })
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: portfolios.length,
      data: portfolios
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

// Get single portfolio
const getPortfolio = async (req, res) => {
  try {
    const portfolio = await Portfolio.findById(req.params.id)
      .populate('user', 'name avatar bio socialLinks');

    if (!portfolio) {
      return res.status(404).json({ message: 'Portfolio not found' });
    }

    // Increment views
    portfolio.views += 1;
    await portfolio.save();

    // Get projects
    const projects = await Project.find({ portfolio: portfolio._id })
      .sort({ order: 1, createdAt: -1 });

    res.json({
      success: true,
      data: { ...portfolio.toObject(), projects }
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

// Create portfolio
const createPortfolio = async (req, res) => {
  try {
    const portfolioData = {
      ...req.body,
      user: req.user.id
    };

    const portfolio = await Portfolio.create(portfolioData);

    res.status(201).json({
      success: true,
      data: portfolio
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

// Update portfolio
const updatePortfolio = async (req, res) => {
  try {
    let portfolio = await Portfolio.findById(req.params.id);

    if (!portfolio) {
      return res.status(404).json({ message: 'Portfolio not found' });
    }

    // Check ownership
    if (portfolio.user.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    portfolio = await Portfolio.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    res.json({
      success: true,
      data: portfolio
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

// Delete portfolio
const deletePortfolio = async (req, res) => {
  try {
    const portfolio = await Portfolio.findById(req.params.id);

    if (!portfolio) {
      return res.status(404).json({ message: 'Portfolio not found' });
    }

    // Check ownership
    if (portfolio.user.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    await Portfolio.findByIdAndDelete(req.params.id);
    await Project.deleteMany({ portfolio: req.params.id });

    res.json({
      success: true,
      message: 'Portfolio deleted'
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  getPortfolios,
  getUserPortfolios,
  getPortfolio,
  createPortfolio,
  updatePortfolio,
  deletePortfolio
};