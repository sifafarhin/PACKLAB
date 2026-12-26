const { matchMaterial } = require("./materialMatcher");

const {
  calculateBarrierRequirements,
  calculateOxygenSensitivity,
} = require("./barrierEngine");

const {
  calculateShelfLife,
} = require("./shelfLifeEngine");

const {
  calculateThickness,
  calculatePerformance,
  calculateSustainability,
  calculateCostLevel,
} = require("./optimizationEngine");


/*
|--------------------------------------------------------------------------
| PACKAGING COMPARISON ENGINE
|--------------------------------------------------------------------------
|
| Compares multiple packaging designs using the same engineering
| screening functions used by the main PackLab engine.
|
| This engine also generates human-readable trade-offs so the
| Compare page can explain WHY each design differs.
|
|--------------------------------------------------------------------------
*/


function buildDesign({
  id,
  name,
  material,
  materialCategory,
  thickness,
  profile,
  barriers,
  reason,
}) {
  const performance =
    calculatePerformance(
      profile,
      material
    );

  const sustainabilityScore =
    calculateSustainability(
      profile,
      material,
      thickness
    );

  const costLevel =
    calculateCostLevel(
      material,
      thickness
    );

  const estimatedShelfLife =
    calculateShelfLife(
      profile,
      material,
      barriers,
      thickness
    );

  const oxygenSensitivity =
    calculateOxygenSensitivity(
      profile
    );

  return {
    id,
    name,

    material,
    materialCategory,

    structure: material,

    thickness: {
      value: thickness,
      unit: "µm",
    },

    barrierRequirements: barriers,

    oxygenSensitivity,

    performance,

    estimatedShelfLife,

    sustainabilityScore,

    costLevel,

    reason,
  };
}


/*
|--------------------------------------------------------------------------
| TRADE-OFF GENERATOR
|--------------------------------------------------------------------------
*/

function generateTradeOffs(
  designs,
  profile
) {
  if (!Array.isArray(designs) || designs.length < 2) {
    return [];
  }

  const tradeOffs = [];

  /*
   * ---------------------------------------------------------
   * Shelf-life comparison
   * ---------------------------------------------------------
   */

  const shelfLives = designs.map(
    (design) =>
      Number(
        design?.estimatedShelfLife?.value
      ) || 0
  );

  const maxShelfLife =
    Math.max(...shelfLives);

  const minShelfLife =
    Math.min(...shelfLives);

  if (
    maxShelfLife !== minShelfLife
  ) {
    const strongestShelfLifeDesign =
      designs.find(
        (design) =>
          Number(
            design?.estimatedShelfLife?.value
          ) === maxShelfLife
      );

    const weakestShelfLifeDesign =
      designs.find(
        (design) =>
          Number(
            design?.estimatedShelfLife?.value
          ) === minShelfLife
      );

    tradeOffs.push({
      type: "Shelf life",

      title:
        "Shelf-life vs packaging intensity",

      description:
        `${strongestShelfLifeDesign.name} provides approximately ${maxShelfLife} days of estimated shelf life compared with ${minShelfLife} days for ${weakestShelfLifeDesign.name}.`,

      impact:
        "Higher barrier or thicker structures can improve protection, but may increase cost and material usage.",

      designs: [
        strongestShelfLifeDesign.name,
        weakestShelfLifeDesign.name,
      ],
    });
  }


  /*
   * ---------------------------------------------------------
   * Sustainability comparison
   * ---------------------------------------------------------
   */

  const maxSustainability =
    Math.max(
      ...designs.map(
        (design) =>
          Number(
            design?.sustainabilityScore
          ) || 0
      )
    );

  const minSustainability =
    Math.min(
      ...designs.map(
        (design) =>
          Number(
            design?.sustainabilityScore
          ) || 0
      )
    );

  if (
    maxSustainability !==
    minSustainability
  ) {
    const sustainableDesign =
      designs.find(
        (design) =>
          Number(
            design?.sustainabilityScore
          ) === maxSustainability
      );

    const lowerSustainabilityDesign =
      designs.find(
        (design) =>
          Number(
            design?.sustainabilityScore
          ) === minSustainability
      );

    tradeOffs.push({
      type: "Sustainability",

      title:
        "Barrier performance vs material footprint",

      description:
        `${sustainableDesign.name} has a sustainability score of ${maxSustainability}/100, while ${lowerSustainabilityDesign.name} scores ${minSustainability}/100.`,

      impact:
        "Higher-barrier multilayer structures may provide stronger protection but can reduce sustainability performance.",

      designs: [
        sustainableDesign.name,
        lowerSustainabilityDesign.name,
      ],
    });
  }


  /*
   * ---------------------------------------------------------
   * Cost comparison
   * ---------------------------------------------------------
   */

  const costRank = {
    Low: 1,
    Medium: 2,
    High: 3,
  };

  const sortedByCost =
    [...designs].sort(
      (a, b) =>
        (costRank[a.costLevel] || 0) -
        (costRank[b.costLevel] || 0)
    );

  const cheapest =
    sortedByCost[0];

  const mostExpensive =
    sortedByCost[
      sortedByCost.length - 1
    ];

  if (
    cheapest &&
    mostExpensive &&
    cheapest.costLevel !==
      mostExpensive.costLevel
  ) {
    tradeOffs.push({
      type: "Cost",

      title:
        "Cost vs protection",

      description:
        `${cheapest.name} uses a ${cheapest.costLevel.toLowerCase()} cost structure, while ${mostExpensive.name} uses a ${mostExpensive.costLevel.toLowerCase()} cost structure.`,

      impact:
        "Higher-cost packaging may provide stronger barrier or mechanical performance, but increases packaging cost.",

      designs: [
        cheapest.name,
        mostExpensive.name,
      ],
    });
  }


  /*
   * ---------------------------------------------------------
   * Thickness comparison
   * ---------------------------------------------------------
   */

  const thicknessValues =
    designs.map(
      (design) =>
        Number(
          design?.thickness?.value
        ) || 0
    );

  const minThickness =
    Math.min(
      ...thicknessValues
    );

  const maxThickness =
    Math.max(
      ...thicknessValues
    );

  if (
    maxThickness !==
    minThickness
  ) {
    const thinnerDesign =
      designs.find(
        (design) =>
          Number(
            design?.thickness?.value
          ) === minThickness
      );

    const thickerDesign =
      designs.find(
        (design) =>
          Number(
            design?.thickness?.value
          ) === maxThickness
      );

    tradeOffs.push({
      type: "Thickness",

      title:
        "Film thickness vs material usage",

      description:
        `${thickerDesign.name} uses ${maxThickness} µm film compared with ${minThickness} µm for ${thinnerDesign.name}.`,

      impact:
        "Increasing thickness can improve mechanical robustness and barrier performance, but increases material consumption and may increase cost.",

      designs: [
        thickerDesign.name,
        thinnerDesign.name,
      ],
    });
  }


  /*
   * ---------------------------------------------------------
   * Respiration / fresh produce
   * ---------------------------------------------------------
   */

  const respiration =
    String(
      profile?.respirationRate || ""
    ).toLowerCase();

  if (
    respiration.includes("high") ||
    respiration.includes("very high")
  ) {
    tradeOffs.push({
      type: "Respiration",

      title:
        "Barrier protection vs gas exchange",

      description:
        "The product has elevated respiration activity, so maximum barrier performance may not always be desirable.",

      impact:
        "Fresh produce may require controlled gas exchange, breathable films or micro-perforation instead of simply increasing barrier strength.",

      designs:
        designs.map(
          (design) =>
            design.name
        ),
    });
  }


  /*
   * ---------------------------------------------------------
   * Moisture
   * ---------------------------------------------------------
   */

  const moisture =
    Number(
      profile?.moistureContent
    ) || 0;

  if (moisture >= 80) {
    tradeOffs.push({
      type: "Moisture",

      title:
        "Moisture protection vs breathability",

      description:
        `The product has high moisture content (${moisture}%), increasing the importance of moisture-barrier performance.`,

      impact:
        "Stronger moisture protection can help prevent package degradation and moisture loss, but highly restrictive packaging may need to be balanced with product respiration.",

      designs:
        designs.map(
          (design) =>
            design.name
        ),
    });
  }


  return tradeOffs;
}


/*
|--------------------------------------------------------------------------
| MAIN COMPARISON FUNCTION
|--------------------------------------------------------------------------
*/

function comparePackaging(
  profile
) {
  /*
   * ---------------------------------------------------------
   * BASE MATERIAL
   * ---------------------------------------------------------
   */

  const matchedMaterial =
    matchMaterial(profile);

  const barriers =
    calculateBarrierRequirements(
      profile
    );


  /*
   * ---------------------------------------------------------
   * BASE THICKNESS
   * ---------------------------------------------------------
   */

  const baseThickness =
    calculateThickness(
      profile,
      []
    );


  /*
   * ---------------------------------------------------------
   * CURRENT DESIGN
   * ---------------------------------------------------------
   */

  const currentDesign =
    buildDesign({
      id: "current",

      name:
        "Current Engine Design",

      material:
        matchedMaterial.material,

      materialCategory:
        matchedMaterial.materialCategory,

      thickness:
        baseThickness,

      profile,

      barriers,

      reason:
        matchedMaterial.reason,
    });


  /*
   * ---------------------------------------------------------
   * HIGH BARRIER DESIGN
   * ---------------------------------------------------------
   */

  let highBarrierDesign =
    null;

  if (
    !String(
      matchedMaterial.material
    )
      .toUpperCase()
      .includes("EVOH")
  ) {
    highBarrierDesign =
      buildDesign({
        id: "high-barrier",

        name:
          "High Barrier Design",

        material:
          "PET/EVOH/PE",

        materialCategory:
          "High-barrier multilayer",

        thickness:
          baseThickness,

        profile,

        barriers: {
          ...barriers,
          gas: "Low",
        },

        reason:
          "Higher oxygen barrier for products where oxidation and extended shelf life are important.",
      });
  }


  /*
   * ---------------------------------------------------------
   * ENHANCED FLEXIBLE DESIGN
   * ---------------------------------------------------------
   */

  const enhancedThickness =
    Math.min(
      baseThickness + 20,
      140
    );

  const enhancedFlexibleDesign =
    buildDesign({
      id: "enhanced-flexible",

      name:
        "Enhanced Flexible Design",

      material:
        "PET/PE",

      materialCategory:
        "Enhanced flexible packaging",

      thickness:
        enhancedThickness,

      profile,

      barriers,

      reason:
        "Increased film thickness provides a practical improvement in mechanical robustness and packaging protection.",
    });


  /*
   * ---------------------------------------------------------
   * BUILD DESIGN LIST
   * ---------------------------------------------------------
   */

  const designs = [
    currentDesign,
  ];

  if (highBarrierDesign) {
    designs.push(
      highBarrierDesign
    );
  }

  designs.push(
    enhancedFlexibleDesign
  );


  /*
   * ---------------------------------------------------------
   * DIFFERENCES
   * ---------------------------------------------------------
   */

  const differences =
    designs.map(
      (design) => ({
        design:
          design.name,

        shelfLife:
          design.estimatedShelfLife,

        thickness:
          design.thickness,

        sustainability:
          design.sustainabilityScore,

        cost:
          design.costLevel,

        material:
          design.material,
      })
    );


  /*
   * ---------------------------------------------------------
   * TRADE-OFFS
   * ---------------------------------------------------------
   */

  const tradeOffs =
    generateTradeOffs(
      designs,
      profile
    );


  /*
   * ---------------------------------------------------------
   * SUMMARY
   * ---------------------------------------------------------
   */

  const bestShelfLife =
    designs.reduce(
      (best, design) => {
        const current =
          Number(
            design
              ?.estimatedShelfLife
              ?.value
          ) || 0;

        const previous =
          Number(
            best
              ?.estimatedShelfLife
              ?.value
          ) || 0;

        return current > previous
          ? design
          : best;
      },
      designs[0]
    );

  const bestSustainability =
    designs.reduce(
      (best, design) => {
        return (
          Number(
            design
              ?.sustainabilityScore
          ) >
          Number(
            best
              ?.sustainabilityScore
          )
        )
          ? design
          : best;
      },
      designs[0]
    );


  /*
   * ---------------------------------------------------------
   * RESULT
   * ---------------------------------------------------------
   */

  return {
    success: true,

    engineVersion:
      "PackLab Comparison Engine v1.2",

    profile,

    designs,

    differences,

    tradeOffs,

    summary: {
      bestShelfLifeDesign:
        bestShelfLife?.name,

      bestSustainabilityDesign:
        bestSustainability?.name,

      candidateCount:
        designs.length,

      tradeOffCount:
        tradeOffs.length,
    },

    disclaimer:
      "Comparison results are engineering screening estimates generated from PackLab's current rule-based model. They are not laboratory validation or certified packaging specifications.",
  };
}


module.exports = {
  comparePackaging,
};