const Wishlist = require("../models/Wishlist");

exports.getWishlist = async (req, res) => {
  try {
    const wishlist = await Wishlist.find({ user: req.user._id }).sort({
      createdAt: -1,
    });

    res.status(200).json({
      success: true,
      count: wishlist.length,
      data: wishlist,
    });
  } catch (error) {
    res
      .status(500)
      .json({
        success: false,
        message: "Gagal mengambil wishlist",
        error: error.message,
      });
  }
};

exports.addWishlist = async (req, res) => {
  try {
    const { destinationId, destination } = req.body;

    if (!destinationId || !destination?.name) {
      return res.status(400).json({
        success: false,
        message: "ID dan nama destinasi wajib dikirim",
      });
    }

    const savedDestination = {
      name: destination.name,
      category: destination.category || "Wisata",
      location: destination.location || "Palembang",
      image: destination.image || "",
      description: destination.description || "",
    };

    const wishlistItem = await Wishlist.findOneAndUpdate(
      { user: req.user._id, destinationId: String(destinationId) },
      {
        $setOnInsert: {
          user: req.user._id,
          destinationId: String(destinationId),
          destination: savedDestination,
        },
      },
      {
        new: true,
        upsert: true,
        runValidators: true,
        setDefaultsOnInsert: true,
      },
    );

    res.status(200).json({
      success: true,
      message: "Destinasi berhasil disimpan ke wishlist",
      data: wishlistItem,
    });
  } catch (error) {
    res
      .status(400)
      .json({
        success: false,
        message: "Gagal menyimpan wishlist",
        error: error.message,
      });
  }
};

exports.removeWishlist = async (req, res) => {
  try {
    const deletedItem = await Wishlist.findOneAndDelete({
      user: req.user._id,
      destinationId: String(req.params.destinationId),
    });

    if (!deletedItem) {
      return res
        .status(404)
        .json({
          success: false,
          message: "Destinasi tidak ditemukan di wishlist",
        });
    }

    res
      .status(200)
      .json({
        success: true,
        message: "Destinasi berhasil dihapus dari wishlist",
      });
  } catch (error) {
    res
      .status(500)
      .json({
        success: false,
        message: "Gagal menghapus wishlist",
        error: error.message,
      });
  }
};
