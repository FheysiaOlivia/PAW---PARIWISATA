const Review = require("../models/Review");

exports.getReviewsByDestination = async (req, res) => {
  try {
    const { destinationId } = req.params;
    const reviews = await Review.find({ destinationId: String(destinationId) })
      .populate("user", "name avatar")
      .sort({ createdAt: -1 });

    const ratingSummary = await Review.aggregate([
      { $match: { destinationId: String(destinationId) } },
      {
        $group: {
          _id: null,
          averageRating: { $avg: "$rating" },
          totalReviews: { $sum: 1 },
          oneStar: { $sum: { $cond: [{ $eq: ["$rating", 1] }, 1, 0] } },
          twoStars: { $sum: { $cond: [{ $eq: ["$rating", 2] }, 1, 0] } },
          threeStars: { $sum: { $cond: [{ $eq: ["$rating", 3] }, 1, 0] } },
          fourStars: { $sum: { $cond: [{ $eq: ["$rating", 4] }, 1, 0] } },
          fiveStars: { $sum: { $cond: [{ $eq: ["$rating", 5] }, 1, 0] } },
        },
      },
    ]);

    const summary = ratingSummary[0]
      ? {
          averageRating: Number(ratingSummary[0].averageRating.toFixed(1)),
          totalReviews: ratingSummary[0].totalReviews,
          distribution: {
            1: ratingSummary[0].oneStar,
            2: ratingSummary[0].twoStars,
            3: ratingSummary[0].threeStars,
            4: ratingSummary[0].fourStars,
            5: ratingSummary[0].fiveStars,
          },
        }
      : {
          averageRating: 0,
          totalReviews: 0,
          distribution: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 },
        };

    res.status(200).json({ success: true, data: reviews, summary });
  } catch (error) {
    res
      .status(500)
      .json({
        success: false,
        message: "Gagal mengambil ulasan",
        error: error.message,
      });
  }
};

exports.getMyReview = async (req, res) => {
  try {
    const review = await Review.findOne({
      user: req.user._id,
      destinationId: String(req.params.destinationId),
    }).populate("user", "name avatar");

    res.status(200).json({ success: true, data: review });
  } catch (error) {
    res
      .status(500)
      .json({
        success: false,
        message: "Gagal mengambil ulasan Anda",
        error: error.message,
      });
  }
};

exports.createOrUpdateReview = async (req, res) => {
  try {
    const { destinationId, destinationName, rating, comment } = req.body;
    const numericRating = Number(rating);

    if (!destinationId || !destinationName || !comment) {
      return res.status(400).json({
        success: false,
        message: "Destinasi, rating, dan komentar wajib diisi",
      });
    }

    if (
      !Number.isInteger(numericRating) ||
      numericRating < 1 ||
      numericRating > 5
    ) {
      return res
        .status(400)
        .json({
          success: false,
          message: "Rating harus berupa angka 1 sampai 5",
        });
    }

    const review = await Review.findOneAndUpdate(
      { user: req.user._id, destinationId: String(destinationId) },
      {
        $set: {
          destinationName: destinationName.trim(),
          rating: numericRating,
          comment: comment.trim(),
        },
        $setOnInsert: {
          user: req.user._id,
          destinationId: String(destinationId),
        },
      },
      {
        new: true,
        upsert: true,
        runValidators: true,
        setDefaultsOnInsert: true,
      },
    ).populate("user", "name avatar");

    res.status(200).json({
      success: true,
      message: "Ulasan berhasil disimpan",
      data: review,
    });
  } catch (error) {
    res
      .status(400)
      .json({
        success: false,
        message: "Gagal menyimpan ulasan",
        error: error.message,
      });
  }
};

exports.deleteReview = async (req, res) => {
  try {
    const review = await Review.findOne({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!review) {
      return res
        .status(404)
        .json({
          success: false,
          message: "Ulasan tidak ditemukan atau bukan milik Anda",
        });
    }

    await review.deleteOne();
    res.status(200).json({ success: true, message: "Ulasan berhasil dihapus" });
  } catch (error) {
    res
      .status(500)
      .json({
        success: false,
        message: "Gagal menghapus ulasan",
        error: error.message,
      });
  }
};
