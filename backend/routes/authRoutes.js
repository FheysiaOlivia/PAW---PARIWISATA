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
      role: "user", // <-- Dikunci! Pengunjung tidak bisa daftar jadi admin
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

router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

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