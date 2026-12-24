const express = require("express");
const { protect } = require("../middleware/authMiddleware");
const {
  getReviewsByDestination,
  getMyReview,
  createOrUpdateReview,
  deleteReview,
} = require("../controllers/reviewController");

const router = express.Router();
router.get("/mine/:destinationId", protect, getMyReview);
router.get("/:destinationId", getReviewsByDestination);
router.post("/", protect, createOrUpdateReview);
router.delete("/:id", protect, deleteReview);

module.exports = router;
