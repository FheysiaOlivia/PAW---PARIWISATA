const express = require("express");
const jwt = require("jsonwebtoken");
const multer = require("multer");
const path = require("path");
const User = require("../models/User");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "7d" });
};

// Pengaturan penyimpanan foto
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, "../uploads"));
  },
  filename: (req, file, cb) => {
    const uniqueName =
      "profile-" +
      Date.now() +
      "-" +
      Math.round(Math.random() * 1e9) +
      path.extname(file.originalname).toLowerCase();

    cb(null, uniqueName);
  },
});

// Validasi jenis file
const fileFilter = (req, file, cb) => {
  const allowedTypes = ["image/jpeg", "image/png", "image/jpg", "image/webp"];

  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error("Format foto harus JPG, JPEG, PNG, atau WEBP."));
  }
};

const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024,
  },
});

// REGISTER
router.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: "Semua field wajib diisi" });
    }

    const userExists = await User.findOne({ email });

    if (userExists) {
      return res.status(400).json({
        message: "Email sudah terdaftar, gunakan email lain",
      });
    }

    const user = await User.create({
      name,
      email,
      password,
      avatar: `https://ui-avatars.com/api/?background=16a34a&color=fff&name=${encodeURIComponent(name)}`,
      role: "user", // Dikunci agar pengunjung tidak bisa daftar jadi admin
    });

    res.status(201).json({
      message: "Registrasi berhasil",
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
    });
  } catch (error) {
    res.status(500).json({
      message: "Gagal mendaftar",
      error: error.message,
    });
  }
});

// LOGIN
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    // === CEK 1 AKUN ADMIN FIX DARI .env ===
    if (
      process.env.ADMIN_EMAIL &&
      process.env.ADMIN_PASSWORD &&
      email === process.env.ADMIN_EMAIL &&
      password === process.env.ADMIN_PASSWORD
    ) {
      const adminToken = jwt.sign(
        { id: "admin-1", role: "admin" },
        process.env.JWT_SECRET,
        { expiresIn: "7d" }
      );

      return res.json({
        _id: "admin-1",
        name: "Admin ExplorePalembang",
        email: email,
        avatar:
          "https://ui-avatars.com/api/?background=0f172a&color=fff&name=Admin",
        bio: "Administrator Sistem",
        role: "admin",
        token: adminToken,
      });
    }
    // === AKHIR CEK ADMIN ===

    const user = await User.findOne({ email }).select("+password");

    if (user && (await user.matchPassword(password))) {
      res.json({
        _id: user._id,
        name: user.name,
        email: user.email,
        avatar: user.avatar,
        bio: user.bio,
        role: user.role,
        token: generateToken(user._id),
      });
    } else {
      res.status(401).json({ message: "Email atau password salah" });
    }
  } catch (error) {
    res.status(500).json({
      message: "Terjadi kesalahan server",
      error: error.message,
    });
  }
});

// GET PROFILE
router.get("/profile", protect, async (req, res) => {
  res.json(req.user);
});

// UPLOAD FOTO PROFIL
router.put(
  "/profile/avatar",
  protect,
  (req, res, next) => {
    upload.single("avatar")(req, res, (error) => {
      if (error) {
        return res.status(400).json({
          message:
            error.code === "LIMIT_FILE_SIZE"
              ? "Ukuran foto maksimal 5 MB."
              : error.message,
        });
      }

      next();
    });
  },
  async (req, res) => {
    try {
      if (!req.file) {
        return res
          .status(400)
          .json({ message: "Silakan pilih foto terlebih dahulu." });
      }

      const user = await User.findById(req.user._id);

      if (!user) {
        return res.status(404).json({ message: "User tidak ditemukan." });
      }

      user.avatar = `${req.protocol}://${req.get("host")}/uploads/${req.file.filename}`;

      const updatedUser = await user.save();

      res.json({
        _id: updatedUser._id,
        name: updatedUser.name,
        email: updatedUser.email,
        avatar: updatedUser.avatar,
        bio: updatedUser.bio,
        role: updatedUser.role,
        token: generateToken(updatedUser._id),
      });
    } catch (error) {
      res.status(500).json({
        message: "Gagal mengunggah foto profil.",
        error: error.message,
      });
    }
  }
);

// UPDATE PROFILE
router.put("/profile", protect, async (req, res) => {
  try {
    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({ message: "User tidak ditemukan" });
    }

    user.name = req.body.name || user.name;
    user.bio = req.body.bio ?? user.bio;

    // Avatar hanya diperbarui jika dikirim melalui request
    if (req.body.avatar) {
      user.avatar = req.body.avatar;
    }

    if (req.body.password) {
      user.password = req.body.password;
    }

    const updatedUser = await user.save();

    res.json({
      _id: updatedUser._id,
      name: updatedUser.name,
      email: updatedUser.email,
      avatar: updatedUser.avatar,
      bio: updatedUser.bio,
      role: updatedUser.role,
      token: generateToken(updatedUser._id),
    });
  } catch (error) {
    res.status(500).json({
      message: "Gagal memperbarui profil",
      error: error.message,
    });
  }
});

module.exports = router;