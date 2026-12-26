
const express = require("express");

const PackagingDesign =
  require("../models/PackagingDesign");

const router = express.Router();

/*
  SAVE PACKAGING DESIGN
*/

router.post("/", async (req, res) => {
  try {
    const design =
      await PackagingDesign.create(
        req.body
      );

    res.status(201).json({
      success: true,
      message:
        "Packaging design saved successfully.",
      design,
    });
  } catch (error) {
    console.error(
      "❌ Packaging design save error:",
      error
    );

    res.status(400).json({
      success: false,
      message:
        "Unable to save packaging design.",
      error: error.message,
    });
  }
});

/*
  GET ALL PACKAGING DESIGNS
*/

router.get("/", async (req, res) => {
  try {
    const designs =
      await PackagingDesign.find()
        .populate("foodProfileId")
        .sort({
          createdAt: -1,
        });

    res.json({
      success: true,
      count: designs.length,
      designs,
    });
  } catch (error) {
    console.error(
      "❌ Packaging design fetch error:",
      error
    );

    res.status(500).json({
      success: false,
      message:
        "Unable to fetch packaging designs.",
    });
  }
});

/*
  GET SINGLE PACKAGING DESIGN
*/

router.get(
  "/:id",
  async (req, res) => {
    try {
      const design =
        await PackagingDesign.findById(
          req.params.id
        ).populate(
          "foodProfileId"
        );

      if (!design) {
        return res.status(404).json({
          success: false,
          message:
            "Packaging design not found.",
        });
      }

      res.json({
        success: true,
        design,
      });
    } catch (error) {
      console.error(
        "❌ Packaging design lookup error:",
        error
      );

      res.status(400).json({
        success: false,
        message:
          "Invalid packaging design ID.",
      });
    }
  }
);

/*
  DELETE PACKAGING DESIGN
*/

router.delete(
  "/:id",
  async (req, res) => {
    try {
      const design =
        await PackagingDesign.findByIdAndDelete(
          req.params.id
        );

      if (!design) {
        return res.status(404).json({
          success: false,
          message:
            "Packaging design not found.",
        });
      }

      res.json({
        success: true,
        message:
          "Packaging design deleted successfully.",
      });
    } catch (error) {
      console.error(
        "❌ Packaging design deletion error:",
        error
      );

      res.status(400).json({
        success: false,
        message:
          "Unable to delete packaging design.",
      });
    }
  }
);

module.exports = router;

