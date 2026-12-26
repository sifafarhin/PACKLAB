import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  ArrowRight,
  ChevronDown,
  Droplets,
  FlaskConical,
  Gauge,
  Package,
  Sparkles,
  Thermometer,
  Wind,
} from "lucide-react";

import {
  analyzePackaging,
  saveFoodProfile,
} from "../services/api";

/*
|--------------------------------------------------------------------------
| FOOD IMAGES
|--------------------------------------------------------------------------
*/

const FOOD_IMAGES = {
  Strawberry:
    "https://images.unsplash.com/photo-1464965911861-746a04b4bca6?auto=format&fit=crop&w=900&q=80",

  Tomato:
    "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?auto=format&fit=crop&w=900&q=80",

  Potato:
    "https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=900&q=80",

  Apple:
    "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?auto=format&fit=crop&w=900&q=80",

  Mango:
    "https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&w=900&q=80",

  Banana:
    "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=900&q=80",

  Paneer:
    "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=900&q=80",

  Yogurt:
    "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=900&q=80",

  "Potato Chips":
    "https://images.unsplash.com/photo-1566478989037-eec170784d0b?auto=format&fit=crop&w=900&q=80",

  Biscuits:
    "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=900&q=80",
};

const getFoodImage = (food) => {
  return (
    FOOD_IMAGES[food] ||
    "https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=900&q=80"
  );
};

/*
|--------------------------------------------------------------------------
| FOOD PROFILE PAGE
|--------------------------------------------------------------------------
*/

export default function FoodProfile() {
  const navigate = useNavigate();

  const [profile, setProfile] = useState({
    commodity: "Strawberry",
    moisture: 91,
    fat: 0.4,
    ph: 3.8,
    respiration: "High",
    shelfLife: 14,
    temperature: 4,
    humidity: 90,
    storageType: "Chilled",
    transportation: "Refrigerated transport",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const updateProfile = (field, value) => {
    setProfile((current) => ({
      ...current,
      [field]: value,
    }));
  };

  /*
  |--------------------------------------------------------------------------
  | ANALYZE + SAVE PROFILE
  |--------------------------------------------------------------------------
  */

  const handleAnalyze = async () => {
    setError("");
    setLoading(true);

    try {
      /*
      |--------------------------------------------------------------------------
      | Build engineering food profile
      |--------------------------------------------------------------------------
      */

      const foodProfile = {
        commodityType: profile.commodity,
        moistureContent: Number(profile.moisture),
        fatContent: Number(profile.fat),
        pH: Number(profile.ph),
        respirationRate: profile.respiration,
        desiredShelfLife: Number(profile.shelfLife),
        storageTemperature: Number(profile.temperature),
        relativeHumidity: Number(profile.humidity),
        storageType: profile.storageType,
        transportationConditions: profile.transportation,
      };

      /*
      |--------------------------------------------------------------------------
      | STEP 1 — SAVE FOOD PROFILE TO MONGODB
      |--------------------------------------------------------------------------
      */

      const savedProfile = await saveFoodProfile({
        name: profile.commodity,
        ...foodProfile,
      });

      /*
      |--------------------------------------------------------------------------
      | STEP 2 — RUN PACKAGING ENGINE
      |--------------------------------------------------------------------------
      */

      const result = await analyzePackaging(foodProfile);

      /*
      |--------------------------------------------------------------------------
      | STEP 3 — MOVE TO STUDIO
      |--------------------------------------------------------------------------
      */

      navigate("/studio", {
        state: {
          foodProfile,
          foodProfileId: savedProfile?.profile?._id || null,

          recommendation:
            result?.recommendation || null,

          reasoning:
            result?.reasoning || null,

          engineVersion:
            result?.engineVersion || null,

          analysisResult: result,
        },
      });
    } catch (err) {
      console.error("❌ Food profile analysis error:", err);

      setError(
        err?.message ||
          "Unable to save the food profile or analyze the packaging."
      );
    } finally {
      setLoading(false);
    }
  };

  /*
  |--------------------------------------------------------------------------
  | UI
  |--------------------------------------------------------------------------
  */

  return (
    <div className="min-h-screen bg-[#F7F4EC] text-[#17231D]">
      {/* ---------------------------------------------------------------
          TOP NAV
      ---------------------------------------------------------------- */}

      <div className="border-b border-[#17231D]/10 bg-[#F7F4EC]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <button
            onClick={() => navigate("/dashboard")}
            className="flex items-center gap-2"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#17231D] text-[#F7F4EC]">
              <Package size={18} />
            </div>

            <span className="text-lg font-bold tracking-tight">
              PACKLAB
            </span>
          </button>

          <div className="text-sm text-[#17231D]/60">
            Food Profile
          </div>
        </div>
      </div>

      {/* ---------------------------------------------------------------
          PAGE
      ---------------------------------------------------------------- */}

      <main className="mx-auto max-w-7xl px-6 py-10">
        {/* HEADER */}

        <div className="mb-10 max-w-3xl">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#8FAF62]/40 bg-[#8FAF62]/10 px-3 py-1 text-xs font-semibold text-[#17231D]">
            <Sparkles size={13} />
            PACKAGING INTELLIGENCE
          </div>

          <h1 className="text-4xl font-bold tracking-tight md:text-5xl">
            Tell us about your food.
          </h1>

          <p className="mt-4 text-lg leading-8 text-[#17231D]/65">
            PackLab uses the food's physical properties, storage
            conditions and desired shelf life to engineer a suitable
            packaging design.
          </p>
        </div>

        {/* ERROR */}

        {error && (
          <div className="mb-6 rounded-2xl border border-[#B85C65]/30 bg-[#B85C65]/10 px-5 py-4 text-sm text-[#8D3D48]">
            {error}
          </div>
        )}

        {/* ---------------------------------------------------------------
            MAIN GRID
        ---------------------------------------------------------------- */}

        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          {/* -----------------------------------------------------------
              FORM
          ------------------------------------------------------------ */}

          <section className="rounded-3xl border border-[#17231D]/10 bg-white/60 p-6 shadow-sm md:p-8">
            <div className="mb-7 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#8FAF62]/15">
                <FlaskConical size={20} />
              </div>

              <div>
                <h2 className="text-xl font-bold">
                  Food characteristics
                </h2>

                <p className="text-sm text-[#17231D]/55">
                  These values drive the engineering model.
                </p>
              </div>
            </div>

            {/* COMMODITY */}

            <div className="mb-6">
              <label className="mb-2 block text-sm font-semibold">
                Commodity
              </label>

              <div className="relative">
                <select
                  value={profile.commodity}
                  onChange={(e) =>
                    updateProfile(
                      "commodity",
                      e.target.value
                    )
                  }
                  className="w-full appearance-none rounded-2xl border border-[#17231D]/10 bg-[#F7F4EC] px-4 py-3.5 pr-10 text-sm outline-none transition focus:border-[#8FAF62]"
                >
                  <option>Strawberry</option>
                  <option>Tomato</option>
                  <option>Potato</option>
                  <option>Apple</option>
                  <option>Mango</option>
                  <option>Banana</option>
                  <option>Paneer</option>
                  <option>Yogurt</option>
                  <option>Potato Chips</option>
                  <option>Biscuits</option>
                </select>

                <ChevronDown
                  size={18}
                  className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#17231D]/50"
                />
              </div>
            </div>

            {/* MOISTURE + FAT */}

            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Moisture content (%)
                </label>

                <div className="relative">
                  <Droplets
                    size={17}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-[#6FA7A0]"
                  />

                  <input
                    type="number"
                    value={profile.moisture}
                    onChange={(e) =>
                      updateProfile(
                        "moisture",
                        e.target.value
                      )
                    }
                    className="w-full rounded-2xl border border-[#17231D]/10 bg-[#F7F4EC] py-3.5 pl-11 pr-4 text-sm outline-none focus:border-[#8FAF62]"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Fat content (%)
                </label>

                <input
                  type="number"
                  step="0.1"
                  value={profile.fat}
                  onChange={(e) =>
                    updateProfile(
                      "fat",
                      e.target.value
                    )
                  }
                  className="w-full rounded-2xl border border-[#17231D]/10 bg-[#F7F4EC] px-4 py-3.5 text-sm outline-none focus:border-[#8FAF62]"
                />
              </div>
            </div>

            {/* PH + RESPIRATION */}

            <div className="mt-5 grid gap-5 md:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-semibold">
                  pH
                </label>

                <div className="relative">
                  <Gauge
                    size={17}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-[#B85C65]"
                  />

                  <input
                    type="number"
                    step="0.1"
                    value={profile.ph}
                    onChange={(e) =>
                      updateProfile(
                        "ph",
                        e.target.value
                      )
                    }
                    className="w-full rounded-2xl border border-[#17231D]/10 bg-[#F7F4EC] py-3.5 pl-11 pr-4 text-sm outline-none focus:border-[#8FAF62]"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Respiration rate
                </label>

                <div className="relative">
                  <Wind
                    size={17}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-[#6FA7A0]"
                  />

                  <select
                    value={profile.respiration}
                    onChange={(e) =>
                      updateProfile(
                        "respiration",
                        e.target.value
                      )
                    }
                    className="w-full appearance-none rounded-2xl border border-[#17231D]/10 bg-[#F7F4EC] py-3.5 pl-11 pr-10 text-sm outline-none focus:border-[#8FAF62]"
                  >
                    <option>Low</option>
                    <option>Medium</option>
                    <option>High</option>
                    <option>Very High</option>
                  </select>

                  <ChevronDown
                    size={18}
                    className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#17231D]/50"
                  />
                </div>
              </div>
            </div>

            {/* SHELF LIFE */}

            <div className="mt-5">
              <label className="mb-2 block text-sm font-semibold">
                Desired shelf life (days)
              </label>

              <input
                type="number"
                min="1"
                value={profile.shelfLife}
                onChange={(e) =>
                  updateProfile(
                    "shelfLife",
                    e.target.value
                  )
                }
                className="w-full rounded-2xl border border-[#17231D]/10 bg-[#F7F4EC] px-4 py-3.5 text-sm outline-none focus:border-[#8FAF62]"
              />
            </div>

            {/* STORAGE */}

            <div className="mt-8 border-t border-[#17231D]/10 pt-7">
              <div className="mb-5">
                <h3 className="font-bold">
                  Storage conditions
                </h3>

                <p className="mt-1 text-sm text-[#17231D]/55">
                  Environmental conditions affect package
                  performance and shelf life.
                </p>
              </div>

              <div className="grid gap-5 md:grid-cols-3">
                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    Temperature (°C)
                  </label>

                  <div className="relative">
                    <Thermometer
                      size={17}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-[#B85C65]"
                    />

                    <input
                      type="number"
                      value={profile.temperature}
                      onChange={(e) =>
                        updateProfile(
                          "temperature",
                          e.target.value
                        )
                      }
                      className="w-full rounded-2xl border border-[#17231D]/10 bg-[#F7F4EC] py-3.5 pl-11 pr-4 text-sm outline-none focus:border-[#8FAF62]"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    RH (%)
                  </label>

                  <input
                    type="number"
                    value={profile.humidity}
                    onChange={(e) =>
                      updateProfile(
                        "humidity",
                        e.target.value
                      )
                    }
                    className="w-full rounded-2xl border border-[#17231D]/10 bg-[#F7F4EC] px-4 py-3.5 text-sm outline-none focus:border-[#8FAF62]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    Storage type
                  </label>

                  <div className="relative">
                    <select
                      value={profile.storageType}
                      onChange={(e) =>
                        updateProfile(
                          "storageType",
                          e.target.value
                        )
                      }
                      className="w-full appearance-none rounded-2xl border border-[#17231D]/10 bg-[#F7F4EC] px-4 py-3.5 pr-10 text-sm outline-none focus:border-[#8FAF62]"
                    >
                      <option>Ambient</option>
                      <option>Chilled</option>
                      <option>Frozen</option>
                    </select>

                    <ChevronDown
                      size={18}
                      className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#17231D]/50"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* TRANSPORTATION */}

            <div className="mt-5">
              <label className="mb-2 block text-sm font-semibold">
                Transportation conditions
              </label>

              <input
                type="text"
                value={profile.transportation}
                onChange={(e) =>
                  updateProfile(
                    "transportation",
                    e.target.value
                  )
                }
                placeholder="e.g. Refrigerated transport"
                className="w-full rounded-2xl border border-[#17231D]/10 bg-[#F7F4EC] px-4 py-3.5 text-sm outline-none focus:border-[#8FAF62]"
              />
            </div>

            {/* ACTION */}

            <div className="mt-8">
              <button
                type="button"
                onClick={handleAnalyze}
                disabled={loading}
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#17231D] px-5 py-4 text-sm font-bold text-white transition hover:translate-y-[-1px] hover:bg-[#223128] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                    Saving profile & analyzing...
                  </>
                ) : (
                  <>
                    Analyze & design my package
                    <ArrowRight size={18} />
                  </>
                )}
              </button>
            </div>
          </section>

          {/* -----------------------------------------------------------
              FOOD PREVIEW
          ------------------------------------------------------------ */}

          <section className="space-y-6">
            <div className="overflow-hidden rounded-3xl border border-[#17231D]/10 bg-white/60 shadow-sm">
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={getFoodImage(profile.commodity)}
                  alt={profile.commodity}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="p-6">
                <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-[#8FAF62]/15 px-3 py-1 text-xs font-semibold">
                  <Sparkles size={13} />
                  FOOD DIGITAL TWIN
                </div>

                <h2 className="text-2xl font-bold">
                  {profile.commodity}
                </h2>

                <p className="mt-2 text-sm leading-6 text-[#17231D]/60">
                  PackLab will use this food profile as the
                  engineering input for material selection,
                  barrier analysis, shelf-life screening and
                  packaging optimization.
                </p>

                <div className="mt-6 grid grid-cols-2 gap-3">
                  <div className="rounded-2xl bg-[#F7F4EC] p-4">
                    <div className="text-xs text-[#17231D]/50">
                      Moisture
                    </div>

                    <div className="mt-1 text-lg font-bold">
                      {profile.moisture}%
                    </div>
                  </div>

                  <div className="rounded-2xl bg-[#F7F4EC] p-4">
                    <div className="text-xs text-[#17231D]/50">
                      pH
                    </div>

                    <div className="mt-1 text-lg font-bold">
                      {profile.ph}
                    </div>
                  </div>

                  <div className="rounded-2xl bg-[#F7F4EC] p-4">
                    <div className="text-xs text-[#17231D]/50">
                      Shelf life
                    </div>

                    <div className="mt-1 text-lg font-bold">
                      {profile.shelfLife} days
                    </div>
                  </div>

                  <div className="rounded-2xl bg-[#F7F4EC] p-4">
                    <div className="text-xs text-[#17231D]/50">
                      Storage
                    </div>

                    <div className="mt-1 text-lg font-bold">
                      {profile.storageType}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* ENGINEERING FLOW */}

            <div className="rounded-3xl border border-[#17231D]/10 bg-[#17231D] p-6 text-[#F7F4EC] shadow-sm">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10">
                  <FlaskConical size={18} />
                </div>

                <div>
                  <h3 className="font-bold">
                    What happens next?
                  </h3>

                  <p className="text-sm text-white/55">
                    Your profile becomes an engineering
                    experiment.
                  </p>
                </div>
              </div>

              <div className="mt-6 space-y-4">
                <div className="flex gap-3">
                  <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#8FAF62] text-xs font-bold text-[#17231D]">
                    1
                  </div>

                  <div>
                    <div className="text-sm font-semibold">
                      Save food profile
                    </div>

                    <div className="mt-1 text-xs text-white/50">
                      The experiment is stored in PackLab's
                      database.
                    </div>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#E7A46B] text-xs font-bold text-[#17231D]">
                    2
                  </div>

                  <div>
                    <div className="text-sm font-semibold">
                      Analyze packaging requirements
                    </div>

                    <div className="mt-1 text-xs text-white/50">
                      Barrier and material requirements are
                      calculated.
                    </div>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#6FA7A0] text-xs font-bold text-[#17231D]">
                    3
                  </div>

                  <div>
                    <div className="text-sm font-semibold">
                      Design the package
                    </div>

                    <div className="mt-1 text-xs text-white/50">
                      The result is passed into the Packaging
                      Design Studio.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}