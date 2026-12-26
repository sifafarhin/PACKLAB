const mongoose = require("mongoose");

const materialSchema = new mongoose.Schema(
  {
    material: {
      type: String,
      required: true,
      trim: true,
    },

    structure: {
      type: String,
      required: true,
      trim: true,
    },

    category: {
      type: String,
      required: true,
      trim: true,
    },

    otr: {
      value: {
        type: Number,
        default: null,
      },
      unit: {
        type: String,
        default: "cc/m²/day",
      },
    },

    wvtr: {
      value: {
        type: Number,
        default: null,
      },
      unit: {
        type: String,
        default: "g/m²/day",
      },
    },

    thicknessRange: {
      min: {
        type: Number,
        default: null,
      },
      max: {
        type: Number,
        default: null,
      },
      unit: {
        type: String,
        default: "µm",
      },
    },

    sealability: {
      type: String,
      enum: ["Low", "Medium", "High"],
      default: "Medium",
    },

    gasPermeability: {
      type: String,
      enum: ["Low", "Moderate", "High", "Controlled"],
      default: "Moderate",
    },

    mechanicalStrength: {
      type: String,
      enum: ["Low", "Medium", "High"],
      default: "Medium",
    },

    mapSuitable: {
      type: Boolean,
      default: false,
    },

    breathable: {
      type: Boolean,
      default: false,
    },

    microPerforated: {
      type: Boolean,
      default: false,
    },

    costLevel: {
      type: String,
      enum: ["Low", "Medium", "High"],
      default: "Medium",
    },

    sustainabilityScore: {
      type: Number,
      min: 0,
      max: 100,
      default: null,
    },

    applications: [
      {
        type: String,
        trim: true,
      },
    ],

    notes: {
      type: String,
      default: "",
    },

    source: {
      type: String,
      default: "PackLab Knowledge Base",
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Material", materialSchema);