const express = require("express");

const {
  analyzePackaging,
} = require("../engines/packagingEngine");

const router = express.Router();

router.post("/analyze", (req, res) => {
  try {
    const result = analyzePackaging(req.body);

    res.json(result);
  } catch (error) {
    console.error(
      "Packaging analysis error:",
      error
    );

    res.status(500).json({
      success: false,
      message: error.message || "Packaging analysis failed.",
    });
  }
});

module.exports = router;