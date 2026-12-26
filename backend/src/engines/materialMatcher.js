function normalize(value) {
  return String(value || "").toLowerCase().trim();
}

function matchMaterial(profile) {
  const moisture = Number(profile.moistureContent) || 0;
  const fat = Number(profile.fatContent) || 0;
  const shelfLife = Number(profile.desiredShelfLife) || 0;
  const respiration = normalize(profile.respirationRate);
  const storage = normalize(profile.storageType);

  const highRespiration =
    respiration.includes("high") ||
    respiration.includes("very high");

  const refrigerated =
    storage.includes("chill") ||
    storage.includes("refriger");

  // Fresh, high-moisture, high-respiration foods
  if (highRespiration && moisture >= 80) {
    return {
      material: "PET/PE",
      materialCategory: "Multilayer flexible packaging",
      structure: "PET / PE",
      reason:
        "High moisture and respiration require moisture protection while allowing controlled gas exchange.",
    };
  }

  // High-fat products with long shelf life
  if (fat >= 15 && shelfLife >= 30) {
    return {
      material: "PET/EVOH/PE",
      materialCategory: "High-barrier multilayer",
      structure: "PET / EVOH / PE",
      reason:
        "Higher fat content and extended shelf life increase the need for oxygen barrier protection.",
    };
  }

  // Long shelf life
  if (shelfLife >= 30) {
    return {
      material: "PET/EVOH/PE",
      materialCategory: "High-barrier multilayer",
      structure: "PET / EVOH / PE",
      reason:
        "Extended shelf life requires stronger protection against oxygen and environmental exposure.",
    };
  }

  // Refrigerated high-moisture food
  if (refrigerated && moisture >= 70) {
    return {
      material: "PET/PE",
      materialCategory: "Multilayer flexible packaging",
      structure: "PET / PE",
      reason:
        "Refrigerated high-moisture foods require practical moisture protection and reliable sealing.",
    };
  }

  // General food packaging
  return {
    material: "PET/PE",
    materialCategory: "Multilayer flexible packaging",
    structure: "PET / PE",
    reason:
      "PET/PE provides a balanced combination of barrier protection, sealability and mechanical performance.",
  };
}

module.exports = {
  matchMaterial,
};