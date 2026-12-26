import { useMemo, useState } from "react";
import {
  useLocation,
  useNavigate,
} from "react-router-dom";

function clamp(value, min, max) {
  return Math.min(
    Math.max(value, min),
    max
  );
}

/* =========================================================
   SCENARIO ENGINE
   ========================================================= */

function calculateScenarioShelfLife({
  baseShelfLife,
  targetShelfLife,
  baseTemperature,
  temperature,
  baseThickness,
  thickness,
  baseHumidity,
  humidity,
}) {
  let shelfLife =
    Number(baseShelfLife) ||
    Number(targetShelfLife) ||
    1;

  const temp =
    Number(temperature) || 0;

  const baseTemp =
    Number(baseTemperature) || temp;

  const filmThickness =
    Number(thickness) ||
    Number(baseThickness) ||
    60;

  const baseFilmThickness =
    Number(baseThickness) ||
    filmThickness;

  const rh =
    Number(humidity) ||
    Number(baseHumidity) ||
    75;

  const baseRh =
    Number(baseHumidity) ||
    rh;

  /* Temperature impact */

  const temperatureDifference =
    temp - baseTemp;

  if (temperatureDifference > 0) {
    shelfLife *=
      1 -
      Math.min(
        temperatureDifference * 0.04,
        0.35
      );
  } else if (
    temperatureDifference < 0
  ) {
    shelfLife *=
      1 +
      Math.min(
        Math.abs(
          temperatureDifference
        ) * 0.025,
        0.20
      );
  }

  /* Thickness impact */

  const thicknessDifference =
    filmThickness -
    baseFilmThickness;

  if (thicknessDifference > 0) {
    shelfLife *=
      1 +
      Math.min(
        thicknessDifference * 0.0015,
        0.12
      );
  } else if (
    thicknessDifference < 0
  ) {
    shelfLife *=
      1 -
      Math.min(
        Math.abs(
          thicknessDifference
        ) * 0.001,
        0.08
      );
  }

  /* Humidity impact */

  const humidityDifference =
    rh - baseRh;

  if (humidityDifference > 0) {
    shelfLife *=
      1 -
      Math.min(
        humidityDifference * 0.003,
        0.15
      );
  } else if (
    humidityDifference < 0
  ) {
    shelfLife *=
      1 +
      Math.min(
        Math.abs(
          humidityDifference
        ) * 0.001,
        0.08
      );
  }

  return Math.round(
    clamp(
      shelfLife,
      1,
      Math.max(
        Number(targetShelfLife) * 1.5,
        shelfLife
      )
    )
  );
}

function getPerformance({
  temperature,
  humidity,
  thickness,
}) {
  let mechanicalStrength =
    "Good";

  let barrierPerformance =
    "Good";

  if (Number(thickness) >= 90) {
    mechanicalStrength =
      "High";
  }

  if (
    Number(humidity) >= 90
  ) {
    barrierPerformance =
      "Medium";
  }

  if (
    Number(temperature) <= 5 &&
    Number(thickness) >= 80
  ) {
    barrierPerformance =
      "High";
  }

  return {
    mechanicalStrength,
    barrierPerformance,
  };
}

function getImpact(change) {
  if (change >= 3) {
    return "Positive";
  }

  if (change <= -3) {
    return "Negative";
  }

  return "Neutral";
}

/* =========================================================
   PAGE
   ========================================================= */

export default function Scenarios() {
  const location = useLocation();
  const navigate = useNavigate();

  const state = location.state || {};

  const incomingDesign =
    state.design ||
    state.optimizedDesign ||
    state.selectedDesign ||
    state.packageDesign ||
    null;

  const incomingSimulation =
    state.simulation ||
    null;

  const foodProfile =
    state.foodProfile ||
    incomingSimulation?.foodProfile ||
    null;

  /* =======================================================
     BASE VALUES
     ======================================================= */

  const baseShelfLife =
    Number(
      incomingSimulation?.shelfLife
    ) ||
    Number(
      incomingSimulation
        ?.estimatedShelfLife?.value
    ) ||
    Number(
      incomingDesign
        ?.estimatedShelfLife?.value
    ) ||
    Number(
      incomingDesign?.shelfLife
    ) ||
    13;

  const targetShelfLife =
    Number(
      incomingDesign?.targetShelfLife
    ) ||
    Number(
      incomingDesign
        ?.estimatedShelfLife?.target
    ) ||
    Number(
      state.targetShelfLife
    ) ||
    Number(
      foodProfile?.desiredShelfLife
    ) ||
    14;

  const baseTemperature =
    Number(
      incomingSimulation?.temperature
    ) ||
    Number(
      incomingSimulation
        ?.storageTemperature
    ) ||
    Number(
      foodProfile?.storageTemperature
    ) ||
    Number(state.temperature) ||
    4;

  const baseThickness =
    Number(
      incomingSimulation?.thickness
    ) ||
    Number(
      incomingDesign?.thickness?.value
    ) ||
    Number(
      incomingDesign?.thickness
    ) ||
    80;

  const baseHumidity =
    Number(
      incomingSimulation?.humidity
    ) ||
    Number(
      incomingSimulation
        ?.relativeHumidity
    ) ||
    Number(
      foodProfile?.relativeHumidity
    ) ||
    Number(state.humidity) ||
    90;

  const material =
    incomingDesign?.material ||
    incomingDesign?.structure ||
    state.material ||
    "PET/PE";

  /* =======================================================
     CONTROLS
     ======================================================= */

  const [temperature, setTemperature] =
    useState(baseTemperature);

  const [thickness, setThickness] =
    useState(baseThickness);

  const [humidity, setHumidity] =
    useState(baseHumidity);

  /* =======================================================
     SCENARIO RESULT
     ======================================================= */

  const scenarioResult = useMemo(() => {
    const shelfLife =
      calculateScenarioShelfLife({
        baseShelfLife,
        targetShelfLife,
        baseTemperature,
        temperature,
        baseThickness,
        thickness,
        baseHumidity,
        humidity,
      });

    const change =
      shelfLife - baseShelfLife;

    const performance =
      getPerformance({
        temperature,
        humidity,
        thickness,
      });

    return {
      shelfLife,

      change,

      performance,

      targetAchieved:
        shelfLife >= targetShelfLife,

      temperatureImpact:
        getImpact(
          -(
            temperature -
            baseTemperature
          )
        ),

      thicknessImpact:
        getImpact(
          thickness -
          baseThickness
        ),

      humidityImpact:
        getImpact(
          -(
            humidity -
            baseHumidity
          )
        ),
    };
  }, [
    baseShelfLife,
    targetShelfLife,
    baseTemperature,
    temperature,
    baseThickness,
    thickness,
    baseHumidity,
    humidity,
  ]);

  /* =======================================================
     SAVE SCENARIO
     ======================================================= */

  const saveScenario = () => {
    navigate("/reports", {
      state: {
        source: "scenario",

        foodProfile,

        design: incomingDesign,

        simulation: incomingSimulation,

        scenario: {
          temperature,
          thickness,
          humidity,

          result: scenarioResult,
        },

        baseline: {
          temperature:
            baseTemperature,

          thickness:
            baseThickness,

          humidity:
            baseHumidity,

          shelfLife:
            baseShelfLife,
        },

        targetShelfLife,

        material,
      },
    });
  };

  /* =======================================================
     EMPTY STATE
     ======================================================= */

  if (!incomingDesign) {
    return (
      <div className="min-h-screen bg-[#F7F4EC] px-6 py-12 text-[#17231D]">
        <div className="mx-auto max-w-3xl">
          <div className="rounded-3xl border border-[#D9D4C7] bg-white p-8 shadow-sm">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#8FAF62]">
              PACKLAB
            </p>

            <h1 className="mt-3 text-3xl font-bold">
              No scenario design loaded
            </h1>

            <p className="mt-3 text-[#667067]">
              Run a packaging design before
              opening the Scenario Lab.
            </p>

            <button
              onClick={() =>
                navigate("/compare")
              }
              className="mt-6 rounded-xl bg-[#17231D] px-5 py-3 text-sm font-semibold text-white"
            >
              Back to Compare & Optimize
            </button>
          </div>
        </div>
      </div>
    );
  }

  /* =======================================================
     UI
     ======================================================= */

  return (
    <div className="min-h-screen bg-[#F7F4EC] text-[#17231D]">
      <div className="mx-auto max-w-7xl px-6 py-10">

        {/* Header */}

        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">

          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#8FAF62]">
              PACKAGING INTELLIGENCE
            </p>

            <h1 className="mt-2 text-4xl font-bold tracking-tight">
              Scenario Lab
            </h1>

            <p className="mt-2 max-w-2xl text-sm leading-6 text-[#667067]">
              Change packaging and storage
              conditions to understand how
              the design responds.
            </p>
          </div>

          <div className="rounded-2xl border border-[#D9D4C7] bg-white px-5 py-4">
            <p className="text-xs uppercase tracking-[0.15em] text-[#8A918B]">
              Current material
            </p>

            <p className="mt-1 font-semibold">
              {material}
            </p>
          </div>
        </div>

        {/* Main */}

        <div className="mt-8 grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">

          {/* Controls */}

          <div className="rounded-3xl border border-[#D9D4C7] bg-white p-6 shadow-sm">

            <h2 className="text-xl font-bold">
              What-if controls
            </h2>

            <p className="mt-2 text-sm text-[#667067]">
              Adjust one or more conditions
              and observe the estimated effect.
            </p>

            {/* Temperature */}

            <div className="mt-8">

              <div className="flex items-center justify-between">
                <label className="text-sm font-semibold">
                  Storage temperature
                </label>

                <span className="rounded-full bg-[#EEF4E5] px-3 py-1 text-sm font-bold text-[#4D6331]">
                  {temperature}°C
                </span>
              </div>

              <input
                type="range"
                min="0"
                max="30"
                step="1"
                value={temperature}
                onChange={(e) =>
                  setTemperature(
                    Number(e.target.value)
                  )
                }
                className="mt-4 w-full accent-[#8FAF62]"
              />

              <div className="mt-1 flex justify-between text-xs text-[#8A918B]">
                <span>0°C</span>
                <span>30°C</span>
              </div>
            </div>

            {/* Thickness */}

            <div className="mt-8">

              <div className="flex items-center justify-between">
                <label className="text-sm font-semibold">
                  Film thickness
                </label>

                <span className="rounded-full bg-[#FFF1E8] px-3 py-1 text-sm font-bold text-[#9B5B38]">
                  {thickness} μm
                </span>
              </div>

              <input
                type="range"
                min="40"
                max="120"
                step="5"
                value={thickness}
                onChange={(e) =>
                  setThickness(
                    Number(e.target.value)
                  )
                }
                className="mt-4 w-full accent-[#E7A46B]"
              />

              <div className="mt-1 flex justify-between text-xs text-[#8A918B]">
                <span>40 μm</span>
                <span>120 μm</span>
              </div>
            </div>

            {/* Humidity */}

            <div className="mt-8">

              <div className="flex items-center justify-between">
                <label className="text-sm font-semibold">
                  Relative humidity
                </label>

                <span className="rounded-full bg-[#EAF3F2] px-3 py-1 text-sm font-bold text-[#4F7772]">
                  {humidity}%
                </span>
              </div>

              <input
                type="range"
                min="40"
                max="100"
                step="1"
                value={humidity}
                onChange={(e) =>
                  setHumidity(
                    Number(e.target.value)
                  )
                }
                className="mt-4 w-full accent-[#6FA7A0]"
              />

              <div className="mt-1 flex justify-between text-xs text-[#8A918B]">
                <span>40%</span>
                <span>100%</span>
              </div>
            </div>

            {/* Baseline */}

            <div className="mt-8 rounded-2xl bg-[#F7F4EC] p-4">

              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#8A918B]">
                Baseline
              </p>

              <div className="mt-3 grid grid-cols-3 gap-3 text-sm">

                <div>
                  <p className="text-[#8A918B]">
                    Temp.
                  </p>

                  <p className="font-bold">
                    {baseTemperature}°C
                  </p>
                </div>

                <div>
                  <p className="text-[#8A918B]">
                    Film
                  </p>

                  <p className="font-bold">
                    {baseThickness} μm
                  </p>
                </div>

                <div>
                  <p className="text-[#8A918B]">
                    RH
                  </p>

                  <p className="font-bold">
                    {baseHumidity}%
                  </p>
                </div>

              </div>
            </div>
          </div>

          {/* Result */}

          <div className="space-y-6">

            {/* Shelf life */}

            <div className="rounded-3xl border border-[#D9D4C7] bg-white p-6 shadow-sm">

              <div className="flex items-start justify-between">

                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#8A918B]">
                    Predicted shelf life
                  </p>

                  <div className="mt-3 flex items-end gap-3">

                    <span className="text-6xl font-bold tracking-tight">
                      {scenarioResult.shelfLife}
                    </span>

                    <span className="pb-2 text-sm font-semibold text-[#667067]">
                      days
                    </span>

                  </div>
                </div>

                <div
                  className={`rounded-full px-4 py-2 text-sm font-bold ${
                    scenarioResult.targetAchieved
                      ? "bg-[#EAF4DF] text-[#547136]"
                      : "bg-[#FFF0E9] text-[#9B5B38]"
                  }`}
                >
                  {scenarioResult.targetAchieved
                    ? "Target achieved"
                    : "Below target"}
                </div>
              </div>

              <div className="mt-6 h-3 overflow-hidden rounded-full bg-[#EEEAE0]">

                <div
                  className="h-full rounded-full bg-[#8FAF62] transition-all"
                  style={{
                    width: `${Math.min(
                      (scenarioResult.shelfLife /
                        Math.max(
                          targetShelfLife,
                          1
                        )) *
                        100,
                      100
                    )}%`,
                  }}
                />

              </div>

              <div className="mt-3 flex justify-between text-sm">

                <span className="text-[#667067]">
                  Baseline:{" "}
                  <strong className="text-[#17231D]">
                    {baseShelfLife} days
                  </strong>
                </span>

                <span className="font-bold">
                  Target:{" "}
                  {targetShelfLife} days
                </span>

              </div>
            </div>

            {/* Impact */}

            <div className="rounded-3xl border border-[#D9D4C7] bg-white p-6 shadow-sm">

              <h2 className="text-xl font-bold">
                Scenario impact
              </h2>

              <div className="mt-5 grid gap-4 sm:grid-cols-3">

                <div className="rounded-2xl bg-[#F7F4EC] p-4">
                  <p className="text-xs text-[#8A918B]">
                    Temperature
                  </p>

                  <p className="mt-2 font-bold">
                    {scenarioResult.temperatureImpact}
                  </p>
                </div>

                <div className="rounded-2xl bg-[#F7F4EC] p-4">
                  <p className="text-xs text-[#8A918B]">
                    Film thickness
                  </p>

                  <p className="mt-2 font-bold">
                    {scenarioResult.thicknessImpact}
                  </p>
                </div>

                <div className="rounded-2xl bg-[#F7F4EC] p-4">
                  <p className="text-xs text-[#8A918B]">
                    Humidity
                  </p>

                  <p className="mt-2 font-bold">
                    {scenarioResult.humidityImpact}
                  </p>
                </div>

              </div>
            </div>

            {/* Performance */}

            <div className="rounded-3xl border border-[#D9D4C7] bg-white p-6 shadow-sm">

              <h2 className="text-xl font-bold">
                Package response
              </h2>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">

                <div className="rounded-2xl border border-[#E3DED2] p-4">

                  <p className="text-xs text-[#8A918B]">
                    Mechanical strength
                  </p>

                  <p className="mt-2 font-bold">
                    {
                      scenarioResult
                        .performance
                        .mechanicalStrength
                    }
                  </p>

                </div>

                <div className="rounded-2xl border border-[#E3DED2] p-4">

                  <p className="text-xs text-[#8A918B]">
                    Barrier performance
                  </p>

                  <p className="mt-2 font-bold">
                    {
                      scenarioResult
                        .performance
                        .barrierPerformance
                    }
                  </p>

                </div>

              </div>
            </div>

            {/* Navigation */}

            <div className="flex flex-col gap-3 sm:flex-row sm:justify-between">

              <button
                onClick={() =>
                  navigate("/simulator", {
                    state: {
                      foodProfile,
                      recommendation:
                        incomingDesign,
                      reasoning:
                        state.reasoning || [],
                      engineVersion:
                        state.engineVersion,
                    },
                  })
                }
                className="rounded-xl border border-[#CFC9BC] bg-white px-5 py-3 text-sm font-semibold text-[#17231D]"
              >
                Back to Test Kitchen
              </button>

              <button
                onClick={saveScenario}
                className="rounded-xl bg-[#17231D] px-6 py-3 text-sm font-bold text-white"
              >
                Generate Lab Report →
              </button>

            </div>

          </div>
        </div>
      </div>
    </div>
  );
}