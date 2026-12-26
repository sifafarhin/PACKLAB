import {
  useEffect,
  useMemo,
  useState,
} from "react";

import { useNavigate } from "react-router-dom";

import {
  Search,
  Trash2,
  MoreHorizontal,
  Clock3,
  Package,
  Leaf,
  Snowflake,
  Flame,
  ChevronRight,
} from "lucide-react";

import {
  getPackagingDesigns,
  deletePackagingDesign,
} from "../services/api";

/* =========================================================
   HELPERS
   ========================================================= */

function getFoodCategory(food = "") {
  const value = String(food).toLowerCase();

  if (
    value.includes("strawberry") ||
    value.includes("tomato") ||
    value.includes("apple") ||
    value.includes("mango") ||
    value.includes("banana") ||
    value.includes("potato")
  ) {
    return "Fresh Produce";
  }

  if (
    value.includes("paneer") ||
    value.includes("milk") ||
    value.includes("yogurt") ||
    value.includes("curd") ||
    value.includes("cheese")
  ) {
    return "Dairy";
  }

  if (
    value.includes("biscuit") ||
    value.includes("bread") ||
    value.includes("cake")
  ) {
    return "Bakery";
  }

  if (
    value.includes("chip") ||
    value.includes("namkeen") ||
    value.includes("snack")
  ) {
    return "Snacks";
  }

  return "Food Product";
}

function getFoodColor(category, food = "") {
  const value = String(food).toLowerCase();

  if (value.includes("strawberry")) {
    return "berry";
  }

  if (category === "Fresh Produce") {
    return "green";
  }

  if (category === "Dairy") {
    return "teal";
  }

  if (category === "Bakery") {
    return "orange";
  }

  return "olive";
}

function convertDatabaseDesign(item) {
  const food =
    item.commodity ||
    item.foodProfileId?.commodityType ||
    "Food Product";

  const category = getFoodCategory(food);

  const shelfLife =
    Number(item.estimatedShelfLife?.value) || 0;

  const targetShelfLife =
    Number(item.targetShelfLife) ||
    Number(item.foodProfileId?.desiredShelfLife) ||
    shelfLife ||
    1;

  const temperature = Number(
    item.foodProfileId?.storageTemperature
  );

  const storage =
    item.foodProfileId?.storageType ||
    "Scenario";

  return {
    id: item._id,
    databaseId: item._id,
    food,
    category,
    material: item.material || "PET/PE",

    thickness:
      item.thickness !== null &&
      item.thickness !== undefined
        ? `${item.thickness} ${
            item.thicknessUnit || "µm"
          }`
        : "—",

    shelfLife,
    targetShelfLife,

    created: item.createdAt
      ? new Date(
          item.createdAt
        ).toLocaleDateString("en-GB", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        })
      : "—",

    time: item.createdAt
      ? new Date(
          item.createdAt
        ).toLocaleTimeString("en-GB", {
          hour: "2-digit",
          minute: "2-digit",
        })
      : "—",

    status: item.targetAchieved
      ? "Target Achieved"
      : shelfLife >= targetShelfLife
        ? "Optimized"
        : "Needs Review",

    sustainability:
      Number(item.sustainabilityScore) || 0,

    temperature: Number.isFinite(
      temperature
    )
      ? `${temperature}°C`
      : "—",

    storage,

    color: getFoodColor(
      category,
      food
    ),

    reasoning:
      item.reasoning || "",

    optimizationScore:
      item.optimizationScore,

    engineVersion:
      item.engineVersion,

    targetAchieved:
      Boolean(item.targetAchieved),
  };
}

function getColorClasses(color) {
  switch (color) {
    case "berry":
      return {
        bg: "bg-[#F7E4E7]",
        text: "text-[#9E4E5A]",
        dot: "bg-[#B85C65]",
      };

    case "teal":
      return {
        bg: "bg-[#E4F0EF]",
        text: "text-[#4F7772]",
        dot: "bg-[#6FA7A0]",
      };

    case "orange":
      return {
        bg: "bg-[#FFF0E4]",
        text: "text-[#9B5B38]",
        dot: "bg-[#E7A46B]",
      };

    case "green":
      return {
        bg: "bg-[#EAF3DF]",
        text: "text-[#58743A]",
        dot: "bg-[#8FAF62]",
      };

    default:
      return {
        bg: "bg-[#ECEBE3]",
        text: "text-[#596056]",
        dot: "bg-[#7B8179]",
      };
  }
}

/* =========================================================
   PAGE
   ========================================================= */

export default function History() {
  const navigate = useNavigate();

  const [designs, setDesigns] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  const [search, setSearch] =
    useState("");

  const [filter, setFilter] =
    useState("All");

  const [openMenu, setOpenMenu] =
    useState(null);

  useEffect(() => {
    let mounted = true;

    const loadDesigns = async () => {
      try {
        setLoading(true);
        setError("");

        const response =
          await getPackagingDesigns();

        if (!mounted) {
          return;
        }

        setDesigns(
          (response?.designs || []).map(
            convertDatabaseDesign
          )
        );
      } catch (err) {
        console.error(
          "❌ History loading error:",
          err
        );

        if (!mounted) {
          return;
        }

        setError(
          err?.response?.data?.message ||
            "Unable to load packaging designs from MongoDB."
        );
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    };

    loadDesigns();

    return () => {
      mounted = false;
    };
  }, []);

  const categories = [
    "All",
    ...Array.from(
      new Set(
        designs.map(
          (item) => item.category
        )
      )
    ),
  ];

  const filteredDesigns =
    useMemo(() => {
      const query =
        search.trim().toLowerCase();

      return designs.filter(
        (design) => {
          const matchesSearch =
            !query ||
            design.food
              .toLowerCase()
              .includes(query) ||
            design.material
              .toLowerCase()
              .includes(query);

          const matchesFilter =
            filter === "All" ||
            design.category ===
              filter;

          return (
            matchesSearch &&
            matchesFilter
          );
        }
      );
    }, [
      designs,
      search,
      filter,
    ]);

  const totalDesigns =
    designs.length;

  const optimizedCount =
    designs.filter(
      (item) =>
        item.status ===
          "Optimized" ||
        item.status ===
          "Target Achieved" ||
        item.status ===
          "Target Exceeded"
    ).length;

  const averageShelfLife =
    designs.length
      ? Math.round(
          designs.reduce(
            (sum, item) =>
              sum +
              Number(
                item.shelfLife
              ),
            0
          ) / designs.length
        )
      : 0;

  const averageSustainability =
    designs.length
      ? Math.round(
          designs.reduce(
            (sum, item) =>
              sum +
              Number(
                item.sustainability
              ),
            0
          ) / designs.length
        )
      : 0;

  const handleDelete =
    async (design) => {
      if (!design.databaseId) {
        return;
      }

      try {
        await deletePackagingDesign(
          design.databaseId
        );

        setDesigns(
          (current) =>
            current.filter(
              (item) =>
                item.databaseId !==
                design.databaseId
            )
        );

        setOpenMenu(null);
      } catch (err) {
        console.error(
          "❌ Design deletion error:",
          err
        );

        setError(
          err?.response?.data?.message ||
            "Unable to delete the packaging design."
        );
      }
    };

  /* =========================================================
     VIEW REPORT
     ========================================================= */

  const handleViewReport = (design) => {
    navigate("/reports", {
      state: {
        historyDesign: design,
      },
    });
  };

  return (
    <div className="min-h-screen bg-[#F7F4EC] text-[#17231D]">
      <div className="mx-auto max-w-7xl px-6 py-10">

        {/* HEADER */}

        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#8FAF62]">
              PACKAGING JOURNAL
            </p>

            <h1 className="mt-2 text-4xl font-bold tracking-tight">
              Design History
            </h1>

            <p className="mt-2 max-w-2xl text-sm leading-6 text-[#667067]">
              Your packaging experiments,
              scenarios and engineering
              decisions in one place.
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-2xl border border-[#D9D4C7] bg-white px-4 py-3 text-sm">
            <Clock3
              size={16}
              className="text-[#8FAF62]"
            />

            <span>
              {totalDesigns} designs recorded
            </span>
          </div>
        </div>

        {/* STATS */}

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            label="Total designs"
            value={totalDesigns}
            icon={
              <Package size={18} />
            }
          />

          <StatCard
            label="Optimized"
            value={optimizedCount}
            icon={
              <ChevronRight
                size={18}
              />
            }
          />

          <StatCard
            label="Avg. shelf life"
            value={`${averageShelfLife} days`}
            icon={
              <Clock3 size={18} />
            }
          />

          <StatCard
            label="Avg. sustainability"
            value={`${averageSustainability}/100`}
            icon={
              <Leaf size={18} />
            }
          />
        </div>

        {/* TOOLBAR */}

        <div className="mt-8 flex flex-col gap-4 rounded-3xl border border-[#D9D4C7] bg-white p-4 shadow-sm md:flex-row">
          <div className="relative flex-1">
            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8A918B]"
            />

            <input
              value={search}
              onChange={(e) =>
                setSearch(
                  e.target.value
                )
              }
              placeholder="Search food or packaging material..."
              className="w-full rounded-xl border border-[#DDD8CC] bg-[#FAF8F2] py-3 pl-11 pr-4 text-sm outline-none transition focus:border-[#8FAF62]"
            />
          </div>

          <div className="flex gap-2 overflow-x-auto">
            {categories.map(
              (category) => (
                <button
                  key={category}
                  onClick={() =>
                    setFilter(
                      category
                    )
                  }
                  className={`whitespace-nowrap rounded-xl px-4 py-3 text-sm font-semibold transition ${
                    filter === category
                      ? "bg-[#17231D] text-white"
                      : "bg-[#F7F4EC] text-[#596056] hover:bg-[#EEEAE0]"
                  }`}
                >
                  {category}
                </button>
              )
            )}
          </div>
        </div>

        {/* LOADING */}

        {loading && (
          <div className="mt-6 rounded-3xl border border-[#D9D4C7] bg-white p-12 text-center">
            <Package
              size={32}
              className="mx-auto text-[#8FAF62]"
            />

            <h2 className="mt-4 text-xl font-bold">
              Loading design history…
            </h2>

            <p className="mt-2 text-sm text-[#667067]">
              Fetching saved packaging
              designs from MongoDB.
            </p>
          </div>
        )}

        {/* ERROR */}

        {!loading && error && (
          <div className="mt-6 rounded-3xl border border-[#E5BDB2] bg-[#F7DDD5] p-6 text-[#7A352D]">
            <h2 className="font-bold">
              History could not be loaded
            </h2>

            <p className="mt-2 text-sm">
              {error}
            </p>
          </div>
        )}

        {/* DESIGNS */}

        {!loading &&
          !error && (
            <div className="mt-6 grid gap-5">
              {filteredDesigns.map(
                (design) => (
                  <DesignRow
                    key={design.id}
                    design={design}
                    menuOpen={
                      openMenu ===
                      design.id
                    }

                    onViewReport={() =>
                      handleViewReport(
                        design
                      )
                    }

                    onMenu={() =>
                      setOpenMenu(
                        openMenu ===
                          design.id
                          ? null
                          : design.id
                      )
                    }

                    onDelete={() =>
                      handleDelete(
                        design
                      )
                    }
                  />
                )
              )}

              {!filteredDesigns.length && (
                <div className="rounded-3xl border border-[#D9D4C7] bg-white p-12 text-center">
                  <Package
                    size={32}
                    className="mx-auto text-[#9BA198]"
                  />

                  <h2 className="mt-4 text-xl font-bold">
                    No designs found
                  </h2>

                  <p className="mt-2 text-sm text-[#667067]">
                    Run a packaging
                    analysis and save a
                    design to populate
                    this journal.
                  </p>
                </div>
              )}
            </div>
          )}
      </div>
    </div>
  );
}

/* =========================================================
   STAT CARD
   ========================================================= */

function StatCard({
  label,
  value,
  icon,
}) {
  return (
    <div className="rounded-3xl border border-[#D9D4C7] bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#8A918B]">
          {label}
        </p>

        <div className="rounded-xl bg-[#EEF4E5] p-2 text-[#58743A]">
          {icon}
        </div>
      </div>

      <p className="mt-4 text-3xl font-bold">
        {value}
      </p>
    </div>
  );
}

/* =========================================================
   DESIGN ROW
   ========================================================= */

function DesignRow({
  design,
  menuOpen,
  onMenu,
  onDelete,
  onViewReport,
}) {
  const colors =
    getColorClasses(
      design.color
    );

  const targetMet =
    Number(design.shelfLife) >=
    Number(
      design.targetShelfLife
    );

  return (
    <div className="relative rounded-3xl border border-[#D9D4C7] bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center">

        <div className="flex min-w-0 flex-1 items-center gap-4">
          <div
            className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl ${colors.bg}`}
          >
            <div
              className={`h-4 w-4 rounded-full ${colors.dot}`}
            />
          </div>

          <div className="min-w-0">
            <h3 className="truncate text-lg font-bold">
              {design.food}
            </h3>

            <p className="mt-1 text-sm text-[#8A918B]">
              {design.category}
            </p>
          </div>
        </div>

        <div className="min-w-[180px]">
          <p className="text-xs uppercase tracking-[0.12em] text-[#9A9F99]">
            Package
          </p>

          <p className="mt-1 text-sm font-bold">
            {design.material}
          </p>

          <p className="mt-1 text-xs text-[#8A918B]">
            {design.thickness}
          </p>
        </div>

        <div className="min-w-[150px]">
          <p className="text-xs uppercase tracking-[0.12em] text-[#9A9F99]">
            Shelf life
          </p>

          <p className="mt-1 text-xl font-bold">
            {design.shelfLife}
            <span className="ml-1 text-xs font-medium text-[#8A918B]">
              days
            </span>
          </p>

          <p className="mt-1 text-xs text-[#8A918B]">
            Target {design.targetShelfLife} days
          </p>
        </div>

        <div className="min-w-[130px]">
          <p className="text-xs uppercase tracking-[0.12em] text-[#9A9F99]">
            Scenario
          </p>

          <div className="mt-2 flex items-center gap-2 text-sm font-semibold">
            {design.storage ===
            "Chilled" ? (
              <Snowflake
                size={15}
                className="text-[#6FA7A0]"
              />
            ) : (
              <Flame
                size={15}
                className="text-[#E7A46B]"
              />
            )}

            {design.storage}
          </div>

          <p className="mt-1 text-xs text-[#8A918B]">
            {design.temperature}
          </p>
        </div>

        <div className="min-w-[145px]">
          <span
            className={`inline-flex rounded-full px-3 py-1.5 text-xs font-bold ${
              targetMet
                ? "bg-[#EAF3DF] text-[#58743A]"
                : "bg-[#FFF0E4] text-[#9B5B38]"
            }`}
          >
            {design.status}
          </span>

          <p className="mt-2 text-xs text-[#8A918B]">
            {design.created}
          </p>
        </div>

        {/* VIEW REPORT + EXISTING MENU */}

        <div className="flex items-center gap-2">

          <button
            onClick={onViewReport}
            className="inline-flex items-center gap-2 rounded-xl bg-[#17231D] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#2A382F]"
          >
            View Report
            <ChevronRight size={16} />
          </button>

          <div className="relative">
            <button
              onClick={onMenu}
              className="rounded-xl p-2.5 text-[#747B73] transition hover:bg-[#F7F4EC]"
            >
              <MoreHorizontal
                size={19}
              />
            </button>

            {menuOpen && (
              <div className="absolute right-0 top-12 z-20 w-44 rounded-2xl border border-[#D9D4C7] bg-white p-2 shadow-xl">
                <button
                  onClick={onDelete}
                  className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-semibold text-[#A7643F] hover:bg-[#FFF1E8]"
                >
                  <Trash2
                    size={16}
                  />

                  Delete
                </button>
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}