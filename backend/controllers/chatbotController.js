exports.sendMessage = async (req, res) => {
  try {
    if (!process.env.OPENAI_API_KEY) {
      return res.status(503).json({
        success: false,
        message:
          "Chatbot belum dikonfigurasi. Tambahkan OPENAI_API_KEY di file backend/.env.",
      });
    }

    const { message, history = [] } = req.body;
    const cleanMessage = typeof message === "string" ? message.trim() : "";

    if (!cleanMessage) {
      return res
        .status(400)
        .json({ success: false, message: "Pesan tidak boleh kosong" });
    }

    if (cleanMessage.length > 1000) {
      return res
        .status(400)
        .json({ success: false, message: "Pesan maksimal 1000 karakter" });
    }

    const safeHistory = Array.isArray(history)
      ? history
          .filter(
            (item) =>
              item &&
              ["user", "assistant"].includes(item.role) &&
              typeof item.content === "string",
          )
          .slice(-8)
          .map((item) => ({
            role: item.role,
            content: item.content.slice(0, 1500),
          }))
      : [];

    const OpenAI = require("openai");
    const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    const response = await client.responses.create({
      model: process.env.OPENAI_MODEL || "gpt-6-luna",
      instructions: [
        "Kamu adalah asisten virtual ExplorePalembang, sebuah aplikasi informasi pariwisata Kota Palembang.",
        "Jawab menggunakan bahasa Indonesia yang ramah, jelas, dan tidak bertele-tele.",
        "Bantu pengguna memahami destinasi wisata, budaya, kuliner, persiapan perjalanan, dan tips berkunjung di Palembang.",
        "Jangan mengarang harga tiket, jadwal operasional, alamat rinci, ketersediaan layanan, atau informasi terkini.",
        "Jika informasi membutuhkan data real-time atau tidak kamu ketahui, sampaikan dengan jujur dan sarankan pengguna memeriksa sumber resmi.",
        "Jangan meminta atau menampilkan password, token, atau data pribadi pengguna.",
        "Berikan jawaban yang relevan dengan pertanyaan pengguna.",
      ].join(" "),
      input: [...safeHistory, { role: "user", content: cleanMessage }],
      max_output_tokens: 450,
    });

    const answer = response.output_text?.trim();

    if (!answer) {
      return res
        .status(502)
        .json({
          success: false,
          message: "Chatbot belum menghasilkan jawaban. Coba lagi.",
        });
    }

    res.status(200).json({ success: true, answer });
  } catch (error) {
    console.error("OpenAI Chatbot Error:", error.message);
    res.status(502).json({
      success: false,
      message:
        "Maaf, chatbot sedang mengalami gangguan. Silakan coba beberapa saat lagi.",
    });
  }
};
