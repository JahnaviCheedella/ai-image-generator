const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

const API_KEY = process.env.GEMINI_API_KEY;

app.post("/api/generate-image", async (req, res) => {
  try {
    const { prompt } = req.body;

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash-exp:generateContent?key=${API_KEY}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ role: "user", parts: [{ text: prompt }] }],
          generationConfig: {
            responseModalities: ["TEXT", "IMAGE"],
          },
        }),
      }
    );

    const data = await response.json();
    console.log("Gemini API response:", JSON.stringify(data, null, 2));

    const parts = data?.candidates?.[0]?.content?.parts || [];
    const images = parts
      .filter((p) => p.inlineData)
      .map((p) => `data:image/png;base64,${p.inlineData.data}`);

    if (!images.length) {
      return res.status(400).json({ error: "No image generated", data });
    }

    res.json({ images });
  } catch (err) {
    console.error("Server error:", err);
    res.status(500).json({ error: "Image generation failed" });
  }
});

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});
