function normalize(value) {
  return String(value || "").toLowerCase().trim();
}

function analyzeRespiration(profile) {
  const respiration = normalize(
    profile.respirationRate
  );

  if (
    respiration.includes("very high") ||
    respiration.includes("high")
  ) {
    return {
      level: "High",
      suitable: true,
      oxygen: "Controlled / elevated O₂",
      carbonDioxide: "Controlled CO₂ buildup",
      nitrogen: "Balance gas",
      strategy: "Controlled gas exchange",
      note:
        "High-respiration products require controlled gas exchange to avoid excessive CO₂ accumulation and oxygen depletion.",
    };
  }

  if (respiration.includes("medium")) {
    return {
      level: "Medium",
      suitable: true,
      oxygen: "Moderate O₂",
      carbonDioxide: "Moderate CO₂",
      nitrogen: "Balance gas",
      strategy: "Moderate atmosphere control",
      note:
        "Moderate respiration can benefit from controlled atmosphere management.",
    };
  }

  if (
    respiration.includes("low") ||
    respiration.includes("slow")
  ) {
    return {
      level: "Low",
      suitable: true,
      oxygen: "Low O₂",
      carbonDioxide: "Controlled CO₂",
      nitrogen: "Balance gas",
      strategy: "Low gas exchange",
      note:
        "Low-respiration products can use relatively low gas exchange while maintaining product protection.",
    };
  }

  return {
    level: "Unknown",
    suitable: false,
    oxygen: "Ambient",
    carbonDioxide: "Ambient",
    nitrogen: "Not specified",
    strategy: "Standard packaging",
    note:
      "Respiration information is limited, so a conservative standard packaging strategy is used.",
  };
}

module.exports = {
  analyzeRespiration,
};