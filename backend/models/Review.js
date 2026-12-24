const mongoose = require("mongoose");
const reviewSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    destinationId: {
      type: String,
      required: [true, "ID destinasi wajib diisi"],
      trim: true,
    },
    destinationName: {
      type: String,
      required: [true, "Nama destinasi wajib diisi"],
      trim: true,
    },
    rating: {
      type: Number,
      required: [true, "Rating wajib dipilih"],
      min: [1, "Rating minimal 1 bintang"],
      max: [5, "Rating maksimal 5 bintang"],
    },
    comment: {
      type: String,
      required: [true, "Ulasan wajib diisi"],
      trim: true,
      minlength: [5, "Ulasan minimal 5 karakter"],
      maxlength: [1000, "Ulasan maksimal 1000 karakter"],
    },
  },
  { timestamps: true },
);

reviewSchema.index({ user: 1, destinationId: 1 }, { unique: true });
reviewSchema.index({ destinationId: 1, createdAt: -1 });

module.exports = mongoose.model("Review", reviewSchema);
