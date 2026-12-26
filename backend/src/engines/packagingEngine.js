const {
  matchMaterial,
} = require("./materialMatcher");

const {
  calculateBarrierRequirements,
  calculateOxygenSensitivity,
} = require("./barrierEngine");

const {
  analyzeRespiration,
} = require("./respirationEngine");

const {
  calculateShelfLife,
} = require("./shelfLifeEngine");

const {
  calculateThickness,
  calculatePerformance,
  calculateSustainability,
  calculateCostLevel,
} = require("./optimizationEngine");

/* -------------------------------------------------------
   HELPERS
------------------------------------------------------- */

function toNumber(value, fallback = 0) {
  const number = Number(value);

  return Number.isFinite(number)
    ? number
    : fallback;
}

function getSimulationOverride(profile, key) {
  return toNumber(
    profile?.simulationOverrides?.[key],
    NaN
  );
}

function normalizeProfile(profile = {}) {
  /*
    PackLab accepts both:

    Food Profile format:
      commodityType
      moistureContent
      fatContent
      storageTemperature
      relativeHumidity

    Simulator-friendly format:
      commodity
      moisture
      fat
      temperature
      RH
  */

  const simulationTemperature =
    getSimulationOverride(
      profile,
      "temperature"
    );

  const directTemperature =
    toNumber(
      profile.storageTemperature ??
        profile.temperature,
      0
    );

  const storageTemperature =
    Number.isFinite(simulationTemperature)
      ? simulationTemperature
      : directTemperature;

  const simulationThickness =
    getSimulationOverride(
      profile,
      "thickness"
    );

  const directThickness =
    toNumber(
      profile.thickness ??
        profile.packagingThickness,
      NaN
    );

  const packagingThickness =
    Number.isFinite(simulationThickness)
      ? simulationThickness
      : Number.isFinite(directThickness)
        ? directThickness
        : null;

  return {
    commodityType: String(
      profile.commodityType ??
        profile.commodity ??
        "Unknown food"
    ),

    moistureContent: toNumber(
      profile.moistureContent ??
        profile.moisture
    ),

    fatContent: toNumber(
      profile.fatContent ??
        profile.fat
    ),

    pH: toNumber(profile.pH),

    respirationRate: String(
      profile.respirationRate ??
        profile.respiration ??
        "Unknown"
    ),

    desiredShelfLife: Math.max(
      toNumber(
        profile.desiredShelfLife ??
          profile.targetShelfLife,
        1
      ),
      1
    ),

    storageTemperature,

    relativeHumidity: toNumber(
      profile.relativeHumidity ??
        profile.RH ??
        profile.rh
    ),

    storageType: String(
      profile.storageType ??
        profile.storage ??
        "Unknown"
    ),

    transportationConditions: String(
      profile.transportationConditions ??
        profile.transport ??
        "Standard transportation"
    ),

    packagingThickness,
  };
}

/* -------------------------------------------------------
   RISK ANALYSIS
------------------------------------------------------- */

function analyzeRisks(profile) {
  const risks = [];

  if (profile.moistureContent >= 80) {
    risks.push({
      type: "moisture",
      severity: "high",
      reason:
        "High moisture increases moisture-management requirements.",
    });
  } else if (profile.moistureContent >= 60) {
    risks.push({
      type: "moisture",
      severity: "medium",
      reason:
        "Moderate-to-high moisture creates a meaningful moisture-barrier requirement.",
    });
  }

  if (profile.fatContent >= 15) {
    risks.push({
      type: "oxidation",
      severity: "high",
      reason:
        "Higher fat content increases oxidation sensitivity.",
    });
  } else if (profile.fatContent >= 5) {
    risks.push({
      type: "oxidation",
      severity: "medium",
      reason:
        "Moderate fat content creates an oxidation consideration.",
    });
  }

  const respiration =
    String(
      profile.respirationRate
    ).toLowerCase();

  if (
    respiration.includes("high") ||
    respiration.includes("very high")
  ) {
    risks.push({
      type: "respiration",
      severity: "high",
      reason:
        "High respiration requires controlled gas exchange.",
    });
  } else if (
    respiration.includes("medium")
  ) {
    risks.push({
      type: "respiration",
      severity: "medium",
      reason:
        "Moderate respiration requires gas-management consideration.",
    });
  }

  if (profile.desiredShelfLife >= 30) {
    risks.push({
      type: "shelfLife",
      severity: "high",
      reason:
        "Long target shelf life increases barrier-performance requirements.",
    });
  } else if (profile.desiredShelfLife >= 14) {
    risks.push({
      type: "shelfLife",
      severity: "medium",
      reason:
        "The target shelf life requires meaningful environmental protection.",
    });
  }

  if (profile.storageTemperature > 10) {
    risks.push({
      type: "temperature",
      severity: "high",
      reason:
        "Higher storage temperature increases deterioration pressure.",
    });
  } else if (profile.storageTemperature > 5) {
    risks.push({
      type: "temperature",
      severity: "medium",
      reason:
        "Moderate storage temperature increases preservation pressure.",
    });
  }

  if (profile.relativeHumidity >= 85) {
    risks.push({
      type: "humidity",
      severity: "high",
      reason:
        "High relative humidity increases moisture and condensation concerns.",
    });
  }

  if (
    profile.pH > 0 &&
    profile.pH < 4.2
  ) {
    risks.push({
      type: "acidity",
      severity: "medium",
      reason:
        "Acidic food conditions influence product stability considerations.",
    });
  }

  return risks;
}

/* -------------------------------------------------------
   REASONING
------------------------------------------------------- */

function buildReasoning(
  profile,
  material,
  barriers,
  respiration,
  shelfLife,
  performance,
  thickness
) {
  const reasoning = [];

  reasoning.push(
    `The ${profile.commodityType} contains ${profile.moistureContent}% moisture, so the moisture barrier requirement is ${barriers.moisture}.`
  );

  reasoning.push(
    `The respiration rate is ${profile.respirationRate}, resulting in a ${respiration.strategy} packaging strategy.`
  );

  reasoning.push(
    `The target shelf life is ${profile.desiredShelfLife} days and the estimated packaged shelf life is approximately ${shelfLife.value} days under the supplied conditions.`
  );

  reasoning.push(
    `The recommended structure is ${material.material} because ${material.reason.toLowerCase()}`
  );

  reasoning.push(
    `The selected film thickness is ${thickness} µm.`
  );

  if (profile.fatContent >= 5) {
    reasoning.push(
      `The ${profile.fatContent}% fat content was considered when determining oxygen-barrier requirements.`
    );
  }

  if (profile.relativeHumidity >= 85) {
    reasoning.push(
      `The ${profile.relativeHumidity}% relative humidity increases moisture-management requirements.`
    );
  }

  if (profile.storageTemperature <= 4) {
    reasoning.push(
      `The ${profile.storageTemperature}°C storage condition supports refrigerated preservation.`
    );
  }

  reasoning.push(
    `The predicted package performance is ${performance.sealability} sealability, ${performance.mechanicalStrength} mechanical strength and ${performance.gasPermeability} gas permeability.`
  );

  return reasoning;
}

/* -------------------------------------------------------
   MAIN ENGINE
------------------------------------------------------- */

function analyzePackaging(foodProfile) {
  const profile =
    normalizeProfile(foodProfile);

  const risks =
    analyzeRisks(profile);

  const material =
    matchMaterial(profile);

  /*
    Calculate barrier requirements FIRST.

    This object is called "barriers" throughout
    this engine. Do not rename it to
    "barrierRequirements" unless every reference
    is also changed.
  */
  const barriers =
    calculateBarrierRequirements(
      profile
    );

  const oxygenSensitivity =
    calculateOxygenSensitivity(
      profile
    );

  const respiration =
    analyzeRespiration(profile);

  /*
    Calculate the engine's normal thickness first.
  */
  const calculatedThickness =
    calculateThickness(
      profile,
      risks
    );

  /*
    If Simulator supplied a thickness,
    use that value as the design override.
  */
  const thickness =
    Number.isFinite(
      profile.packagingThickness
    )
      ? profile.packagingThickness
      : calculatedThickness;

  const performance =
    calculatePerformance(
      profile,
      material.material
    );

  /*
    IMPORTANT:
    Pass the actual barrier object and
    selected thickness into shelf-life engine.
  */
  const shelfLife =
    calculateShelfLife(
      profile,
      material.material,
      barriers,
      thickness
    );

  const sustainabilityScore =
    calculateSustainability(
      profile,
      material.material,
      thickness
    );

  const costLevel =
    calculateCostLevel(
      material.material,
      thickness
    );

  const reasoning =
    buildReasoning(
      profile,
      material,
      barriers,
      respiration,
      shelfLife,
      performance,
      thickness
    );

  return {
    success: true,

    engineVersion:
      "PackLab Packaging Engine v1.1",

    recommendation: {
      material: material.material,

      materialCategory:
        material.materialCategory,

      structure:
        material.structure,

      thickness: {
        value: thickness,
        unit: "µm",
      },

      barrierRequirements:
        barriers,

      oxygenSensitivity,

      performance,

      estimatedShelfLife: {
        value: shelfLife.value,
        unit: shelfLife.unit,
        target: shelfLife.target,
        thickness: shelfLife.thickness,
        thicknessFactor:
          shelfLife.thicknessFactor,
        basis: shelfLife.basis,
      },

      map: {
        suitable:
          respiration.suitable,

        oxygen:
          respiration.oxygen,

        carbonDioxide:
          respiration.carbonDioxide,

        nitrogen:
          respiration.nitrogen,

        note:
          respiration.note,
      },

      sustainabilityScore,

      costLevel,

      riskProfile: risks,
    },

    reasoning,
  };
}

module.exports = {
  analyzePackaging,
};