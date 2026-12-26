import { useLocation, useNavigate } from "react-router-dom";

import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  CircleDot,
  Clock3,
  Droplets,
  Gauge,
  Leaf,
  Package,
  ShieldCheck,
  Sparkles,
  Thermometer,
  Wind,
} from "lucide-react";

/*
|--------------------------------------------------------------------------
| FOOD IMAGES
|--------------------------------------------------------------------------
*/

const FOOD_IMAGES = {
  strawberry:
    "https://images.unsplash.com/photo-1464965911861-746a04b4bca6?auto=format&fit=crop&w=1000&q=85",

  tomato:
    "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?auto=format&fit=crop&w=1000&q=85",

  apple:
    "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?auto=format&fit=crop&w=1000&q=85",

  mango:
    "https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&w=1000&q=85",

  banana:
    "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=1000&q=85",

  potato:
    "https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=1000&q=85",

  carrot:
    "https://images.unsplash.com/photo-1445282768818-728615cc910a?auto=format&fit=crop&w=1000&q=85",

  default:
    "https://images.unsplash.com/photo-1498837167922-ddd27525bca6?auto=format&fit=crop&w=1000&q=85",
};

/*
|--------------------------------------------------------------------------
| FOOD IMAGE FUNCTION
|--------------------------------------------------------------------------
*/

function getFoodImage(foodName = "") {
  const name = String(foodName).toLowerCase().trim();

  if (name.includes("strawberry")) {
    return FOOD_IMAGES.strawberry;
  }

  if (name.includes("tomato")) {
    return FOOD_IMAGES.tomato;
  }

  if (name.includes("apple")) {
    return FOOD_IMAGES.apple;
  }

  // Supports both "mango" and the common typo "mongo"
  if (name.includes("mango") || name.includes("mongo")) {
    return FOOD_IMAGES.mango;
  }

  if (name.includes("banana")) {
    return FOOD_IMAGES.banana;
  }

  if (name.includes("potato")) {
    return FOOD_IMAGES.potato;
  }

  if (name.includes("carrot")) {
    return FOOD_IMAGES.carrot;
  }

  return FOOD_IMAGES.default;
}

/*
|--------------------------------------------------------------------------
| STUDIO
|--------------------------------------------------------------------------
*/

export default function Studio() {
  const location = useLocation();
  const navigate = useNavigate();

  const {
  foodProfile,
  foodProfileId,
  recommendation,
  reasoning,
  engineVersion,
} = location.state || {};
  /*
  |--------------------------------------------------------------------------
  | NO DATA
  |--------------------------------------------------------------------------
  */

  if (!foodProfile || !recommendation) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#F7F4EC] p-6">
        <div className="max-w-md rounded-[30px] border border-[#17231D]/8 bg-white p-8 text-center shadow-xl">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#E7EEDB] text-[#58713D]">
            <Package size={27} />
          </div>

          <h1 className="mt-5 text-2xl font-black">
            No packaging design yet.
          </h1>

          <p className="mt-3 text-sm leading-6 text-[#77746A]">
            Start by creating a food passport so the PackLab
            engineering engine can generate a packaging recommendation.
          </p>

          <button
            onClick={() => navigate("/food-profile")}
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-2xl bg-[#17231D] px-5 py-3.5 text-sm font-black text-white transition hover:-translate-y-0.5"
          >
            Create food passport
            <ArrowRight size={16} />
          </button>
        </div>
      </main>
    );
  }

  /*
  |--------------------------------------------------------------------------
  | FOOD DATA
  |--------------------------------------------------------------------------
  */

  const foodName = foodProfile.commodityType || "Food";
  const image = getFoodImage(foodName);

  /*
  |--------------------------------------------------------------------------
  | SHELF LIFE
  |--------------------------------------------------------------------------
  */

  const shelfLife =
    Number(recommendation.estimatedShelfLife?.value) || 0;

  const targetShelfLife =
    Number(foodProfile.desiredShelfLife) || 0;

  const shelfProgress =
    targetShelfLife > 0
      ? Math.min(
          100,
          Math.round(
            (shelfLife / targetShelfLife) * 100
          )
        )
      : 0;

  const targetMet = shelfLife >= targetShelfLife;

  /*
  |--------------------------------------------------------------------------
  | COPILOT CONTEXT
  |--------------------------------------------------------------------------
  */

  const copilotContext = {
    foodProfile,
    recommendation,
    reasoning,
    engineVersion,
  };

  /*
  |--------------------------------------------------------------------------
  | NAVIGATION TO COMPARE & OPTIMIZE
  |--------------------------------------------------------------------------
  */

  const openCompare = () => {
  navigate("/compare", {
    state: {
      foodProfile,
      foodProfileId,
      profile: foodProfile,
      recommendation,
      selectedDesign: recommendation,
      reasoning,
      engineVersion,
    },
  });
};
  /*
  |--------------------------------------------------------------------------
  | RENDER
  |--------------------------------------------------------------------------
  */

  return (
    <main className="min-h-screen overflow-hidden bg-[#F7F4EC] text-[#17231D]">

      {/* Background */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-40 top-20 h-[420px] w-[420px] rounded-full bg-[#8FAF62]/10 blur-3xl animate-[studioFloat_13s_ease-in-out_infinite]" />

        <div className="absolute right-[-150px] top-[30%] h-[440px] w-[440px] rounded-full bg-[#6FA7A0]/10 blur-3xl animate-[studioFloat_16s_ease-in-out_infinite_reverse]" />

        <div className="absolute bottom-[-180px] left-[35%] h-[400px] w-[400px] rounded-full bg-[#E7A46B]/10 blur-3xl" />
      </div>

      {/* Header */}
      <header className="relative z-20 border-b border-[#17231D]/8 bg-[#F7F4EC]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-[1500px] items-center justify-between px-5 py-4 lg:px-8">

          <button
            onClick={() => navigate("/food-profile")}
            className="flex items-center gap-3"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#17231D] text-white">
              <ArrowLeft size={18} />
            </div>

            <div className="text-left">
              <p className="text-[9px] font-black uppercase tracking-[0.2em] text-[#8FAF62]">
                PackLab Studio
              </p>

              <p className="text-lg font-black">
                Packaging Design
              </p>
            </div>
          </button>

          <div
            className={`flex items-center gap-2 rounded-full border px-3 py-2 ${
              targetMet
                ? "border-[#8FAF62]/20 bg-[#E8EFDE]"
                : "border-[#E7A46B]/20 bg-[#FFF0E5]"
            }`}
          >
            {targetMet ? (
              <CheckCircle2
                size={14}
                className="text-[#64804B]"
              />
            ) : (
              <CircleDot
                size={14}
                className="text-[#C46D3B]"
              />
            )}

            <span
              className={`text-[9px] font-black uppercase tracking-wider ${
                targetMet
                  ? "text-[#597044]"
                  : "text-[#A85C32]"
              }`}
            >
              {targetMet
                ? "Analysis Complete"
                : "Optimization Needed"}
            </span>
          </div>
        </div>
      </header>

      <div className="relative z-10 mx-auto max-w-[1500px] px-5 py-8 lg:px-8">

        {/* Heading */}
        <section className="mb-8">
          <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">

            <div>
              <p className="text-[10px] font-black uppercase tracking-[0.22em] text-[#8FAF62]">
                02 · Packaging Design
              </p>

              <h1 className="mt-2 text-4xl font-black tracking-[-0.04em] sm:text-5xl lg:text-6xl">
                Meet your
                <span className="block text-[#6C8750]">
                  package.
                </span>
              </h1>

              <p className="mt-4 max-w-2xl text-base leading-7 text-[#77746A]">
                PackLab has translated the food profile into a
                packaging recommendation using the current engineering engine.
              </p>
            </div>

            <button
              onClick={() =>
                navigate("/copilot", {
                  state: {
                    context: copilotContext,
                  },
                })
              }
              className="group flex items-center gap-3 self-start rounded-2xl border border-[#17231D]/8 bg-white px-5 py-3 text-sm font-black shadow-sm transition hover:-translate-y-1 hover:shadow-lg lg:self-auto"
            >
              <Sparkles
                size={16}
                className="text-[#8FAF62]"
              />

              Ask Lab Assistant

              <ArrowRight
                size={15}
                className="transition group-hover:translate-x-1"
              />
            </button>
          </div>
        </section>

        {/* Hero */}
        <section className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">

          {/* Food visual */}
          <div className="relative min-h-[570px] overflow-hidden rounded-[36px] bg-[#17231D] text-white shadow-[0_30px_90px_rgba(23,35,29,0.16)]">

            <img
              src={image}
              alt={foodName}
              className="absolute inset-0 h-full w-full object-cover opacity-35 transition duration-700"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#17231D] via-[#17231D]/70 to-[#17231D]/10" />

            <div className="absolute right-[-40px] top-[-40px] h-64 w-64 rounded-full border border-white/10 animate-[packageSpin_25s_linear_infinite]" />

            <div className="absolute right-10 top-10 h-40 w-40 rounded-full border border-[#A9BE87]/15" />

            <div className="absolute bottom-8 left-8 right-8">

              <div className="flex items-center justify-between">

                <div>
                  <p className="text-[9px] font-black uppercase tracking-[0.2em] text-[#A9BE87]">
                    Food Passport
                  </p>

                  <h2 className="mt-2 text-4xl font-black">
                    {foodName}
                  </h2>
                </div>

                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/10 backdrop-blur">
                  <Package
                    size={23}
                    className="text-[#A9BE87]"
                  />
                </div>
              </div>

              <div className="mt-7 grid grid-cols-2 gap-3">

                <DarkMetric
                  icon={Droplets}
                  label="Moisture"
                  value={`${foodProfile.moistureContent ?? "—"}%`}
                />

                <DarkMetric
                  icon={Gauge}
                  label="pH"
                  value={foodProfile.pH ?? "—"}
                />

                <DarkMetric
                  icon={Wind}
                  label="Respiration"
                  value={foodProfile.respirationRate ?? "—"}
                />

                <DarkMetric
                  icon={Thermometer}
                  label="Temperature"
                  value={`${foodProfile.storageTemperature ?? "—"}°C`}
                />

              </div>
            </div>
          </div>

          {/* Recommendation */}
          <div className="space-y-6">

            <section className="relative overflow-hidden rounded-[36px] border border-[#17231D]/8 bg-white p-6 shadow-[0_20px_70px_rgba(23,35,29,0.06)] lg:p-8">

              <div className="absolute right-[-60px] top-[-60px] h-48 w-48 rounded-full bg-[#8FAF62]/8 blur-3xl" />

              <div className="relative">

                <div className="flex items-start justify-between gap-5">

                  <div>
                    <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#8FAF62]">
                      Recommended structure
                    </p>

                    <h2 className="mt-2 text-4xl font-black tracking-tight">
                      {recommendation.material || "—"}
                    </h2>

                    <p className="mt-2 text-sm text-[#858176]">
                      {recommendation.materialCategory || "Packaging material"}
                    </p>
                  </div>

                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${
                      targetMet
                        ? "bg-[#E6EDD8] text-[#58713D]"
                        : "bg-[#FFF0E5] text-[#B96837]"
                    }`}
                  >
                    {targetMet ? (
                      <Check size={22} />
                    ) : (
                      <Gauge size={22} />
                    )}
                  </div>
                </div>

                {/* Recipe */}
                <div className="mt-7 grid gap-3 sm:grid-cols-3">

                  <Spec
                    label="Thickness"
                    value={`${recommendation.thickness?.value ?? "—"} ${
                      recommendation.thickness?.unit ?? ""
                    }`}
                  />

                  <Spec
                    label="Moisture barrier"
                    value={
                      recommendation.barrierRequirements?.moisture || "—"
                    }
                  />

                  <Spec
                    label="Gas barrier"
                    value={
                      recommendation.barrierRequirements?.gas || "—"
                    }
                  />

                  <Spec
                    label="Sealability"
                    value={
                      recommendation.performance?.sealability || "—"
                    }
                  />

                  <Spec
                    label="Mechanical"
                    value={
                      recommendation.performance?.mechanicalStrength || "—"
                    }
                  />

                  <Spec
                    label="Gas permeability"
                    value={
                      recommendation.performance?.gasPermeability || "—"
                    }
                  />

                </div>

                {/* Oxygen sensitivity */}
                {recommendation.oxygenSensitivity && (
                  <div className="mt-5 rounded-[24px] border border-[#17231D]/8 bg-[#F6F4ED] p-5">

                    <div className="flex items-center justify-between">

                      <div>
                        <p className="text-[9px] font-black uppercase tracking-[0.2em] text-[#8FAF62]">
                          Oxygen sensitivity
                        </p>

                        <p className="mt-1 text-lg font-black capitalize">
                          {String(
                            recommendation.oxygenSensitivity.level ||
                              recommendation.oxygenSensitivity
                          )}
                        </p>
                      </div>

                      <ShieldCheck
                        size={21}
                        className="text-[#6D8951]"
                      />

                    </div>
                  </div>
                )}

                {/* MAP */}
                {recommendation.map?.suitable && (
                  <div className="mt-5 rounded-[24px] bg-[#17231D] p-5 text-white">

                    <div className="flex items-center justify-between">

                      <div>
                        <p className="text-[9px] font-black uppercase tracking-[0.2em] text-[#A9BE87]">
                          MAP recommendation
                        </p>

                        <p className="mt-1 text-lg font-black">
                          Modified atmosphere suitable
                        </p>
                      </div>

                      <Wind
                        size={21}
                        className="text-[#A9BE87]"
                      />
                    </div>

                    <div className="mt-5 grid grid-cols-3 gap-2">

                      <MapValue
                        label="O₂"
                        value={recommendation.map.oxygen}
                      />

                      <MapValue
                        label="CO₂"
                        value={recommendation.map.carbonDioxide}
                      />

                      <MapValue
                        label="N₂"
                        value={recommendation.map.nitrogen}
                      />

                    </div>

                    <p className="mt-4 text-xs leading-5 text-white/50">
                      {recommendation.map.note}
                    </p>

                  </div>
                )}

              </div>
            </section>

            {/* Shelf life */}
            <section className="rounded-[32px] border border-[#17231D]/8 bg-white p-6 shadow-sm">

              <div className="flex items-start justify-between">

                <div>
                  <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#8FAF62]">
                    Freshness window
                  </p>

                  <h2 className="mt-1 text-xl font-black">
                    Predicted shelf life
                  </h2>
                </div>

                <div
                  className={`flex h-11 w-11 items-center justify-center rounded-2xl ${
                    targetMet
                      ? "bg-[#E8F0DF] text-[#64804B]"
                      : "bg-[#FFF0E5] text-[#B96837]"
                  }`}
                >
                  {targetMet ? (
                    <CheckCircle2 size={19} />
                  ) : (
                    <Clock3 size={19} />
                  )}
                </div>

              </div>

              <div className="mt-6 flex items-end gap-3">

                <span className="text-5xl font-black">
                  {shelfLife}
                </span>

                <span className="mb-2 text-sm font-bold text-[#858176]">
                  {recommendation.estimatedShelfLife?.unit || "days"}
                </span>

                <span className="mb-2 ml-auto rounded-full bg-[#E9F0DE] px-3 py-1 text-[10px] font-black text-[#5E7745]">
                  Target {targetShelfLife} days
                </span>

              </div>

              <div className="mt-5 h-4 overflow-hidden rounded-full bg-[#EAE7DE]">

                <div
                  className={`h-full rounded-full transition-all duration-1000 ${
                    targetMet
                      ? "bg-gradient-to-r from-[#8FAF62] to-[#B5C98F]"
                      : "bg-gradient-to-r from-[#E7A46B] to-[#D9905A]"
                  }`}
                  style={{
                    width: `${shelfProgress}%`,
                  }}
                />

              </div>

              <div className="mt-2 flex justify-between text-[9px] font-black uppercase tracking-wider text-[#AAA69C]">
                <span>Target</span>

                <span>
                  {shelfProgress}% coverage
                </span>
              </div>

              <div
                className={`mt-4 rounded-2xl px-4 py-3 text-xs font-bold ${
                  targetMet
                    ? "bg-[#EAF2DF] text-[#5F7748]"
                    : "bg-[#FFF0E5] text-[#A45E35]"
                }`}
              >
                {targetMet
                  ? "✓ This packaging design meets the requested freshness target."
                  : "This packaging design needs further optimization to reach the target."}
              </div>

            </section>
          </div>
        </section>

        {/* Performance */}
        <section className="mt-6">

          <div className="mb-5">
            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#8FAF62]">
              Engineering profile
            </p>

            <h2 className="mt-1 text-2xl font-black">
              How the package behaves
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

            <PerformanceCard
              icon={ShieldCheck}
              label="Moisture barrier"
              value={
                recommendation.barrierRequirements?.moisture
              }
            />

            <PerformanceCard
              icon={Wind}
              label="Gas permeability"
              value={
                recommendation.performance?.gasPermeability
              }
            />

            <PerformanceCard
              icon={Package}
              label="Mechanical strength"
              value={
                recommendation.performance?.mechanicalStrength
              }
            />

            <PerformanceCard
              icon={Leaf}
              label="Sustainability"
              value={`${recommendation.sustainabilityScore ?? "—"}/100`}
            />

          </div>
        </section>

        {/* Reasoning */}
        <section className="mt-10 grid gap-6 lg:grid-cols-[1fr_0.65fr]">

          <div className="rounded-[32px] border border-[#17231D]/8 bg-white p-6 shadow-sm lg:p-8">

            <div className="flex items-center gap-3">

              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E8EFDE] text-[#58713D]">
                <Sparkles size={17} />
              </div>

              <div>
                <p className="text-[9px] font-black uppercase tracking-[0.2em] text-[#8FAF62]">
                  Explainable recommendation
                </p>

                <h2 className="text-xl font-black">
                  Why PackLab chose this
                </h2>
              </div>

            </div>

            <div className="mt-7 space-y-4">

              {(reasoning || []).map(
                (item, index) => (
                  <div
                    key={`${item}-${index}`}
                    className="group flex gap-4"
                  >

                    <div className="relative flex flex-col items-center">

                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#E9F0DE] text-[#64804B]">
                        <span className="text-[10px] font-black">
                          {index + 1}
                        </span>
                      </div>

                      {index < reasoning.length - 1 && (
                        <div className="mt-1 h-full w-px bg-[#E5E1D8]" />
                      )}

                    </div>

                    <div className="pb-5">
                      <p className="text-sm leading-7 text-[#5E5B54]">
                        {item}
                      </p>
                    </div>

                  </div>
                )
              )}

            </div>
          </div>

          {/* Design summary */}
          <div className="relative overflow-hidden rounded-[32px] bg-[#17231D] p-7 text-white">

            <div className="absolute -right-20 -top-20 h-48 w-48 rounded-full bg-[#8FAF62]/15 blur-3xl" />

            <div className="relative">

              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#A9BE87]">
                Design summary
              </p>

              <h2 className="mt-2 text-2xl font-black">
                Ready for comparison?
              </h2>

              <div className="mt-6 space-y-3">

                <SummaryRow
                  label="Material"
                  value={recommendation.material}
                />

                <SummaryRow
                  label="Thickness"
                  value={`${recommendation.thickness?.value ?? "—"} ${
                    recommendation.thickness?.unit ?? ""
                  }`}
                />

                <SummaryRow
                  label="Shelf life"
                  value={`${shelfLife} days`}
                />

                <SummaryRow
                  label="Cost level"
                  value={recommendation.costLevel}
                />

              </div>

              {/* FIXED: Studio now goes to Compare & Optimize */}
              <button
                onClick={openCompare}
                className="mt-7 flex w-full items-center justify-between rounded-2xl bg-[#A9BE87] px-5 py-4 text-sm font-black text-[#17231D] transition hover:-translate-y-1 hover:bg-[#BDD099]"
              >
                Continue to Compare

                <ArrowRight size={16} />
              </button>

              <button
                onClick={() =>
                  navigate("/copilot", {
                    state: {
                      context: copilotContext,
                    },
                  })
                }
                className="mt-3 flex w-full items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-sm font-black text-white transition hover:bg-white/10"
              >
                Refine with Lab Assistant

                <Sparkles size={16} />
              </button>

              <p className="mt-4 text-center text-[9px] font-bold uppercase tracking-wider text-white/35">
                {engineVersion || "PackLab Engine"}
              </p>

            </div>
          </div>
        </section>

        {/* Bottom actions */}
        <div className="mt-8 flex flex-wrap gap-3 pb-10">

          <button
            onClick={() =>
              navigate("/food-profile")
            }
            className="rounded-2xl border border-[#17231D]/10 bg-white px-5 py-3 text-xs font-black text-[#66635B] transition hover:-translate-y-0.5 hover:shadow-md"
          >
            ← Change food profile
          </button>

          {/* FIXED: Studio now goes to Compare & Optimize */}
          <button
            onClick={openCompare}
            className="rounded-2xl bg-[#17231D] px-5 py-3 text-xs font-black text-white transition hover:-translate-y-0.5 hover:bg-[#26382D]"
          >
            Continue to Compare →
          </button>

        </div>
      </div>

      <style>{`
        @keyframes studioFloat {
          0%, 100% {
            transform: translate3d(0, 0, 0);
          }

          50% {
            transform: translate3d(0, -18px, 0);
          }
        }

        @keyframes packageSpin {
          from {
            transform: rotate(0deg);
          }

          to {
            transform: rotate(360deg);
          }
        }
      `}</style>
    </main>
  );
}

/*
|--------------------------------------------------------------------------
| SPEC
|--------------------------------------------------------------------------
*/

function Spec({ label, value }) {
  return (
    <div className="rounded-2xl bg-[#F5F2EA] p-4 transition duration-300 hover:-translate-y-1 hover:bg-[#EEF2E6]">
      <p className="text-[9px] font-black uppercase tracking-wider text-[#AAA69C]">
        {label}
      </p>

      <p className="mt-2 text-sm font-black capitalize text-[#35342F]">
        {value || "—"}
      </p>
    </div>
  );
}

/*
|--------------------------------------------------------------------------
| MAP VALUE
|--------------------------------------------------------------------------
*/

function MapValue({ label, value }) {
  return (
    <div className="rounded-xl bg-white/8 p-3">
      <p className="text-[9px] font-black uppercase text-white/35">
        {label}
      </p>

      <p className="mt-1 text-xs font-black text-[#C5D3AF]">
        {value || "—"}
      </p>
    </div>
  );
}

/*
|--------------------------------------------------------------------------
| DARK METRIC
|--------------------------------------------------------------------------
*/

function DarkMetric({
  icon: Icon,
  label,
  value,
}) {
  return (
    <div className="rounded-2xl border border-white/8 bg-white/[0.07] p-4 backdrop-blur transition duration-300 hover:bg-white/[0.11]">

      <Icon
        size={16}
        className="mb-3 text-[#A9BE87]"
      />

      <p className="text-[9px] font-black uppercase tracking-wider text-white/40">
        {label}
      </p>

      <p className="mt-1 text-sm font-black">
        {value}
      </p>

    </div>
  );
}

/*
|--------------------------------------------------------------------------
| PERFORMANCE CARD
|--------------------------------------------------------------------------
*/

function PerformanceCard({
  icon: Icon,
  label,
  value,
}) {
  return (
    <div className="group rounded-[26px] border border-[#17231D]/8 bg-white p-5 shadow-sm transition duration-400 hover:-translate-y-1 hover:shadow-xl">

      <div className="flex items-center justify-between">

        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EEF2E6] text-[#65814B] transition group-hover:scale-110">
          <Icon size={17} />
        </div>

        <CircleDot
          size={15}
          className="text-[#B8B4AA]"
        />

      </div>

      <p className="mt-5 text-[9px] font-black uppercase tracking-wider text-[#AAA69C]">
        {label}
      </p>

      <p className="mt-2 text-lg font-black capitalize">
        {value || "—"}
      </p>

    </div>
  );
}

/*
|--------------------------------------------------------------------------
| SUMMARY ROW
|--------------------------------------------------------------------------
*/

function SummaryRow({ label, value }) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-white/8 pb-3">

      <span className="text-xs text-white/40">
        {label}
      </span>

      <span className="text-right text-xs font-black text-white/85">
        {value || "—"}
      </span>

    </div>
  );
}