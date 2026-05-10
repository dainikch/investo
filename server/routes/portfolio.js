const express = require("express");
const router = express.Router();
const {
  addToPortfolio,
  getPortfolio
} = require("../controllers/portfolioController");

// POST: Add to portfolio
router.post("/add", addToPortfolio);

// GET: Get user's portfolio
router.get("/:userId", getPortfolio);

module.exports = router;
