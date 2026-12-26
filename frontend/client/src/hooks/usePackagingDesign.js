import { useMemo, useState } from "react";

export default function usePackagingDesign() {
  const [profile, setProfile] = useState({
    commodity: "Strawberry",
    moisture: 91,
    fat: 0.4,
    ph: 3.8,
    respiration: "High",
    shelfLife: 14,
    temperature: 4,
    humidity: 90,
  });

  const [design, setDesign] = useState({
    material: "PET / PE Laminate",
    thickness: 80,
    otr: 4.8,
    wvtr: 2.1,
    sealability: "High",
    map: "Yes",
    predictedShelfLife: 12.8,
  });

  const updateProfile = (key, value) => {
    setProfile((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const simulate = () => {
    const tempPenalty = Math.max(profile.temperature - 4, 0) * 0.35;
    const humidityPenalty = Math.max(profile.humidity - 80, 0) * 0.03;

    const predicted = Math.max(
      3,
      profile.shelfLife - tempPenalty - humidityPenalty - 0.8
    );

    setDesign((prev) => ({
      ...prev,
      predictedShelfLife: Number(predicted.toFixed(1)),
    }));
  };

  const status = useMemo(() => {
    if (design.predictedShelfLife >= profile.shelfLife) {
      return "Target achieved";
    }

    return "Needs optimization";
  }, [design.predictedShelfLife, profile.shelfLife]);

  return {
    profile,
    design,
    status,
    updateProfile,
    setDesign,
    simulate,
  };
}