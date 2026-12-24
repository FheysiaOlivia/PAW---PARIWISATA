const mongoose = require("mongoose");
const wishlistSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    destinationId: {
      type: String,
      required: [true, "ID destinasi wajib diisi"],
      trim: true,
    },
    destination: {
      name: { type: String, required: true, trim: true },
      category: { type: String, default: "Wisata" },
      location: { type: String, default: "Palembang" },
      image: { type: String, default: "" },
      description: { type: String, default: "" },
    },
  },
  { timestamps: true },
);

wishlistSchema.index({ user: 1, destinationId: 1 }, { unique: true });

module.exports = mongoose.model("Wishlist", wishlistSchema);
