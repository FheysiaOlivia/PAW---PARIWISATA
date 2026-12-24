const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./config/db");

dotenv.config();
connectDB();

const app = express();  

app.use(cors());
app.use(express.json());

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
