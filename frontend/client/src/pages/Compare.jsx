import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import {
  comparePackaging,
  optimizePackaging,
  savePackagingDesign,
} from "../services/api";

const FALLBACK_PROFILE = {
  commodityType: "Mango",
  moistureContent: 68,
  fatContent: 1,
  pH: 4.4,
  respirationRate: "Medium",
  desiredShelfLife: 14,
  storageTemperature: 4,
  relativeHumidity: 85,
  storageType: "Chilled",
  transportationConditions: "Refrigerated transport",
};

function formatValue(value) {
  if (value === null || value === undefined || value === "") {
    return "—";
  }

  if (Array.isArray(value)) {
    return value.length ? value.join(", ") : "—";
  }

  if (typeof value === "object") {
    if (value.value !== undefined && value.value !== null) {
      return `${value.value}${value.unit ? ` ${value.unit}` : ""}`;
    }

    return "—";
  }

  return String(value);
}

function getNumericValue(value) {
  if (value === null || value === undefined) {
    return null;
  }

  if (typeof value === "object" && value.value !== undefined) {
    const numeric = Number(value.value);
    return Number.isFinite(numeric) ? numeric : null;
  }

  const numeric = Number(value);

  return Number.isFinite(numeric) ? numeric : null;
}

function MetricCard({ label, value, suffix = "" }) {
  const safeValue = formatValue(value);

  const hasOwnUnit =
    typeof value === "object" &&
    value !== null &&
    value.unit;

  return (
    <div
      style={{
        padding: "16px",
        borderRadius: "14px",
        background: "#FFFFFF",
        border: "1px solid #E7E2D8",
      }}
    >
      <div
        style={{
          fontSize: "12px",
          color: "#7B827B",
          marginBottom: "6px",
        }}
      >
        {label}
      </div>

      <strong
        style={{
          display: "block",
          fontSize: "23px",
          lineHeight: 1.1,
          color: "#17231D",
        }}
      >
        {safeValue}
        {!hasOwnUnit && suffix}
      </strong>
    </div>
  );
}

function StatusBadge({ achieved }) {
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        padding: "7px 11px",
        borderRadius: "999px",
        fontSize: "12px",
        fontWeight: 800,
        background: achieved ? "#E4F0D8" : "#F7DDD5",
        color: achieved ? "#31522D" : "#7A352D",
        whiteSpace: "nowrap",
      }}
    >
      {achieved
        ? "✓ Target achieved"
        : "⚠ Target not achieved"}
    </span>
  );
}

function PriorityBadge({ priority }) {
  const isHigh = priority === "High";

  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        padding: "5px 9px",
        borderRadius: "999px",
        fontSize: "11px",
        fontWeight: 800,
        background: isHigh ? "#F7DDD5" : "#F2EAD5",
        color: isHigh ? "#7A352D" : "#725D2D",
      }}
    >
      {formatValue(priority)}
    </span>
  );
}

function normalizeTradeOffs(rawTradeOffs, designs) {
  if (!Array.isArray(rawTradeOffs)) {
    return [];
  }

  const normalized = [];

  rawTradeOffs.forEach((item) => {
    if (typeof item === "string") {
      normalized.push({
        label: "Engineering trade-off",
        message: item,
      });

      return;
    }

    if (!item || typeof item !== "object") {
      return;
    }

    if (Array.isArray(item.tradeOffs)) {
      const design = designs.find(
        (candidate) => candidate.id === item.designId
      );

      const designName =
        design?.label ||
        item.designId ||
        "Packaging design";

      item.tradeOffs.forEach((tradeOff) => {
        if (typeof tradeOff === "string") {
          normalized.push({
            label: designName,
            message: tradeOff,
          });
        } else if (
          tradeOff &&
          typeof tradeOff === "object"
        ) {
          normalized.push({
            label:
              tradeOff.label ||
              designName,

            reason:
              tradeOff.reason ||
              tradeOff.message ||
              "",
          });
        }
      });

      return;
    }

    normalized.push({
      label:
        item.label ||
        item.type ||
        item.title ||
        "Engineering trade-off",

      reason:
        item.reason ||
        "",

      message:
        item.message ||
        "",
    });
  });

  return normalized;
}

export default function Compare() {
  const location = useLocation();
  const navigate = useNavigate();

  const incomingProfile =
    location.state?.profile ||
    location.state?.foodProfile ||
    location.state ||
    null;

  const profile =
    incomingProfile &&
    typeof incomingProfile === "object" &&
    !Array.isArray(incomingProfile) &&
    (
      incomingProfile.commodityType ||
      incomingProfile.moistureContent !== undefined ||
      incomingProfile.desiredShelfLife !== undefined
    )
      ? {
          ...FALLBACK_PROFILE,
          ...incomingProfile,
        }
      : FALLBACK_PROFILE;

  const [comparisonResult, setComparisonResult] =
    useState(null);

  const [optimizationResult, setOptimizationResult] =
    useState(null);

  const [loading, setLoading] =
    useState(true);

  const [optimizing, setOptimizing] =
    useState(false);

  const [error, setError] =
    useState("");

  const [optimizationError, setOptimizationError] =
    useState("");

  const [savingDesign, setSavingDesign] =
    useState(false);

  const [savedDesignId, setSavedDesignId] =
    useState(null);

  const [saveError, setSaveError] =
    useState("");

  useEffect(() => {
    let mounted = true;

    const loadComparison = async () => {
      try {
        setLoading(true);
        setError("");
        setOptimizationResult(null);

        const result =
          await comparePackaging(profile);

        if (!mounted) {
          return;
        }

        setComparisonResult(result);
      } catch (err) {
        console.error(
          "Compare page error:",
          err
        );

        if (!mounted) {
          return;
        }

        setError(
          err?.response?.data?.message ||
            "Unable to compare packaging designs. Please make sure the PackLab backend is running."
        );
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    };

    loadComparison();

    return () => {
      mounted = false;
    };
  }, [location.state]);

  /*
   * IMPORTANT:
   *
   * Optimize ONLY calculates and stores the result.
   *
   * It does NOT navigate to Simulator.
   *
   * Simulator is opened by the "Open Simulator" button
   * after an optimized design exists.
   */
  const handleOptimize = async () => {
    try {
      setOptimizing(true);
      setOptimizationError("");

      const result =
        await optimizePackaging(profile);

      console.log(
        "PackLab optimization result:",
        result
      );

      if (!result?.success) {
        throw new Error(
          result?.message ||
            "Optimization failed."
        );
      }

      setOptimizationResult(result);
    } catch (err) {
      console.error(
        "Optimization error:",
        err
      );

      setOptimizationError(
        err?.response?.data?.message ||
          err?.message ||
          "Unable to optimize the packaging comparison. Please check that the backend is running."
      );
    } finally {
      setOptimizing(false);
    }
  };

  const designs =
    comparisonResult?.designs || [];

  const tradeOffs =
    normalizeTradeOffs(
      comparisonResult?.tradeOffs,
      designs
    );

  const optimizedDesign =
    optimizationResult?.optimizedDesign ||
    null;

  const improvementSuggestions =
    optimizationResult?.improvementSuggestions ||
    [];

  const target =
    optimizationResult?.target ||
    null;

  const optimizedShelfLife =
    optimizedDesign?.estimatedShelfLife;

  const optimizedThickness =
    optimizedDesign?.thickness;

  const optimizedSustainability =
    optimizedDesign?.sustainabilityScore;

  const optimizedPerformance =
    optimizedDesign?.performanceScore;

  /*
   * IMPORTANT:
   *
   * This function prepares the exact payload
   * that Simulator/Test Kitchen expects.
   */
  const openSimulator = async () => {
    const selectedDesign =
      optimizedDesign ||
      designs[0] ||
      null;

    if (!selectedDesign) {
      setOptimizationError(
        "No packaging design is available to simulate."
      );
      return;
    }

    if (savedDesignId) {
      navigate("/simulator", {
        state: {
          profile,
          foodProfile: profile,
          foodProfileId: location.state?.foodProfileId || null,
          recommendation: selectedDesign,
          selectedDesign,
          comparison: comparisonResult,
          optimization: optimizationResult,
          packagingDesignId: savedDesignId,
          reasoning: [
            selectedDesign.reason,
            ...(optimizationResult?.improvementSuggestions || []).map(
              (item) => item.reason
            ),
          ].filter(Boolean),
          engineVersion:
            optimizationResult?.engineVersion ||
            comparisonResult?.engineVersion ||
            "PackLab Engineering Engine",
        },
      });
      return;
    }

    try {
      setSavingDesign(true);
      setSaveError("");

      const foodProfileId =
        location.state?.foodProfileId ||
        location.state?.foodProfile?._id ||
        null;

      if (!foodProfileId) {
        throw new Error(
          "Food profile ID is missing. Please return to Food Profile and analyze again."
        );
      }

      const targetShelfLife =
        Number(optimizationResult?.target?.shelfLife) ||
        Number(profile.desiredShelfLife) ||
        0;

      const estimatedShelfLife =
        Number(selectedDesign?.estimatedShelfLife?.value) ||
        Number(selectedDesign?.estimatedShelfLife) ||
        0;

      const designPayload = {
        foodProfileId,
        commodity: profile.commodityType || "Food Product",
        material:
          selectedDesign.material ||
          selectedDesign.structure ||
          "PET/PE",
        structure:
          selectedDesign.structure ||
          selectedDesign.material ||
          "",
        thickness: Number(selectedDesign.thickness) || null,
        thicknessUnit: "µm",
        barrier: {
          moisture:
            selectedDesign.barrier?.moisture ||
            comparisonResult?.barrierRequirements?.moisture ||
            "",
          gas:
            selectedDesign.barrier?.gas ||
            comparisonResult?.barrierRequirements?.gas ||
            selectedDesign.performance?.gasPermeability ||
            "",
        },
        estimatedShelfLife: {
          value: estimatedShelfLife,
          unit: "days",
        },
        targetShelfLife,
        sustainabilityScore:
          Number(selectedDesign.sustainabilityScore) || null,
        costLevel: selectedDesign.costLevel || "Medium",
        performance: {
          sealability:
            selectedDesign.performance?.sealability || "",
          mechanicalStrength:
            selectedDesign.performance?.mechanicalStrength || "",
          gasPermeability:
            selectedDesign.performance?.gasPermeability || "",
        },
        optimizationScore:
          Number(selectedDesign.optimizationScore) || null,
        targetAchieved: Boolean(optimizationResult?.target?.achieved),
        shelfLifeGap:
          Number(optimizationResult?.target?.gap) || 0,
        reasoning:
          selectedDesign.reason ||
          optimizationResult?.recommendation ||
          "",
        engineVersion:
          optimizationResult?.engineVersion ||
          comparisonResult?.engineVersion ||
          "PackLab Engineering Engine",
        status: "optimized",
        source: "PackLab Engineering Engine",
      };

      const response =
        await savePackagingDesign(designPayload);

      const savedId = response?.design?._id;

      if (!savedId) {
        throw new Error(
          "Packaging design was not saved correctly."
        );
      }

      setSavedDesignId(savedId);

      navigate("/simulator", {
        state: {
          profile,
          foodProfile: profile,
          foodProfileId,
          recommendation: selectedDesign,
          selectedDesign,
          comparison: comparisonResult,
          optimization: optimizationResult,
          packagingDesignId: savedId,
          savedDesign: response.design,
          reasoning: [
            selectedDesign.reason,
            ...(optimizationResult?.improvementSuggestions || []).map(
              (item) => item.reason
            ),
          ].filter(Boolean),
          engineVersion:
            optimizationResult?.engineVersion ||
            comparisonResult?.engineVersion ||
            "PackLab Engineering Engine",
        },
      });
    } catch (err) {
      console.error(
        "❌ Packaging design save error:",
        err
      );
      setSaveError(
        err?.response?.data?.message ||
        err?.message ||
        "Unable to save the packaging design."
      );
    } finally {
      setSavingDesign(false);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#F7F4EC",
        color: "#17231D",
        paddingBottom: "80px",
      }}
    >
      {/* HEADER */}

      <div
        style={{
          maxWidth: "1180px",
          margin: "0 auto",
          padding: "34px 24px 20px",
        }}
      >
        <button
          onClick={() =>
            navigate("/studio", {
              state: {
                profile,
              },
            })
          }
          style={{
            border: "none",
            background: "transparent",
            color: "#687067",
            cursor: "pointer",
            padding: 0,
            marginBottom: "18px",
            fontSize: "14px",
            fontWeight: 700,
          }}
        >
          ← Back to Studio
        </button>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            gap: "24px",
            flexWrap: "wrap",
          }}
        >
          <div>
            <div
              style={{
                fontSize: "12px",
                fontWeight: 800,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: "#78816F",
                marginBottom: "8px",
              }}
            >
              PackLab Design Lab
            </div>

            <h1
              style={{
                margin: 0,
                fontSize:
                  "clamp(30px, 5vw, 48px)",
                lineHeight: 1.05,
                letterSpacing: "-0.04em",
              }}
            >
              Compare & Optimize
            </h1>

            <p
              style={{
                margin: "12px 0 0",
                maxWidth: "720px",
                color: "#687067",
                fontSize: "16px",
                lineHeight: 1.6,
              }}
            >
              Compare packaging candidates
              across shelf life, barrier
              performance, sustainability,
              cost and mechanical strength.
            </p>
          </div>

          <div
            style={{
              padding: "14px 18px",
              borderRadius: "16px",
              background: "#FFFFFF",
              border: "1px solid #E2DDD2",
              minWidth: "180px",
            }}
          >
            <div
              style={{
                fontSize: "11px",
                color: "#7A817A",
                textTransform: "uppercase",
                letterSpacing: "0.08em",
                fontWeight: 800,
              }}
            >
              Commodity
            </div>

            <div
              style={{
                marginTop: "5px",
                fontSize: "18px",
                fontWeight: 800,
              }}
            >
              {formatValue(
                profile.commodityType
              )}
            </div>
          </div>
        </div>
      </div>

      {/* MAIN */}

      <main
        style={{
          maxWidth: "1180px",
          margin: "0 auto",
          padding: "0 24px",
        }}
      >
        {/* PROFILE */}

        <section
          style={{
            padding: "20px",
            borderRadius: "20px",
            background: "#FFFFFF",
            border: "1px solid #E2DDD2",
            marginBottom: "24px",
          }}
        >
          <div
            style={{
              fontSize: "15px",
              fontWeight: 800,
              marginBottom: "14px",
            }}
          >
            Current food profile
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(130px, 1fr))",
              gap: "10px",
            }}
          >
            <MetricCard
              label="Moisture"
              value={
                profile.moistureContent
              }
              suffix="%"
            />

            <MetricCard
              label="Fat"
              value={profile.fatContent}
              suffix="%"
            />

            <MetricCard
              label="pH"
              value={profile.pH}
            />

            <MetricCard
              label="Respiration"
              value={
                profile.respirationRate
              }
            />

            <MetricCard
              label="Shelf-life target"
              value={
                profile.desiredShelfLife
              }
              suffix=" days"
            />

            <MetricCard
              label="Storage"
              value={
                profile.storageType
              }
            />

            <MetricCard
              label="Temperature"
              value={
                profile.storageTemperature
              }
              suffix="°C"
            />

            <MetricCard
              label="RH"
              value={
                profile.relativeHumidity
              }
              suffix="%"
            />
          </div>
        </section>

        {/* LOADING */}

        {loading && (
          <div
            style={{
              padding: "50px 20px",
              textAlign: "center",
              borderRadius: "20px",
              background: "#FFFFFF",
              border: "1px solid #E2DDD2",
            }}
          >
            <div
              style={{
                fontSize: "18px",
                fontWeight: 800,
              }}
            >
              Running packaging comparison…
            </div>

            <p
              style={{
                color: "#727972",
                marginTop: "8px",
              }}
            >
              PackLab is evaluating the
              candidate structures.
            </p>
          </div>
        )}

        {/* ERROR */}

        {!loading && error && (
          <div
            style={{
              padding: "20px",
              borderRadius: "18px",
              background: "#F7DDD5",
              color: "#7A352D",
              marginBottom: "24px",
              border: "1px solid #E5BDB2",
            }}
          >
            <strong>
              Comparison failed
            </strong>

            <div
              style={{
                marginTop: "6px",
              }}
            >
              {error}
            </div>
          </div>
        )}

        {!loading &&
          !error &&
          comparisonResult && (
            <>
              {/* CANDIDATE ANALYSIS */}

              <section
                style={{
                  marginBottom: "28px",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent:
                      "space-between",
                    alignItems: "flex-end",
                    gap: "16px",
                    flexWrap: "wrap",
                    marginBottom: "14px",
                  }}
                >
                  <div>
                    <div
                      style={{
                        fontSize: "12px",
                        textTransform:
                          "uppercase",
                        letterSpacing:
                          "0.08em",
                        color: "#78816F",
                        fontWeight: 800,
                      }}
                    >
                      Candidate analysis
                    </div>

                    <h2
                      style={{
                        margin: "5px 0 0",
                        fontSize: "26px",
                      }}
                    >
                      Packaging options
                    </h2>
                  </div>

                  
                    
                </div>

                {optimizationError && (
                  <div
                    style={{
                      padding:
                        "14px 16px",
                      borderRadius: "14px",
                      background: "#F7DDD5",
                      color: "#7A352D",
                      marginBottom: "16px",
                    }}
                  >
                    <strong>
                      Optimization failed
                    </strong>

                    <div
                      style={{
                        marginTop: "5px",
                      }}
                    >
                      {
                        optimizationError
                      }
                    </div>
                  </div>
                )}

                <div
                  style={{
                    background: "#FFFFFF",
                    border:
                      "1px solid #E2DDD2",
                    borderRadius: "20px",
                    overflowX: "auto",
                  }}
                >
                  <table
                    style={{
                      width: "100%",
                      minWidth: "850px",
                      borderCollapse:
                        "separate",
                      borderSpacing:
                        "0 8px",
                      padding: "8px 12px",
                      fontSize: "14px",
                    }}
                  >
                    <thead>
                      <tr>
                        {[
                          "Design",
                          "Material",
                          "Shelf life",
                          "Thickness",
                          "Sustainability",
                          "Cost",
                          "Barrier",
                        ].map(
                          (heading) => (
                            <th
                              key={heading}
                              style={{
                                padding:
                                  "12px",
                                textAlign:
                                  "left",
                                color:
                                  "#6E766E",
                                fontSize:
                                  "12px",
                                textTransform:
                                  "uppercase",
                                letterSpacing:
                                  "0.04em",
                              }}
                            >
                              {heading}
                            </th>
                          )
                        )}
                      </tr>
                    </thead>

                    <tbody>
                      {designs.map(
                        (
                          design,
                          index
                        ) => {
                          const shelfLife =
                            design.estimatedShelfLife;

                          const thickness =
                            design.thickness;

                          const barrier =
                            design.barrierScore ||
                            design.barrierPerformance ||
                            design.performance
                              ?.gasPermeability;

                          return (
                            <tr
                              key={
                                design.id ||
                                design.label ||
                                index
                              }
                              style={{
                                background:
                                  index ===
                                  0
                                    ? "#F4F7EF"
                                    : "#FBFAF6",
                              }}
                            >
                              <td
                                style={{
                                  padding:
                                    "14px 12px",
                                  fontWeight:
                                    800,
                                }}
                              >
                                {formatValue(
                                  design.label
                                )}
                              </td>

                              <td
                                style={{
                                  padding:
                                    "14px 12px",
                                }}
                              >
                                {formatValue(
                                  design.structure ||
                                    design.material
                                )}
                              </td>

                              <td
                                style={{
                                  padding:
                                    "14px 12px",
                                }}
                              >
                                {formatValue(
                                  shelfLife
                                )}
                              </td>

                              <td
                                style={{
                                  padding:
                                    "14px 12px",
                                }}
                              >
                                {formatValue(
                                  thickness
                                )}
                              </td>

                              <td
                                style={{
                                  padding:
                                    "14px 12px",
                                }}
                              >
                                {formatValue(
                                  design.sustainabilityScore
                                )}

                                {getNumericValue(
                                  design.sustainabilityScore
                                ) !==
                                  null &&
                                  "/100"}
                              </td>

                              <td
                                style={{
                                  padding:
                                    "14px 12px",
                                }}
                              >
                                {formatValue(
                                  design.costLevel
                                )}
                              </td>

                              <td
                                style={{
                                  padding:
                                    "14px 12px",
                                }}
                              >
                                {formatValue(
                                  barrier
                                )}
                              </td>
                            </tr>
                          );
                        }
                      )}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* OPTIMIZED DESIGN */}

              {optimizationResult && (
                <section
                  style={{
                    marginBottom: "30px",
                  }}
                >
                  <div
                    style={{
                      padding: "24px",
                      borderRadius: "22px",
                      background:
                        "#F7F4EC",
                      border:
                        "1px solid #D8D3C7",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        justifyContent:
                          "space-between",
                        alignItems:
                          "flex-start",
                        gap: "20px",
                        flexWrap:
                          "wrap",
                        marginBottom:
                          "20px",
                      }}
                    >
                      <div>
                        <div
                          style={{
                            fontSize:
                              "12px",
                            fontWeight:
                              800,
                            letterSpacing:
                              "0.08em",
                            textTransform:
                              "uppercase",
                            color:
                              "#6F7B70",
                            marginBottom:
                              "7px",
                          }}
                        >
                          PackLab Optimized Design
                        </div>

                        <h2
                          style={{
                            margin: 0,
                            fontSize:
                              "28px",
                            letterSpacing:
                              "-0.025em",
                          }}
                        >
                          {formatValue(
                            optimizedDesign?.label
                          )}
                        </h2>

                        <p
                          style={{
                            margin:
                              "8px 0 0",
                            color:
                              "#687067",
                            lineHeight:
                              1.5,
                          }}
                        >
                          {formatValue(
                            optimizedDesign?.structure ||
                              optimizedDesign?.material
                          )}
                        </p>

                        {optimizedDesign?.reason && (
                          <p
                            style={{
                              margin:
                                "8px 0 0",
                              color:
                                "#606860",
                              lineHeight:
                                1.6,
                              maxWidth:
                                "720px",
                            }}
                          >
                            {formatValue(
                              optimizedDesign.reason
                            )}
                          </p>
                        )}
                      </div>

                      <StatusBadge
                        achieved={Boolean(
                          target?.achieved
                        )}
                      />
                    </div>

                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns:
                          "repeat(auto-fit, minmax(145px, 1fr))",
                        gap: "12px",
                        marginBottom:
                          "20px",
                      }}
                    >
                      <MetricCard
                        label="Optimization score"
                        value={
                          optimizedDesign?.optimizationScore
                        }
                        suffix="/100"
                      />

                      <MetricCard
                        label="Shelf life"
                        value={
                          optimizedShelfLife
                        }
                      />

                      <MetricCard
                        label="Target"
                        value={
                          target?.shelfLife
                        }
                        suffix=" days"
                      />

                      <MetricCard
                        label="Thickness"
                        value={
                          optimizedThickness
                        }
                      />

                      <MetricCard
                        label="Sustainability"
                        value={
                          optimizedSustainability
                        }
                        suffix="/100"
                      />

                      <MetricCard
                        label="Cost"
                        value={
                          optimizedDesign?.costLevel
                        }
                      />

                      <MetricCard
                        label="Performance"
                        value={
                          optimizedPerformance
                        }
                        suffix="/100"
                      />
                    </div>

                    {!target?.achieved && (
                      <div
                        style={{
                          padding: "18px",
                          borderRadius:
                            "16px",
                          background:
                            "#FFF0E9",
                          border:
                            "1px solid #E8C8BA",
                          marginBottom:
                            "18px",
                        }}
                      >
                        <div
                          style={{
                            fontWeight:
                              800,
                            color:
                              "#7A352D",
                            marginBottom:
                              "7px",
                          }}
                        >
                          Shelf-life gap
                        </div>

                        <div
                          style={{
                            color:
                              "#704A43",
                            lineHeight:
                              1.65,
                          }}
                        >
                          The optimized design
                          reaches{" "}
                          <strong>
                            {formatValue(
                              target?.achievedShelfLife ??
                                optimizedShelfLife
                            )}
                          </strong>{" "}
                          against a requested{" "}
                          <strong>
                            {formatValue(
                              target?.shelfLife ??
                                profile.desiredShelfLife
                            )}{" "}
                            days
                          </strong>
                          .
                          <br />
                          Current gap:{" "}
                          <strong>
                            {formatValue(
                              target?.gap
                            )}{" "}
                            day(s)
                          </strong>
                          .
                        </div>
                      </div>
                    )}

                    <div
                      style={{
                        padding: "18px",
                        borderRadius:
                          "16px",
                        background:
                          "#FFFFFF",
                        border:
                          "1px solid #E3DED4",
                        marginBottom:
                          "20px",
                      }}
                    >
                      <div
                        style={{
                          fontWeight:
                            800,
                          color:
                            "#17231D",
                          marginBottom:
                            "8px",
                        }}
                      >
                        PackLab recommendation
                      </div>

                      <div
                        style={{
                          color:
                            "#5E665F",
                          lineHeight:
                            1.65,
                        }}
                      >
                        {formatValue(
                          optimizationResult.recommendation
                        )}
                      </div>
                    </div>

                    {improvementSuggestions.length >
                      0 && (
                        <div>
                          <div
                            style={{
                              fontWeight:
                                800,
                              fontSize:
                                "19px",
                              color:
                                "#17231D",
                              marginBottom:
                                "12px",
                            }}
                          >
                            What can improve this design?
                          </div>

                          <div
                            style={{
                              display:
                                "grid",
                              gap: "12px",
                            }}
                          >
                            {improvementSuggestions.map(
                              (
                                suggestion,
                                index
                              ) => (
                                <div
                                  key={`${suggestion.action}-${index}`}
                                  style={{
                                    padding:
                                      "18px",
                                    borderRadius:
                                      "16px",
                                    background:
                                      "#FFFFFF",
                                    border:
                                      "1px solid #E1DDD3",
                                  }}
                                >
                                  <div
                                    style={{
                                      display:
                                        "flex",
                                      justifyContent:
                                        "space-between",
                                      alignItems:
                                        "center",
                                      gap:
                                        "12px",
                                      marginBottom:
                                        "8px",
                                    }}
                                  >
                                    <strong
                                      style={{
                                        color:
                                          "#17231D",
                                        fontSize:
                                          "15px",
                                      }}
                                    >
                                      {formatValue(
                                        suggestion.action
                                      )}
                                    </strong>

                                    <PriorityBadge
                                      priority={
                                        suggestion.priority
                                      }
                                    />
                                  </div>

                                  <div
                                    style={{
                                      color:
                                        "#606860",
                                      lineHeight:
                                        1.55,
                                      marginBottom:
                                        "8px",
                                    }}
                                  >
                                    {formatValue(
                                      suggestion.reason
                                    )}
                                  </div>

                                  <div
                                    style={{
                                      color:
                                        "#17231D",
                                      fontSize:
                                        "14px",
                                      lineHeight:
                                        1.55,
                                    }}
                                  >
                                    <strong>
                                      Engineering direction:
                                    </strong>{" "}
                                    {formatValue(
                                      suggestion.engineeringDirection
                                    )}
                                  </div>
                                </div>
                              )
                            )}
                          </div>
                        </div>
                      )}
                  </div>
                </section>
              )}

              {/* CANDIDATE CARDS */}

              <section
                style={{
                  marginBottom: "30px",
                }}
              >
                <div
                  style={{
                    fontSize: "12px",
                    textTransform:
                      "uppercase",
                    letterSpacing:
                      "0.08em",
                    color: "#78816F",
                    fontWeight: 800,
                    marginBottom: "7px",
                  }}
                >
                  Design breakdown
                </div>

                <h2
                  style={{
                    margin:
                      "0 0 16px",
                    fontSize: "26px",
                  }}
                >
                  Candidate designs
                </h2>

                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns:
                      "repeat(auto-fit, minmax(280px, 1fr))",
                    gap: "16px",
                  }}
                >
                  {designs.map(
                    (
                      design,
                      index
                    ) => (
                      <div
                        key={
                          design.id ||
                          `${design.label}-${index}`
                        }
                        style={{
                          padding:
                            "20px",
                          borderRadius:
                            "20px",
                          background:
                            "#FFFFFF",
                          border:
                            "1px solid #E2DDD2",
                        }}
                      >
                        <div
                          style={{
                            display:
                              "flex",
                            justifyContent:
                              "space-between",
                            alignItems:
                              "flex-start",
                            gap:
                              "12px",
                            marginBottom:
                              "12px",
                          }}
                        >
                          <div>
                            <div
                              style={{
                                fontSize:
                                  "12px",
                                color:
                                  "#7B827B",
                                marginBottom:
                                  "5px",
                              }}
                            >
                              Candidate{" "}
                              {index + 1}
                            </div>

                            <h3
                              style={{
                                margin:
                                  0,
                                fontSize:
                                  "19px",
                              }}
                            >
                              {formatValue(
                                design.label
                              )}
                            </h3>
                          </div>

                          {index === 0 && (
                            <span
                              style={{
                                padding:
                                  "5px 9px",
                                borderRadius:
                                  "999px",
                                background:
                                  "#E4F0D8",
                                color:
                                  "#31522D",
                                fontSize:
                                  "11px",
                                fontWeight:
                                  800,
                              }}
                            >
                              Current
                            </span>
                          )}
                        </div>

                        <div
                          style={{
                            padding:
                              "12px",
                            borderRadius:
                              "12px",
                            background:
                              "#F7F4EC",
                            marginBottom:
                              "14px",
                            fontWeight:
                              800,
                          }}
                        >
                          {formatValue(
                            design.structure ||
                              design.material
                          )}
                        </div>

                        {design.reason && (
                          <p
                            style={{
                              color:
                                "#687067",
                              lineHeight:
                                1.6,
                              margin:
                                "0 0 16px",
                            }}
                          >
                            {formatValue(
                              design.reason
                            )}
                          </p>
                        )}

                        <div
                          style={{
                            display:
                              "grid",
                            gridTemplateColumns:
                              "1fr 1fr",
                            gap:
                              "10px",
                          }}
                        >
                          <MetricCard
                            label="Shelf life"
                            value={
                              design.estimatedShelfLife
                            }
                          />

                          <MetricCard
                            label="Thickness"
                            value={
                              design.thickness
                            }
                          />

                          <MetricCard
                            label="Sustainability"
                            value={
                              design.sustainabilityScore
                            }
                            suffix="/100"
                          />

                          <MetricCard
                            label="Cost"
                            value={
                              design.costLevel
                            }
                          />
                        </div>

                        {design.performance && (
                          <div
                            style={{
                              marginTop:
                                "12px",
                              padding:
                                "12px",
                              borderRadius:
                                "12px",
                              background:
                                "#FBFAF6",
                              color:
                                "#5E665F",
                              fontSize:
                                "13px",
                              lineHeight:
                                1.55,
                            }}
                          >
                            <strong
                              style={{
                                color:
                                  "#17231D",
                              }}
                            >
                              Performance
                            </strong>

                            <div
                              style={{
                                marginTop:
                                  "6px",
                              }}
                            >
                              Sealability:{" "}
                              {formatValue(
                                design.performance
                                  ?.sealability
                              )}
                            </div>

                            <div>
                              Mechanical:{" "}
                              {formatValue(
                                design.performance
                                  ?.mechanicalStrength
                              )}
                            </div>

                            <div>
                              Gas permeability:{" "}
                              {formatValue(
                                design.performance
                                  ?.gasPermeability
                              )}
                            </div>
                          </div>
                        )}
                      </div>
                    )
                  )}
                </div>
              </section>

              {/* TRADE-OFFS */}

              <section
                style={{
                  marginBottom: "30px",
                }}
              >
                <div
                  style={{
                    fontSize: "12px",
                    textTransform:
                      "uppercase",
                    letterSpacing:
                      "0.08em",
                    color: "#78816F",
                    fontWeight: 800,
                    marginBottom: "7px",
                  }}
                >
                  Engineering reasoning
                </div>

                <h2
                  style={{
                    margin:
                      "0 0 16px",
                    fontSize: "26px",
                  }}
                >
                  Trade-offs
                </h2>

                {tradeOffs.length > 0 ? (
                  <div
                    style={{
                      display:
                        "grid",
                      gap: "12px",
                    }}
                  >
                    {tradeOffs.map(
                      (
                        tradeOff,
                        index
                      ) => (
                        <div
                          key={`${tradeOff.label}-${index}`}
                          style={{
                            padding:
                              "18px",
                            borderRadius:
                              "16px",
                            background:
                              "#FFFFFF",
                            border:
                              "1px solid #E2DDD2",
                          }}
                        >
                          {tradeOff.label && (
                            <strong
                              style={{
                                color:
                                  "#17231D",
                              }}
                            >
                              {formatValue(
                                tradeOff.label
                              )}
                            </strong>
                          )}

                          {tradeOff.reason && (
                            <div
                              style={{
                                marginTop:
                                  "6px",
                                color:
                                  "#5E665F",
                                lineHeight:
                                  1.6,
                              }}
                            >
                              {formatValue(
                                tradeOff.reason
                              )}
                            </div>
                          )}

                          {tradeOff.message && (
                            <div
                              style={{
                                marginTop:
                                  "6px",
                                color:
                                  "#5E665F",
                                lineHeight:
                                  1.6,
                              }}
                            >
                              {formatValue(
                                tradeOff.message
                              )}
                            </div>
                          )}
                        </div>
                      )
                    )}
                  </div>
                ) : (
                  <div
                    style={{
                      padding:
                        "18px",
                      borderRadius:
                        "16px",
                      background:
                        "#FFFFFF",
                      border:
                        "1px solid #E2DDD2",
                      color:
                        "#687067",
                      lineHeight:
                        1.6,
                    }}
                  >
                    No explicit trade-offs
                    were returned by the
                    current comparison engine.
                  </div>
                )}
              </section>

              {saveError && (
                <div
                  style={{
                    padding: "14px 16px",
                    borderRadius: "14px",
                    background: "#F7DDD5",
                    color: "#7A352D",
                    marginBottom: "16px",
                  }}
                >
                  <strong>Could not save design</strong>
                  <div style={{ marginTop: "5px" }}>
                    {saveError}
                  </div>
                </div>
              )}

              {/* ACTIONS */}

              <section
                style={{
                  display: "flex",
                  justifyContent:
                    "space-between",
                  alignItems:
                    "center",
                  gap: "12px",
                  flexWrap:
                    "wrap",
                  padding: "20px",
                  borderRadius:
                    "20px",
                  background:
                    "#17231D",
                  color:
                    "#FFFFFF",
                }}
              >
                <div>
                  <div
                    style={{
                      fontWeight:
                        800,
                      fontSize:
                        "18px",
                    }}
                  >
                    Continue designing
                  </div>

                  <div
                    style={{
                      marginTop:
                        "5px",
                      color:
                        "#C8D0C8",
                      fontSize:
                        "14px",
                    }}
                  >
                    Take the selected
                    design into
                    simulation or ask
                    PackLab Copilot
                    for help.
                  </div>
                </div>

                <div
                  style={{
                    display:
                      "flex",
                    gap: "10px",
                    flexWrap:
                      "wrap",
                  }}
                >
                  <button
                    onClick={
                      openSimulator
                    }
                    disabled={
                      savingDesign ||
                      (!optimizedDesign && !designs.length)
                    }
                    style={{
                      border:
                        "none",
                      borderRadius:
                        "12px",
                      padding:
                        "12px 16px",
                      background:
                        !optimizedDesign &&
                        !designs.length
                          ? "#687067"
                          : "#8FAF62",
                      color:
                        "#17231D",
                      fontWeight:
                        800,
                      cursor:
                        !optimizedDesign &&
                        !designs.length
                          ? "not-allowed"
                          : "pointer",
                    }}
                  >
                    {savingDesign
                      ? "Saving design…"
                      : "Open Simulator →"}
                  </button>

                  <button
                    onClick={() =>
                      navigate(
                        "/copilot",
                        {
                          state: {
                            profile,
                            comparison:
                              comparisonResult,
                            optimization:
                              optimizationResult,
                          },
                        }
                      )
                    }
                    style={{
                      border:
                        "1px solid #667267",
                      borderRadius:
                        "12px",
                      padding:
                        "12px 16px",
                      background:
                        "transparent",
                      color:
                        "#FFFFFF",
                      fontWeight:
                        800,
                      cursor:
                        "pointer",
                    }}
                  >
                    Ask Copilot
                  </button>
                </div>
              </section>

              {/* DISCLAIMER */}

              <div
                style={{
                  marginTop:
                    "18px",
                  color:
                    "#7B827B",
                  fontSize:
                    "12px",
                  lineHeight:
                    1.6,
                  textAlign:
                    "center",
                }}
              >
                {formatValue(
                  comparisonResult.disclaimer ||
                    optimizationResult?.disclaimer ||
                    "PackLab results are engineering screening estimates and should be validated experimentally before commercial use."
                )}
              </div>
            </>
          )}
      </main>
    </div>
  );
}