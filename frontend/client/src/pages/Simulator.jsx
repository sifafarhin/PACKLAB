import { useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Box,
  CheckCircle2,
  Gauge,
  Layers3,
  Package,
  ShieldCheck,
  Thermometer,
  Wind,
} from "lucide-react";

import PageContainer from "../components/layout/PageContainer";
import Panel from "../components/ui/Panel";
import FreshnessWindow from "../packaging/FreshnessWindow";
import ShelfLifeChart from "../charts/ShelfLifeChart";

export default function Simulator() {
  const location = useLocation();
  const navigate = useNavigate();

  /*
   * ---------------------------------------------------------
   * ACTUAL PACKLAB DESIGN
   * ---------------------------------------------------------
   *
   * Compare & Optimize sends the selected design here.
   *
   * We keep the complete engineering context so the next
   * stage — Scenario Lab — can continue from this experiment.
   */

  const {
    foodProfile,
    recommendation,
    reasoning = [],
    engineVersion,
  } = location.state || {};

  /*
   * ---------------------------------------------------------
   * NO DESIGN LOADED
   * ---------------------------------------------------------
   */

  if (!foodProfile || !recommendation) {
    return (
      <PageContainer
        eyebrow="Test Kitchen"
        title="No package design loaded"
        description="Create a packaging design in PackLab Studio before running a simulation."
      >
        <Panel>
          <div className="py-12 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#E8EFDE] text-[#58713D]">
              <Package size={28} />
            </div>

            <h2 className="mt-5 text-2xl font-black">
              Your package design is not loaded yet.
            </h2>

            <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-[#77746A]">
              Open a packaging design from Compare & Optimize before
              running a Test Kitchen experiment.
            </p>

            <button
              onClick={() => navigate("/compare")}
              className="mt-6 inline-flex items-center gap-2 rounded-2xl bg-[#17231D] px-5 py-3.5 text-sm font-black text-white transition hover:-translate-y-0.5"
            >
              Back to Compare & Optimize
              <ArrowRight size={16} />
            </button>
          </div>
        </Panel>
      </PageContainer>
    );
  }

  /*
   * ---------------------------------------------------------
   * REAL FOOD PROFILE VALUES
   * ---------------------------------------------------------
   */

  const foodName =
    foodProfile.commodityType || "Unknown food";

  const targetShelfLife =
    Number(foodProfile.desiredShelfLife) || 1;

  const baseTemperature =
    Number(foodProfile.storageTemperature) || 4;

  const baseThickness =
    Number(recommendation.thickness?.value) || 60;

  const baseShelfLife =
    Number(
      recommendation.estimatedShelfLife?.value
    ) || targetShelfLife;

  /*
   * ---------------------------------------------------------
   * SIMULATION CONTROLS
   * ---------------------------------------------------------
   */

  const [temperature, setTemperature] =
    useState(baseTemperature);

  const [thickness, setThickness] =
    useState(baseThickness);

  /*
   * ---------------------------------------------------------
   * SIMULATION MODEL
   * ---------------------------------------------------------
   *
   * This starts from the actual engineering result and
   * applies controlled what-if changes.
   *
   * This is intentionally a screening model.
   */

  const predicted = useMemo(() => {
    let result = baseShelfLife;

    /*
     * Temperature effect
     *
     * Higher temperature -> shorter freshness.
     * Lower temperature -> modest improvement.
     */

    const temperatureDifference =
      temperature - baseTemperature;

    if (temperatureDifference > 0) {
      result -= temperatureDifference * 0.45;
    }

    if (temperatureDifference < 0) {
      result +=
        Math.abs(temperatureDifference) * 0.18;
    }

    /*
     * Thickness effect
     *
     * Thicker film gives a modest screening improvement.
     */

    const thicknessDifference =
      thickness - baseThickness;

    result += thicknessDifference * 0.035;

    /*
     * Keep simulation realistic.
     */

    result = Math.max(1, result);

    result = Math.min(
      result,
      Math.max(
        targetShelfLife * 1.25,
        targetShelfLife + 7
      )
    );

    return Number(result.toFixed(1));
  }, [
    baseShelfLife,
    baseTemperature,
    baseThickness,
    temperature,
    thickness,
    targetShelfLife,
  ]);

  /*
   * ---------------------------------------------------------
   * TARGET PERFORMANCE
   * ---------------------------------------------------------
   */

  const performance = Math.min(
    100,
    Math.round(
      (predicted / targetShelfLife) * 100
    )
  );

  const targetMet =
    predicted >= targetShelfLife;

  /*
   * ---------------------------------------------------------
   * DIFFERENCE FROM ORIGINAL DESIGN
   * ---------------------------------------------------------
   */

  const shelfLifeChange = Number(
    (predicted - baseShelfLife).toFixed(1)
  );

  /*
   * ---------------------------------------------------------
   * CURRENT TEST KITCHEN STATE
   * ---------------------------------------------------------
   *
   * This is passed directly to Scenario Lab.
   *
   * IMPORTANT:
   * We do NOT navigate back to Compare from here.
   */

  const simulationContext = {
    foodProfile,
    recommendation,
    reasoning,
    engineVersion,

    design: recommendation,

    simulation: {
      temperature,
      thickness,
      predictedShelfLife: predicted,
      shelfLife: predicted,
      targetShelfLife,
      performance,
      targetMet,
      shelfLifeChange,
    },

    baseline: {
      temperature: baseTemperature,
      thickness: baseThickness,
      shelfLife: baseShelfLife,
      targetShelfLife,
    },

    source: "test-kitchen",
  };

  /*
   * ---------------------------------------------------------
   * CONTINUE TO SCENARIO LAB
   * ---------------------------------------------------------
   */

  const openScenarioLab = () => {
    navigate("/scenarios", {
      state: simulationContext,
    });
  };

  /*
   * ---------------------------------------------------------
   * BACK TO COMPARE & OPTIMIZE
   * ---------------------------------------------------------
   *
   * This is only a back-navigation action.
   * It is NOT part of the forward workflow.
   */

  const backToCompare = () => {
    navigate("/compare", {
      state: {
        foodProfile,
        recommendation,
        selectedDesign: recommendation,
        reasoning,
        engineVersion,
      },
    });
  };

  return (
    <PageContainer
      eyebrow="Test Kitchen"
      title="What happens if?"
      description={`Experiment with ${foodName}'s packaging conditions and see how the predicted freshness window responds.`}
    >
      {/* ---------------------------------------------------
          DESIGN LOADED
      --------------------------------------------------- */}

      <section className="mb-6 rounded-[28px] border border-[#17231D]/8 bg-white p-5 shadow-sm">
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E8EFDE] text-[#58713D]">
              <Package size={22} />
            </div>

            <div>
              <p className="text-[9px] font-black uppercase tracking-[0.2em] text-[#8FAF62]">
                Loaded packaging design
              </p>

              <h2 className="mt-1 text-xl font-black">
                {recommendation.material}
              </h2>

              <p className="mt-1 text-xs text-[#858176]">
                {recommendation.materialCategory ||
                  "Packaging structure"}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <LoadedMetric
              icon={Layers3}
              label="Thickness"
              value={`${baseThickness} ${
                recommendation.thickness?.unit ||
                "µm"
              }`}
            />

            <LoadedMetric
              icon={ShieldCheck}
              label="Moisture"
              value={
                recommendation
                  .barrierRequirements?.moisture ||
                "—"
              }
            />

            <LoadedMetric
              icon={Wind}
              label="Gas"
              value={
                recommendation
                  .barrierRequirements?.gas ||
                "—"
              }
            />

            <LoadedMetric
              icon={Gauge}
              label="Base shelf life"
              value={`${baseShelfLife} days`}
            />
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------
          MAIN SIMULATOR
      --------------------------------------------------- */}

      <div className="grid gap-6 lg:grid-cols-[0.7fr_1.3fr]">
        {/* -------------------------------------------------
            CONTROLS
        ------------------------------------------------- */}

        <Panel title="Simulation controls">
          <div className="space-y-8">
            <Slider
              label="Storage temperature"
              value={temperature}
              min={0}
              max={30}
              suffix="°C"
              onChange={setTemperature}
            />

            <Slider
              label="Film thickness"
              value={thickness}
              min={40}
              max={140}
              suffix=" µm"
              onChange={setThickness}
            />

            {/* Original design */}

            <div className="rounded-2xl border border-[#17231D]/8 bg-[#F7F4EC] p-5">
              <p className="text-[9px] font-black uppercase tracking-[0.2em] text-[#8FAF62]">
                Original design
              </p>

              <div className="mt-4 grid grid-cols-2 gap-3">
                <MiniValue
                  label="Temperature"
                  value={`${baseTemperature}°C`}
                />

                <MiniValue
                  label="Thickness"
                  value={`${baseThickness} µm`}
                />

                <MiniValue
                  label="Shelf life"
                  value={`${baseShelfLife} days`}
                />

                <MiniValue
                  label="Target"
                  value={`${targetShelfLife} days`}
                />
              </div>
            </div>

            {/* Current simulation */}

            <div className="rounded-2xl bg-[#17231D] p-5 text-white">
              <p className="text-xs font-bold uppercase tracking-wider text-[#A9BE87]">
                Simulation result
              </p>

              <p className="mt-2 text-3xl font-black">
                {predicted} days
              </p>

              <p className="mt-2 text-sm leading-6 text-white/60">
                Estimated freshness window under the
                selected experimental conditions.
              </p>

              <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
                <span className="text-xs text-white/40">
                  Change from original
                </span>

                <span
                  className={`text-sm font-black ${
                    shelfLifeChange >= 0
                      ? "text-[#A9BE87]"
                      : "text-[#E7A46B]"
                  }`}
                >
                  {shelfLifeChange >= 0
                    ? "+"
                    : ""}
                  {shelfLifeChange} days
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-2xl bg-[#EEF2E6] p-4">
              <Thermometer
                size={18}
                className="shrink-0 text-[#64804B]"
              />

              <p className="text-xs leading-5 text-[#5E6A52]">
                The simulator is a rule-based screening tool.
                It does not replace laboratory shelf-life
                validation.
              </p>
            </div>
          </div>
        </Panel>

        {/* -------------------------------------------------
            RESULTS
        ------------------------------------------------- */}

        <div className="space-y-6">
          <FreshnessWindow
            predicted={predicted}
            target={targetShelfLife}
          />

          {/* Package currently being tested */}

          <Panel
            title="Package under test"
            subtitle="The engineering design currently loaded into the Test Kitchen."
          >
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              <DesignValue
                icon={Box}
                label="Material"
                value={recommendation.material}
              />

              <DesignValue
                icon={Layers3}
                label="Film thickness"
                value={`${thickness} ${
                  recommendation.thickness?.unit ||
                  "µm"
                }`}
              />

              <DesignValue
                icon={ShieldCheck}
                label="Moisture barrier"
                value={
                  recommendation
                    .barrierRequirements?.moisture ||
                  "—"
                }
              />

              <DesignValue
                icon={Wind}
                label="Gas permeability"
                value={
                  recommendation.performance
                    ?.gasPermeability ||
                  "—"
                }
              />

              <DesignValue
                icon={Package}
                label="Mechanical strength"
                value={
                  recommendation.performance
                    ?.mechanicalStrength ||
                  "—"
                }
              />

              <DesignValue
                icon={CheckCircle2}
                label="Sealability"
                value={
                  recommendation.performance
                    ?.sealability ||
                  "—"
                }
              />
            </div>
          </Panel>

          {/* Performance */}

          <Panel
            title="Simulation performance"
            subtitle="How the current experiment compares with the requested freshness target."
          >
            <div className="rounded-2xl bg-[#F7F4EC] p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-[#858176]">
                    Freshness performance
                  </p>

                  <p className="mt-1 text-3xl font-black">
                    {performance}%
                  </p>
                </div>

                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-2xl ${
                    targetMet
                      ? "bg-[#E8EFDE] text-[#64804B]"
                      : "bg-[#F9E8DD] text-[#C66F3F]"
                  }`}
                >
                  {targetMet ? (
                    <CheckCircle2 size={22} />
                  ) : (
                    <Gauge size={22} />
                  )}
                </div>
              </div>

              <div className="mt-5 h-4 overflow-hidden rounded-full bg-[#E4E1D8]">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${
                    targetMet
                      ? "bg-[#8FAF62]"
                      : "bg-[#E7A46B]"
                  }`}
                  style={{
                    width: `${performance}%`,
                  }}
                />
              </div>

              <div className="mt-4 flex justify-between text-xs">
                <span className="text-[#858176]">
                  Predicted
                </span>

                <span className="font-black">
                  {predicted} days
                </span>
              </div>

              <div className="mt-2 flex justify-between text-xs">
                <span className="text-[#858176]">
                  Required
                </span>

                <span className="font-black">
                  {targetShelfLife} days
                </span>
              </div>

              <div
                className={`mt-5 rounded-2xl p-4 text-sm font-bold ${
                  targetMet
                    ? "bg-[#E8EFDE] text-[#5E7745]"
                    : "bg-[#F9E8DD] text-[#A85E39]"
                }`}
              >
                {targetMet
                  ? "✓ This packaging experiment meets the requested freshness target."
                  : "This packaging experiment needs further optimization to reach the target."}
              </div>
            </div>
          </Panel>

          {/* Chart */}

          <Panel
            title="Freshness curve"
            subtitle="Illustrative simulation view"
          >
            <ShelfLifeChart />
          </Panel>
        </div>
      </div>

      {/* ---------------------------------------------------
          BOTTOM ACTIONS
      --------------------------------------------------- */}

      <div className="mt-8 flex flex-col gap-3 pb-10 sm:flex-row sm:items-center sm:justify-between">
        {/* BACK ONLY — NOT PART OF FORWARD FLOW */}

        <button
          onClick={backToCompare}
          className="inline-flex items-center justify-center gap-2 rounded-2xl border border-[#17231D]/10 bg-white px-5 py-3 text-xs font-black text-[#66635B] transition hover:-translate-y-0.5 hover:shadow-md"
        >
          <ArrowLeft size={14} />
          Back to Compare & Optimize
        </button>

        {/* FORWARD FLOW */}

        <button
          onClick={openScenarioLab}
          className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#17231D] px-5 py-3.5 text-xs font-black text-white transition hover:-translate-y-0.5 hover:bg-[#26382D]"
        >
          Run What-if Scenario
          <ArrowRight size={15} />
        </button>
      </div>
    </PageContainer>
  );
}

/*
|------------------------------------------------------------------
| SLIDER
|------------------------------------------------------------------
*/

function Slider({
  label,
  value,
  min,
  max,
  suffix,
  onChange,
}) {
  return (
    <div>
      <div className="mb-2 flex justify-between">
        <span className="text-sm font-bold">
          {label}
        </span>

        <span className="font-black text-[#8FAF62]">
          {value}
          {suffix}
        </span>
      </div>

      <input
        className="w-full accent-[#8FAF62]"
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(event) =>
          onChange(Number(event.target.value))
        }
      />

      <div className="mt-1 flex justify-between text-[9px] font-bold uppercase tracking-wider text-[#AAA69C]">
        <span>
          {min}
          {suffix}
        </span>

        <span>
          {max}
          {suffix}
        </span>
      </div>
    </div>
  );
}

/*
|------------------------------------------------------------------
| LOADED METRIC
|------------------------------------------------------------------
*/

function LoadedMetric({
  icon: Icon,
  label,
  value,
}) {
  return (
    <div className="rounded-2xl bg-[#F7F4EC] px-4 py-3">
      <div className="flex items-center gap-2">
        <Icon
          size={14}
          className="text-[#8FAF62]"
        />

        <span className="text-[9px] font-black uppercase tracking-wider text-[#AAA69C]">
          {label}
        </span>
      </div>

      <p className="mt-1 text-xs font-black capitalize text-[#35342F]">
        {value || "—"}
      </p>
    </div>
  );
}

/*
|------------------------------------------------------------------
| MINI VALUE
|------------------------------------------------------------------
*/

function MiniValue({ label, value }) {
  return (
    <div>
      <p className="text-[9px] font-black uppercase tracking-wider text-[#AAA69C]">
        {label}
      </p>

      <p className="mt-1 text-sm font-black text-[#35342F]">
        {value}
      </p>
    </div>
  );
}

/*
|------------------------------------------------------------------
| DESIGN VALUE
|------------------------------------------------------------------
*/

function DesignValue({
  icon: Icon,
  label,
  value,
}) {
  return (
    <div className="rounded-2xl border border-[#17231D]/8 bg-[#F7F4EC] p-4">
      <div className="flex items-center gap-2">
        <Icon
          size={15}
          className="text-[#64804B]"
        />

        <p className="text-[9px] font-black uppercase tracking-wider text-[#AAA69C]">
          {label}
        </p>
      </div>

      <p className="mt-2 text-sm font-black capitalize text-[#35342F]">
        {value || "—"}
      </p>
    </div>
  );
}