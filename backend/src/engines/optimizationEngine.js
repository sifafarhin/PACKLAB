function clamp(value, min, max) {
  return Math.min(
    Math.max(value, min),
    max
  );
}

/*
|--------------------------------------------------------------------------
| Calculate packaging thickness
|--------------------------------------------------------------------------
*/

function calculateThickness(
  profile,
  risks = []
) {
  const moisture =
    Number(profile.moistureContent) || 0;

  const fat =
    Number(profile.fatContent) || 0;

  const shelfLife =
    Number(profile.desiredShelfLife) || 0;

  let thickness = 60;

  // High-moisture foods need stronger
  // moisture protection.
  if (moisture >= 80) {
    thickness += 10;
  }

  // Longer shelf life requires additional
  // packaging protection.
  if (shelfLife >= 14) {
    thickness += 10;
  }

  if (shelfLife >= 30) {
    thickness += 15;
  }

  // Higher fat content can increase
  // oxidation sensitivity.
  if (fat >= 15) {
    thickness += 5;
  }

  // Additional thickness for high-severity risks.
  const highRiskCount =
    Array.isArray(risks)
      ? risks.filter(
          (risk) =>
            risk?.severity === "high"
        ).length
      : 0;

  thickness +=
    highRiskCount * 5;

  return Math.round(
    clamp(
      thickness,
      50,
      120
    )
  );
}

/*
|--------------------------------------------------------------------------
| Calculate packaging performance
|--------------------------------------------------------------------------
*/

function calculatePerformance(
  profile,
  material
) {
  const transportation =
    String(
      profile.transportationConditions ||
        ""
    ).toLowerCase();

  const shelfLife =
    Number(
      profile.desiredShelfLife
    ) || 0;

  const materialName =
    String(
      material || ""
    ).toUpperCase();

  let sealability = "Good";

  let mechanicalStrength =
    "Good";

  let gasPermeability =
    "Moderate";

  /*
  |--------------------------------------------------------------------------
  | Gas permeability
  |--------------------------------------------------------------------------
  */

  if (
    materialName.includes("EVOH") ||
    shelfLife >= 30
  ) {
    gasPermeability = "Low";
  }

  /*
  |--------------------------------------------------------------------------
  | Mechanical strength
  |--------------------------------------------------------------------------
  */

  if (
    transportation.includes(
      "transport"
    ) ||
    transportation.includes(
      "refrigerated"
    ) ||
    transportation.includes(
      "truck"
    ) ||
    transportation.includes(
      "road"
    )
  ) {
    mechanicalStrength =
      "High";
  }

  /*
  |--------------------------------------------------------------------------
  | Sealability
  |--------------------------------------------------------------------------
  */

  if (
    Number(
      profile.moistureContent
    ) >= 80
  ) {
    sealability = "High";
  }

  return {
    sealability,

    mechanicalStrength,

    gasPermeability,
  };
}

/*
|--------------------------------------------------------------------------
| Calculate sustainability score
|--------------------------------------------------------------------------
*/

function calculateSustainability(
  profile,
  material,
  thickness
) {
  let score = 75;

  const materialName =
    String(
      material || ""
    ).toUpperCase();

  /*
  |--------------------------------------------------------------------------
  | High-barrier material penalty
  |--------------------------------------------------------------------------
  */

  if (
    materialName.includes("EVOH")
  ) {
    score -= 8;
  }

  /*
  |--------------------------------------------------------------------------
  | Thickness penalty
  |--------------------------------------------------------------------------
  */

  if (
    thickness > 90
  ) {
    score -= 8;
  } else if (
    thickness > 75
  ) {
    score -= 4;
  }

  /*
  |--------------------------------------------------------------------------
  | Shelf-life benefit
  |--------------------------------------------------------------------------
  */

  const shelfLife =
    Number(
      profile.desiredShelfLife
    ) || 0;

  if (
    shelfLife >= 14
  ) {
    score += 5;
  }

  if (
    shelfLife >= 30
  ) {
    score += 5;
  }

  return clamp(
    Math.round(score),
    0,
    100
  );
}

/*
|--------------------------------------------------------------------------
| Calculate cost level
|--------------------------------------------------------------------------
*/

function calculateCostLevel(
  material,
  thickness
) {
  const materialName =
    String(
      material || ""
    ).toUpperCase();

  if (
    materialName.includes("EVOH") ||
    thickness >= 100
  ) {
    return "High";
  }

  if (
    thickness >= 80
  ) {
    return "Medium";
  }

  return "Low";
}

/*
|--------------------------------------------------------------------------
| Generate improvement suggestions
|--------------------------------------------------------------------------
*/

function generateImprovementSuggestions(
  profile,
  optimizedDesign
) {
  const suggestions = [];

  const targetShelfLife =
    Number(
      profile.desiredShelfLife
    ) || 1;

  const achievedShelfLife =
    Number(
      optimizedDesign
        ?.estimatedShelfLife
        ?.value
    ) || 0;

  const moisture =
    Number(
      profile.moistureContent
    ) || 0;

  const fat =
    Number(
      profile.fatContent
    ) || 0;

  const respiration =
    String(
      profile.respirationRate ||
        ""
    ).toLowerCase();

  const storageType =
    String(
      profile.storageType ||
        ""
    ).toLowerCase();

  const transportation =
    String(
      profile.transportationConditions ||
        ""
    ).toLowerCase();

  /*
  |--------------------------------------------------------------------------
  | Shelf-life gap
  |--------------------------------------------------------------------------
  */

  if (
    achievedShelfLife <
    targetShelfLife
  ) {
    const gap =
      targetShelfLife -
      achievedShelfLife;

    suggestions.push({
      priority: "High",

      action:
        "Increase packaging barrier performance",

      reason:
        `The current design is approximately ${gap} day(s) below the requested shelf-life target.`,

      engineeringDirection:
        "Consider a higher-barrier structure or improved oxygen/moisture protection.",
    });
  }

  /*
  |--------------------------------------------------------------------------
  | Thickness
  |--------------------------------------------------------------------------
  */

  const thickness =
    Number(
      optimizedDesign?.thickness
    ) || 0;

  if (
    achievedShelfLife <
      targetShelfLife &&
    thickness > 0 &&
    thickness < 100
  ) {
    suggestions.push({
      priority: "Medium",

      action:
        "Evaluate a thicker film structure",

      reason:
        `The current design uses approximately ${thickness} µm thickness.`,

      engineeringDirection:
        "Test a higher thickness candidate and compare mechanical performance, cost and sustainability.",
    });
  }

  /*
  |--------------------------------------------------------------------------
  | High moisture
  |--------------------------------------------------------------------------
  */

  if (
    moisture >= 80
  ) {
    suggestions.push({
      priority: "High",

      action:
        "Strengthen moisture protection",

      reason:
        "The product has high moisture content.",

      engineeringDirection:
        "Evaluate lower-WVTR packaging structures and reliable heat-seal performance.",
    });
  }

  /*
  |--------------------------------------------------------------------------
  | High fat
  |--------------------------------------------------------------------------
  */

  if (
    fat >= 15
  ) {
    suggestions.push({
      priority: "High",

      action:
        "Improve oxygen and aroma barrier",

      reason:
        "Higher fat content can increase sensitivity to oxidation.",

      engineeringDirection:
        "Evaluate high-barrier multilayer structures such as PET/EVOH/PE or foil-based laminates.",
    });
  }

  /*
  |--------------------------------------------------------------------------
  | High respiration
  |--------------------------------------------------------------------------
  */

  if (
    respiration.includes(
      "high"
    ) ||
    respiration.includes(
      "very high"
    )
  ) {
    suggestions.push({
      priority: "High",

      action:
        "Evaluate breathable or micro-perforated packaging",

      reason:
        "The product has elevated respiration activity.",

      engineeringDirection:
        "Controlled gas exchange may be required to reduce package atmosphere imbalance.",
    });

    suggestions.push({
      priority: "Medium",

      action:
        "Evaluate MAP suitability",

      reason:
        "Respiration rate may make package atmosphere management important.",

      engineeringDirection:
        "Run a fresh-produce MAP scenario using product-specific respiration data.",
    });
  }

  /*
  |--------------------------------------------------------------------------
  | Chilled storage
  |--------------------------------------------------------------------------
  */

  if (
    storageType.includes(
      "chill"
    ) ||
    storageType.includes(
      "refriger"
    )
  ) {
    suggestions.push({
      priority: "Medium",

      action:
        "Validate the refrigerated storage chain",

      reason:
        "The design depends on chilled storage conditions.",

      engineeringDirection:
        "Maintain stable storage temperature and verify transportation temperature exposure.",
    });
  }

  /*
  |--------------------------------------------------------------------------
  | Transportation
  |--------------------------------------------------------------------------
  */

  if (
    transportation.includes(
      "transport"
    ) ||
    transportation.includes(
      "truck"
    ) ||
    transportation.includes(
      "road"
    )
  ) {
    suggestions.push({
      priority: "Medium",

      action:
        "Validate mechanical strength",

      reason:
        "Transportation introduces mechanical handling and impact risks.",

      engineeringDirection:
        "Consider stronger film structures, improved seal strength and package integrity testing.",
    });
  }

  /*
  |--------------------------------------------------------------------------
  | Remove duplicate suggestions
  |--------------------------------------------------------------------------
  */

  const uniqueSuggestions =
    [];

  const seen =
    new Set();

  for (
    const suggestion of suggestions
  ) {
    if (
      !seen.has(
        suggestion.action
      )
    ) {
      seen.add(
        suggestion.action
      );

      uniqueSuggestions.push(
        suggestion
      );
    }
  }

  return uniqueSuggestions;
}

/*
|--------------------------------------------------------------------------
| Calculate optimization score
|--------------------------------------------------------------------------
*/

function calculateOptimizationScore({
  shelfLifeScore,
  sustainability,
  costScore,
  performanceScore,
}) {
  const rawScore =
    shelfLifeScore * 0.40 +
    sustainability * 0.25 +
    costScore * 0.20 +
    performanceScore * 0.15;

  return Math.round(
    clamp(
      rawScore,
      0,
      100
    )
  );
}

/*
|--------------------------------------------------------------------------
| Optimize packaging design
|--------------------------------------------------------------------------
*/

function optimizePackagingDesign(
  profile,
  comparisonResult
) {
  const designs =
    comparisonResult?.designs ||
    [];

  if (
    !designs.length
  ) {
    return {
      success: false,

      message:
        "No packaging candidates available for optimization.",
    };
  }

  const targetShelfLife =
    Number(
      profile.desiredShelfLife
    ) || 1;

  /*
  |--------------------------------------------------------------------------
  | Score each candidate
  |--------------------------------------------------------------------------
  */

  const scoredDesigns =
    designs.map(
      (design) => {
        const shelfLife =
          Number(
            design
              ?.estimatedShelfLife
              ?.value
          ) || 0;

        const sustainability =
          Number(
            design
              ?.sustainabilityScore
          ) || 0;

        /*
        |--------------------------------------------------------------------------
        | Cost score
        |--------------------------------------------------------------------------
        */

        let costScore =
          100;

        if (
          design.costLevel ===
          "Medium"
        ) {
          costScore = 65;
        }

        if (
          design.costLevel ===
          "High"
        ) {
          costScore = 40;
        }

        /*
        |--------------------------------------------------------------------------
        | Shelf-life score
        |--------------------------------------------------------------------------
        */

        const shelfLifeRatio =
          shelfLife /
          targetShelfLife;

        const shelfLifeScore =
          Math.round(
            clamp(
              shelfLifeRatio * 100,
              0,
              100
            )
          );

        /*
        |--------------------------------------------------------------------------
        | Performance score
        |--------------------------------------------------------------------------
        */

        let performanceScore =
          50;

        if (
          design.performance
            ?.mechanicalStrength ===
          "High"
        ) {
          performanceScore =
            100;
        } else if (
          design.performance
            ?.mechanicalStrength ===
          "Good"
        ) {
          performanceScore =
            75;
        }

        /*
        |--------------------------------------------------------------------------
        | Target status
        |--------------------------------------------------------------------------
        */

        const targetAchieved =
          shelfLife >=
          targetShelfLife;

        /*
        |--------------------------------------------------------------------------
        | Optimization score
        |--------------------------------------------------------------------------
        */

        const optimizationScore =
          calculateOptimizationScore({
            shelfLifeScore,
            sustainability,
            costScore,
            performanceScore,
          });

        return {
          ...design,

          optimizationScore,

          shelfLifeScore,

          costScore,

          performanceScore,

          targetAchieved,

          shelfLifeGap:
            Math.max(
              targetShelfLife -
                shelfLife,
              0
            ),
        };
      }
    );

  /*
  |--------------------------------------------------------------------------
  | Sort candidates
  |--------------------------------------------------------------------------
  */

  scoredDesigns.sort(
    (a, b) =>
      b.optimizationScore -
      a.optimizationScore
  );

  /*
  |--------------------------------------------------------------------------
  | Select optimized design
  |--------------------------------------------------------------------------
  */

  const optimized =
    scoredDesigns[0];

  /*
  |--------------------------------------------------------------------------
  | Improvement suggestions
  |--------------------------------------------------------------------------
  */

  const improvementSuggestions =
    generateImprovementSuggestions(
      profile,
      optimized
    );

  /*
  |--------------------------------------------------------------------------
  | Shelf-life result
  |--------------------------------------------------------------------------
  */

  const achievedShelfLife =
    Number(
      optimized
        ?.estimatedShelfLife
        ?.value
    ) || 0;

  const targetAchieved =
    achievedShelfLife >=
    targetShelfLife;

  const shelfLifeGap =
    Math.max(
      targetShelfLife -
        achievedShelfLife,
      0
    );

  /*
  |--------------------------------------------------------------------------
  | Recommendation
  |--------------------------------------------------------------------------
  */

  let recommendation;

  if (
    targetAchieved
  ) {
    recommendation =
      `The selected design meets the requested ${targetShelfLife}-day shelf-life target under the current PackLab screening model.`;
  } else {
    recommendation =
      `The selected design provides the strongest overall evaluated combination of shelf life, sustainability, cost and performance, but it remains approximately ${shelfLifeGap} day(s) below the requested shelf-life target.`;
  }

  /*
  |--------------------------------------------------------------------------
  | Final result
  |--------------------------------------------------------------------------
  */

  return {
    success: true,

    engineVersion:
      "PackLab Optimization Engine v1.1",

    optimizedDesign:
      optimized,

    candidates:
      scoredDesigns,

    target: {
      shelfLife:
        targetShelfLife,

      achieved:
        targetAchieved,

      achievedShelfLife:
        achievedShelfLife,

      gap:
        shelfLifeGap,

      status:
        targetAchieved
          ? "Achieved"
          : "Not Achieved",
    },

    improvementSuggestions,

    optimizationWeights: {
      shelfLife: 0.40,
      sustainability: 0.25,
      cost: 0.20,
      performance: 0.15,
    },

    recommendation,

    disclaimer:
      "Optimization results are engineering screening estimates generated from PackLab's current rule-based model. They are not laboratory validation or certified packaging specifications.",
  };
}

/*
|--------------------------------------------------------------------------
| EXPORTS
|--------------------------------------------------------------------------
|
| IMPORTANT:
| packagingEngine.js depends on:
|
| calculateThickness
| calculatePerformance
| calculateSustainability
| calculateCostLevel
|
| Therefore these MUST remain exported.
|--------------------------------------------------------------------------
*/

module.exports = {
  clamp,

  calculateThickness,

  calculatePerformance,

  calculateSustainability,

  calculateCostLevel,

  calculateOptimizationScore,

  generateImprovementSuggestions,

  optimizePackagingDesign,
};