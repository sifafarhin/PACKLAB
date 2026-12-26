const express = require("express");

const {
  comparePackaging,
} = require("../engines/comparisonEngine");

const router = express.Router();

router.post("/compare", (req, res) => {
  try {
    const result = comparePackaging(req.body);

    res.json(result);
  } catch (error) {
    console.error(
      "❌ Packaging comparison error:",
      error
    );

    res.status(500).json({
      success: false,
      message:
        "Packaging comparison failed.",
    });
  }
});

module.exports = router;