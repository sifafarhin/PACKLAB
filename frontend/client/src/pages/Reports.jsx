import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

export default function Reports() {
  const navigate = useNavigate();
  const location = useLocation();

  const state = location.state || {};

  const design =
  state.historyDesign ||
  state.design ||
  {};
  const scenario = state.scenario || {};
  const baseline = state.baseline || {};
  const simulation = state.simulation || {};

  const material =
    design.material ||
    design.structure ||
    state.material ||
    "PET/PE";

  const thickness =
    scenario.thickness ||
    design.thickness ||
    80;

  const shelfLife =
    scenario.result?.value ||
    simulation.estimatedShelfLife?.value ||
    design.estimatedShelfLife?.value ||
    design.shelfLife ||
    14;

  const targetShelfLife =
    state.targetShelfLife ||
    design.estimatedShelfLife?.target ||
    14;

  const sustainability =
    design.sustainabilityScore ||
    design.sustainability ||
    82;

  const sealability =
    design.performance?.sealability ||
    design.sealability ||
    "High";

  const mechanicalStrength =
    design.performance?.mechanicalStrength ||
    "Good";

  const gasPermeability =
    design.performance?.gasPermeability ||
    "Low";

  const mapSuitable =
    design.mapSuitability ||
    design.mapSuitable ||
    "Suitable";

  const otr =
    design.otr ||
    design.OTR ||
    "≤ 8 cm³/m²/day";

  const wvtr =
    design.wvtr ||
    design.WVTR ||
    "≤ 5 g/m²/day";

  const foodName =
    design.foodName ||
    design.productName ||
    state.foodName ||
    "Fresh Food Product";

  const packageName =
    design.packageName ||
    design.name ||
    `${foodName} Packaging Design`;

  const scenarioTemperature =
    scenario.temperature ??
    baseline.temperature ??
    design.storageTemperature ??
    "—";

  const scenarioHumidity =
    scenario.humidity ??
    baseline.humidity ??
    design.relativeHumidity ??
    "—";

  const scenarioThickness =
    scenario.thickness ??
    thickness;

  const goBack = () => {
    navigate("/scenarios", {
      state: {
        design,
        simulation,
        scenario,
        baseline,
        targetShelfLife,
        material,
      },
    });
  };

  const saveToHistory = () => {
    navigate("/history", {
      state: {
        source: "lab-report",
        report: {
          packageName,
          foodName,
          material,
          thickness,
          shelfLife,
          targetShelfLife,
          sustainability,
          sealability,
          mechanicalStrength,
          gasPermeability,
          mapSuitable,
          otr,
          wvtr,
          scenarioTemperature,
          scenarioHumidity,
          scenarioThickness,
        },
      },
    });
  };

  const printReport = () => {
    window.print();
  };

  return (
    <div className="reports-page">

      <style>{`

        .reports-page {
          min-height: 100vh;
          background: #f7f4ec;
          color: #17231d;
          padding: 32px;
        }

        .reports-container {
          max-width: 1180px;
          margin: auto;
        }

        .report-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 24px;
          margin-bottom: 28px;
        }

        .kicker {
          margin: 0 0 8px;
          color: #6f7c70;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: .14em;
          text-transform: uppercase;
        }

        .title {
          margin: 0;
          font-size: 36px;
          line-height: 1.1;
          letter-spacing: -.03em;
        }

        .subtitle {
          margin-top: 10px;
          color: #68736b;
          max-width: 650px;
          line-height: 1.6;
        }

        .actions {
          display: flex;
          gap: 10px;
          flex-wrap: wrap;
        }

        .button {
          border: 1px solid #d7d8cf;
          background: white;
          color: #17231d;
          padding: 11px 16px;
          border-radius: 12px;
          font-weight: 800;
          cursor: pointer;
        }

        .button.primary {
          background: #17231d;
          color: white;
          border-color: #17231d;
        }

        .card {
          background: white;
          border: 1px solid #e2e1d8;
          border-radius: 22px;
          padding: 28px;
          margin-bottom: 20px;
          box-shadow: 0 12px 35px rgba(23,35,29,.06);
        }

        .card-title {
          margin: 0 0 18px;
          font-size: 19px;
        }

        .design-header {
          display: flex;
          justify-content: space-between;
          gap: 20px;
          align-items: flex-start;
          margin-bottom: 24px;
        }

        .design-header h2 {
          margin: 0;
          font-size: 24px;
        }

        .design-header p {
          color: #69736c;
          line-height: 1.6;
        }

        .badge {
          background: #eef5e8;
          color: #42602f;
          border-radius: 999px;
          padding: 8px 13px;
          font-size: 12px;
          font-weight: 800;
          white-space: nowrap;
        }

        .metrics {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 14px;
        }

        .metric {
          background: #faf9f4;
          border: 1px solid #e8e7de;
          border-radius: 16px;
          padding: 18px;
        }

        .metric-label {
          color: #7a817b;
          font-size: 11px;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: .08em;
        }

        .metric-value {
          margin-top: 8px;
          font-size: 23px;
          font-weight: 900;
        }

        .metric-note {
          margin-top: 5px;
          color: #788078;
          font-size: 12px;
        }

        .barriers {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 12px;
        }

        .barrier {
          background: #fbfaf6;
          border: 1px solid #e5e5dc;
          border-radius: 15px;
          padding: 17px;
        }

        .barrier strong {
          display: block;
          margin-bottom: 7px;
          font-size: 13px;
        }

        .barrier span {
          color: #667068;
          font-size: 13px;
        }

        .columns {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
        }

        .details {
          display: grid;
        }

        .row {
          display: flex;
          justify-content: space-between;
          gap: 20px;
          padding: 13px 0;
          border-bottom: 1px solid #ecebe4;
          font-size: 14px;
        }

        .row:last-child {
          border-bottom: none;
        }

        .label {
          color: #747d76;
        }

        .value {
          font-weight: 800;
          text-align: right;
        }

        .sustainability {
          display: flex;
          align-items: center;
          gap: 22px;
        }

        .score {
          width: 90px;
          height: 90px;
          border-radius: 50%;
          background: #eef4e8;
          color: #42602f;
          display: flex;
          justify-content: center;
          align-items: center;
          font-size: 25px;
          font-weight: 900;
          flex-shrink: 0;
        }

        .sustainability strong {
          display: block;
          margin-bottom: 7px;
        }

        .sustainability span {
          color: #737c75;
          line-height: 1.6;
          font-size: 13px;
        }

        .engineering {
          background: #f5f1e7;
          border-left: 4px solid #8faf62;
          border-radius: 10px;
          padding: 18px;
          color: #4d574f;
          line-height: 1.7;
          font-size: 13px;
        }

        .footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 20px;
          padding: 10px 0 30px;
        }

        .footer-text {
          color: #727b74;
          font-size: 12px;
        }

        @media (max-width: 900px) {
          .metrics {
            grid-template-columns: repeat(2, 1fr);
          }

          .columns {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 650px) {
          .reports-page {
            padding: 18px;
          }

          .report-header {
            flex-direction: column;
          }

          .metrics,
          .barriers {
            grid-template-columns: 1fr;
          }

          .design-header {
            flex-direction: column;
          }

          .footer {
            flex-direction: column;
            align-items: stretch;
          }
        }

        @media print {
          .actions,
          .footer {
            display: none;
          }

          .reports-page {
            background: white;
            padding: 0;
          }

          .card {
            box-shadow: none;
          }
        }

      `}</style>

      <div className="reports-container">

        {/* HEADER */}

        <div className="report-header">

          <div>
            <p className="kicker">
              PackLab · Engineering Record
            </p>

            <h1 className="title">
              Lab Report
            </h1>

            <p className="subtitle">
              Final packaging engineering record generated from
              the PackLab design, simulation and scenario analysis.
            </p>
          </div>

          <div className="actions">

            <button
              className="button"
              onClick={goBack}
            >
              ← Back to Scenario Lab
            </button>

            <button
              className="button"
              onClick={printReport}
            >
              Print Report
            </button>

            

          </div>

        </div>

        {/* DESIGN */}

        <div className="card">

          <div className="design-header">

            <div>

              <p className="kicker">
                Packaging Design
              </p>

              <h2>
                {packageName}
              </h2>

              <p>
                {foodName} packaging configuration evaluated
                using the PackLab engineering screening model.
              </p>

            </div>

            <div className="badge">
              ● Design validated
            </div>

          </div>

          <div className="metrics">

            <div className="metric">
              <div className="metric-label">
                Predicted shelf life
              </div>

              <div className="metric-value">
                {shelfLife} days
              </div>

              <div className="metric-note">
                Target: {targetShelfLife} days
              </div>
            </div>

            <div className="metric">
              <div className="metric-label">
                Material
              </div>

              <div className="metric-value">
                {material}
              </div>

              <div className="metric-note">
                Recommended structure
              </div>
            </div>

            <div className="metric">
              <div className="metric-label">
                Thickness
              </div>

              <div className="metric-value">
                {thickness} μm
              </div>

              <div className="metric-note">
                Selected film thickness
              </div>
            </div>

            <div className="metric">
              <div className="metric-label">
                Sustainability
              </div>

              <div className="metric-value">
                {sustainability}/100
              </div>

              <div className="metric-note">
                Screening score
              </div>
            </div>

          </div>

        </div>

        {/* BARRIER */}

        <div className="card">

          <h2 className="card-title">
            Barrier performance
          </h2>

          <div className="barriers">

            <div className="barrier">
              <strong>OTR requirement</strong>
              <span>{otr}</span>
            </div>

            <div className="barrier">
              <strong>WVTR requirement</strong>
              <span>{wvtr}</span>
            </div>

            <div className="barrier">
              <strong>Gas permeability</strong>
              <span>{gasPermeability}</span>
            </div>

            <div className="barrier">
              <strong>Sealability</strong>
              <span>{sealability}</span>
            </div>

            <div className="barrier">
              <strong>Mechanical strength</strong>
              <span>{mechanicalStrength}</span>
            </div>

            <div className="barrier">
              <strong>MAP suitability</strong>
              <span>{mapSuitable}</span>
            </div>

          </div>

        </div>

        {/* RECIPE + SCENARIO */}

        <div className="columns">

          <div className="card">

            <h2 className="card-title">
              Package recipe
            </h2>

            <div className="details">

              <div className="row">
                <span className="label">
                  Food / commodity
                </span>

                <span className="value">
                  {foodName}
                </span>
              </div>

              <div className="row">
                <span className="label">
                  Recommended structure
                </span>

                <span className="value">
                  {material}
                </span>
              </div>

              <div className="row">
                <span className="label">
                  Film thickness
                </span>

                <span className="value">
                  {thickness} μm
                </span>
              </div>

              <div className="row">
                <span className="label">
                  Sealability
                </span>

                <span className="value">
                  {sealability}
                </span>
              </div>

              <div className="row">
                <span className="label">
                  MAP suitability
                </span>

                <span className="value">
                  {mapSuitable}
                </span>
              </div>

            </div>

          </div>

          <div className="card">

            <h2 className="card-title">
              Scenario validation
            </h2>

            <div className="details">

              <div className="row">
                <span className="label">
                  Scenario temperature
                </span>

                <span className="value">
                  {scenarioTemperature}
                  {typeof scenarioTemperature === "number"
                    ? " °C"
                    : ""}
                </span>
              </div>

              <div className="row">
                <span className="label">
                  Relative humidity
                </span>

                <span className="value">
                  {scenarioHumidity}
                  {typeof scenarioHumidity === "number"
                    ? " %"
                    : ""}
                </span>
              </div>

              <div className="row">
                <span className="label">
                  Scenario thickness
                </span>

                <span className="value">
                  {scenarioThickness} μm
                </span>
              </div>

              <div className="row">
                <span className="label">
                  Baseline shelf life
                </span>

                <span className="value">
                  {baseline.shelfLife ||
                    design.estimatedShelfLife?.value ||
                    "—"} days
                </span>
              </div>

              <div className="row">
                <span className="label">
                  Scenario shelf life
                </span>

                <span className="value">
                  {shelfLife} days
                </span>
              </div>

            </div>

          </div>

        </div>

        {/* SUSTAINABILITY */}

        <div className="card">

          <h2 className="card-title">
            Sustainability profile
          </h2>

          <div className="sustainability">

            <div className="score">
              {sustainability}
            </div>

            <div>
              <strong>
                Sustainability screening score
              </strong>

              <span>
                The score considers material use, packaging thickness,
                expected shelf life and waste-reduction potential.
                This is an engineering screening indicator, not a
                certified environmental assessment.
              </span>
            </div>

          </div>

        </div>

        {/* ENGINEERING INTERPRETATION */}

        <div className="card">

          <h2 className="card-title">
            Engineering interpretation
          </h2>

          <div className="engineering">

            The selected packaging configuration uses{" "}
            <strong>{material}</strong> at approximately{" "}
            <strong>{thickness} μm</strong>.

            The PackLab screening model predicts approximately{" "}
            <strong>{shelfLife} days</strong> of shelf life against
            a target of <strong>{targetShelfLife} days</strong>.

            <br />
            <br />

            The result should be treated as an engineering screening
            recommendation. Final packaging specifications should be
            confirmed through laboratory barrier, seal-strength,
            mechanical, storage and shelf-life validation tests.

          </div>

        </div>

        {/* FOOTER */}

        <div className="footer">

          <div className="footer-text">
            PackLab Engineering Record · Rule-based screening model
          </div>

          <button
            className="button primary"
            onClick={saveToHistory}
          >
            Save Report to History →
          </button>

        </div>

      </div>

    </div>
  );
}