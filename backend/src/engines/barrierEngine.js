function calculateBarrierRequirements(profile) {
  const moisture = Number(profile.moistureContent) || 0;
  const fat = Number(profile.fatContent) || 0;
  const shelfLife = Number(profile.desiredShelfLife) || 0;
  const respiration = String(
    profile.respirationRate || ""
  ).toLowerCase();

  let moistureBarrier = "Medium";
  let gasBarrier = "Medium";

  // Moisture requirement
  if (moisture >= 80) {
    moistureBarrier = "High";
  } else if (moisture >= 60) {
    moistureBarrier = "Medium-High";
  } else {
    moistureBarrier = "Medium";
  }

  // Oxygen / gas barrier
  if (fat >= 15 || shelfLife >= 30) {
    gasBarrier = "High";
  }

  // High respiration means we need controlled permeability
  if (
    respiration.includes("high") ||
    respiration.includes("very high")
  ) {
    gasBarrier = "Controlled";
  }

  return {
    moisture: moistureBarrier,
    gas: gasBarrier,
  };
}

function calculateOxygenSensitivity(profile) {
  const fat = Number(profile.fatContent) || 0;

  if (fat >= 15) {
    return "High";
  }

  if (fat >= 5) {
    return "Medium";
  }

  return "Low";
}

module.exports = {
  calculateBarrierRequirements,
  calculateOxygenSensitivity,
};