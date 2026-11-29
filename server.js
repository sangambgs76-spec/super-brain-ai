const express = require("express");

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    project: "SUPER BRAIN AI 2.0",
    status: "Backend is running",
    version: "2.0"
  });
});

app.post("/api/chat", (req, res) => {
  const { message } = req.body;

  if (!message || typeof message !== "string") {
    return res.status(400).json({
      error: "Please enter a valid message."
    });
  }

  res.status(501).json({
    message: "AI connection is not configured yet."
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`SUPER BRAIN AI running on port ${PORT}`);
});
