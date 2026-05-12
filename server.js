const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("AI CA SaaS Backend Running 🚀");
});

app.post("/generate", async (req, res) => {
  try {
    const { prompt } = req.body;

    res.json({
      success: true,
      response: `You asked: ${prompt}`
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

const PORT = process.env.PORT || 8080;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on port ${PORT}`);
});
