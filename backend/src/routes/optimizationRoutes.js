const express = require("express");

const {
  comparePackaging,
} = require("../engines/comparisonEngine");

const {
  optimizePackagingDesign,
} = require("../engines/optimizationEngine");

const router = express.Router();

router.post("/optimize", (req, res) => {
  try {
    const profile = req.body;

    const comparison =
      comparePackaging(profile);

    const result =
      optimizePackagingDesign(
        profile,
        comparison
      );

    res.json(result);
  } catch (error) {
    console.error(
      "❌ Packaging optimization error:",
      error
    );

    res.status(500).json({
      success: false,
      message:
        "Packaging optimization failed.",
    });
  }
});

module.exports = router;