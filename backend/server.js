const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const path = require("path");
const fs = require("fs");
const connectDB = require("./config/db");

dotenv.config();
connectDB();

const app = express();

app.use(cors());
app.use(express.json());

// Membuat folder uploads otomatis jika belum tersedia
const uploadPath = path.join(__dirname, "uploads");

if (!fs.existsSync(uploadPath)) {
  fs.mkdirSync(uploadPath, { recursive: true });
}

// Mengakses foto yang sudah di-upload
app.use("/uploads", express.static(uploadPath));

app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/wishlist", require("./routes/wishlistRoutes"));
app.use("/api/reviews", require("./routes/reviewRoutes"));
app.use("/api/chatbot", require("./routes/chatbotRoutes"));

app.get("/", (req, res) => {
  res.send("API ExplorePalembang berjalan...");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () =>
  console.log(`Server berjalan di http://localhost:${PORT}`),
);
