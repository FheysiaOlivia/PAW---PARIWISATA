const express = require("express");
const { protect } = require("../middleware/authMiddleware");
const {
  getWishlist,
  addWishlist,
  removeWishlist,
} = require("../controllers/wishlistController");

const router = express.Router();

router.use(protect);
router.route("/").get(getWishlist).post(addWishlist);
router.delete("/:destinationId", removeWishlist);

module.exports = router;
