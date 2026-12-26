
const mongoose = require("mongoose");

const packagingDesignSchema =
  new mongoose.Schema(
    {
      foodProfileId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "FoodProfile",
        required: true,
      },

      commodity: {
        type: String,
        required: true,
        trim: true,
      },

      material: {
        type: String,
        required: true,
        trim: true,
      },

      structure: {
        type: String,
        default: "",
        trim: true,
      },

      thickness: {
        type: Number,
        default: null,
      },

      thicknessUnit: {
        type: String,
        default: "µm",
      },

      barrier: {
        moisture: {
          type: String,
          default: "",
        },

        gas: {
          type: String,
          default: "",
        },
      },

      estimatedShelfLife: {
        value: {
          type: Number,
          default: null,
        },

        unit: {
          type: String,
          default: "days",
        },
      },

      targetShelfLife: {
        type: Number,
        default: null,
      },

      sustainabilityScore: {
        type: Number,
        min: 0,
        max: 100,
        default: null,
      },

      costLevel: {
        type: String,
        default: "Medium",
      },

      performance: {
        sealability: {
          type: String,
          default: "",
        },

        mechanicalStrength: {
          type: String,
          default: "",
        },

        gasPermeability: {
          type: String,
          default: "",
        },
      },

      optimizationScore: {
        type: Number,
        min: 0,
        max: 100,
        default: null,
      },

      targetAchieved: {
        type: Boolean,
        default: false,
      },

      shelfLifeGap: {
        type: Number,
        default: 0,
      },

      reasoning: {
        type: String,
        default: "",
      },

      engineVersion: {
        type: String,
        default:
          "PackLab Engineering Engine v1.0",
      },

      status: {
        type: String,
        enum: [
          "draft",
          "optimized",
          "final",
        ],
        default: "optimized",
      },

      source: {
        type: String,
        default:
          "PackLab Engineering Engine",
      },
    },

    {
      timestamps: true,
    }
  );

module.exports =
  mongoose.model(
    "PackagingDesign",
    packagingDesignSchema
  );

