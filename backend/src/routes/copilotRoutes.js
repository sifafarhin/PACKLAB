const express = require("express");

const {
  askCopilot,
} = require("../engines/copilotEngine");

const router = express.Router();

router.post("/chat", async (req, res) => {
  try {
    const {
      message,
      context,
      history,
    } = req.body;

    const result = await askCopilot({
      message,
      context,
      history,
    });

    res.json(result);
  } catch (error) {
    console.error("❌ Copilot error:", error);

    res.status(500).json({
      success: false,
      message:
        error.message ||
        "PackLab Copilot failed to respond.",
    });
  }
});

module.exports = router;