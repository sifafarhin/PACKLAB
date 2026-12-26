function clamp(value, min, max) {
  return Math.min(
    Math.max(value, min),
    max
  );
}

function calculateShelfLife(
  profile,
  material,
  barrierRequirements,
  thickness = null
) {
  const target =
    Number(profile.desiredShelfLife) || 1;

  const temperature =
    Number(profile.storageTemperature) || 0;

  const moisture =
    Number(profile.moistureContent) || 0;

  const humidity =
    Number(profile.relativeHumidity) || 0;

  /*
   * Start from the user's requested shelf-life
   * target and apply PackLab screening factors.
   */
  let estimated = target;

  /*
   * Temperature factor
   */
  if (temperature > 10) {
    estimated *= 0.80;
  } else if (temperature > 5) {
    estimated *= 0.92;
  } else if (temperature <= 4) {
    estimated *= 1.05;
  }

  /*
   * Relative humidity factor
   */
  if (humidity >= 90) {
    estimated *= 0.92;
  } else if (humidity >= 85) {
    estimated *= 0.96;
  }

  /*
   * Very high-moisture food factor
   */
  if (moisture >= 90) {
    estimated *= 0.95;
  }

  /*
   * High-barrier material factor
   */
  if (
    String(material || "")
      .toUpperCase()
      .includes("EVOH") &&
    barrierRequirements &&
    barrierRequirements.gas === "High"
  ) {
    estimated *= 1.08;
  }

  /*
   * Thickness factor
   *
   * This is a simple screening model:
   * - <= 70 µm: baseline
   * - 71–90 µm: small improvement
   * - > 90 µm: slightly larger improvement
   *
   * This is NOT a laboratory permeability model.
   */
  let thicknessFactor = 1;

  const thicknessValue =
    Number(thickness) || null;

  if (thicknessValue !== null) {
    if (thicknessValue > 90) {
      thicknessFactor = 1.05;
    } else if (thicknessValue > 70) {
      thicknessFactor = 1.03;
    }
  }

  estimated *= thicknessFactor;

  /*
   * Keep screening estimate within a
   * reasonable range around the target.
   */
  estimated = clamp(
    estimated,
    1,
    Math.max(
      target * 1.2,
      target + 7
    )
  );

  return {
    value: Math.round(estimated),

    unit: "days",

    target,

    thickness: thicknessValue,

    thicknessFactor,

    basis:
      "Rule-based screening estimate derived from storage temperature, humidity, moisture, package barrier characteristics and film thickness. Not a laboratory validation.",
  };
}

module.exports = {
  calculateShelfLife,
};