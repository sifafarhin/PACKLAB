const express = require("express");
const FoodProfile = require("../models/FoodProfile");

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const profile = await FoodProfile.create(req.body);

    res.status(201).json({
      success: true,
      message: "Food profile saved successfully.",
      profile,
    });
  } catch (error) {
    console.error("❌ Food profile creation error:", error);

    res.status(400).json({
      success: false,
      message: "Unable to save food profile.",
      error: error.message,
    });
  }
});

router.get("/", async (req, res) => {
  try {
    const profiles = await FoodProfile.find()
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: profiles.length,
      profiles,
    });
  } catch (error) {
    console.error("❌ Food profile fetch error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to fetch food profiles.",
    });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const profile = await FoodProfile.findById(req.params.id);

    if (!profile) {
      return res.status(404).json({
        success: false,
        message: "Food profile not found.",
      });
    }

    res.json({
      success: true,
      profile,
    });
  } catch (error) {
    console.error("❌ Food profile lookup error:", error);

    res.status(400).json({
      success: false,
      message: "Invalid food profile ID.",
    });
  }
});

module.exports = router;