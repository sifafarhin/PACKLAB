const mongoose = require("mongoose");

const foodProfileSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    commodityType: {
      type: String,
      required: true,
      trim: true,
    },

    moistureContent: {
      type: Number,
      required: true,
      min: 0,
      max: 100,
    },

    fatContent: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },

    pH: {
      type: Number,
      default: null,
      min: 0,
      max: 14,
    },

    respirationRate: {
      type: String,
      default: "Low",
      trim: true,
    },

    desiredShelfLife: {
      type: Number,
      required: true,
      min: 1,
    },

    storageTemperature: {
      type: Number,
      required: true,
    },

    relativeHumidity: {
      type: Number,
      default: null,
      min: 0,
      max: 100,
    },

    storageType: {
      type: String,
      enum: ["Ambient", "Chilled", "Frozen"],
      required: true,
    },

    transportationConditions: {
      type: String,
      default: "",
      trim: true,
    },

    notes: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("FoodProfile", foodProfileSchema);