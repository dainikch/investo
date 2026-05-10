const express = require("express");
const router = express.Router();
const {
  addToWatchlist,
  getWatchlist,
  deleteFromWatchlist, // ✅ import the controller
} = require("../controllers/watchlistController");

// Existing routes
router.post("/add", addToWatchlist);
router.get("/:userId", getWatchlist);

// ✅ Add this DELETE route
router.delete("/delete/:id", deleteFromWatchlist);

module.exports = router;
