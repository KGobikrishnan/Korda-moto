import React, { useState } from 'react';

export default function FitCalculator() {
  const [activeTab, setActiveTab] = useState('JACKET'); // JACKET, PANTS, JEANS
  const [height, setHeight] = useState(175);
  const [chest, setChest] = useState(100);
  const [waist, setWaist] = useState(88);

  const getRecommendedSize = () => {
    let size = 'M';
    let explanation = '';

    if (activeTab === 'JACKET') {
      // Jacket chest-based sizes
      if (chest < 93) {
        size = 'Small (S)';
        explanation = 'Perfect athletic contour fit. Designed to hold the Level 2 Safe-Tech armors firmly over joint slots.';
      } else if (chest >= 93 && chest < 101) {
        size = 'Medium (M)';
        explanation = 'Standard fit with good chest mobility. Offers perfect arm reach lengths.';
      } else if (chest >= 101 && chest < 109) {
        size = 'Large (L)';
        explanation = 'Broad chest coverage. Fits comfortably with the Phalanx thermal Polar Fleece layer attached.';
      } else if (chest >= 109 && chest < 117) {
        size = 'Extra Large (XL)';
        explanation = 'Spacious fit for heavy touring frames, offering extensive back expansion zones.';
      } else {
        size = 'Double Extra Large (2XL)';
        explanation = 'Maximum volumetric cut. Tailored for muscular, broad adventure touring riders.';
      }

      // Waist adjust
      if (waist >= chest - 4) {
        size = 'Large (L) or XL';
        explanation = 'Abdomen size ratio adjusted. Recommend sizing up for comfortable waist zip closure in seated cruising posture.';
      }
    } else if (activeTab === 'PANTS') {
      // Pants waist-based sizes (Fury riding pants)
      if (waist < 82) {
        size = 'Small (S)';
        explanation = 'Tailored athletic fit. Holds knee protectors exactly in active pre-curved riding stances.';
      } else if (waist >= 82 && waist < 90) {
        size = 'Medium (M)';
        explanation = 'Standard waist width. Accordion stretch panels at knees provide extreme seating comfort.';
      } else if (waist >= 90 && waist < 98) {
        size = 'Large (L)';
        explanation = 'Broader hip spacing. Fits well over heavy thermal undergarments.';
      } else if (waist >= 98 && waist < 106) {
        size = 'Extra Large (XL)';
        explanation = 'Wide cut for relaxed touring comfort. Lower hem zips sit perfectly over high touring boots.';
      } else {
        size = 'Double Extra Large (2XL)';
        explanation = 'Broad abdominal space with complete hip freedom for maximum ventilation.';
      }
    } else {
      // Jeans waist-based sizes (riding jeans)
      if (waist < 85) {
        size = 'Medium (M)';
        explanation = 'Classic retro denim fit. Breathable stretch crotch panels allow easy seat mounting.';
      } else if (waist >= 85 && waist < 94) {
        size = 'Large (L)';
        explanation = 'Optimal denim waist contour. Holds Kevlar knee shield panels securely at adjustable heights.';
      } else if (waist >= 94 && waist < 103) {
        size = 'Extra Large (XL)';
        explanation = 'Broader denim cut. Fits comfortably with hip cushions attached.';
      } else {
        size = 'Double Extra Large (2XL)';
        explanation = 'Heavy-duty relaxed fit. Best suited for broader cruiser stances.';
      }
    }

    return { size, explanation };
  };

  const fitResult = getRecommendedSize();

  return (
    <section className="fit-section section-padding">
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header-center">
          <div className="hud-text">METRIC CALIBRATION</div>
          <h2 className="section-title">PILOT ANATOMY MATRIX</h2>
          <p className="section-subtitle">Slide your dimensions below to instantly extract your KORDA® certified sizes for jackets, riding pants, or retro denims.</p>
        </div>

        {/* Tab Selectors */}
        <div className="fit-tabs-toggle">
          <button 
            className={`fit-selector-btn ${activeTab === 'JACKET' ? 'active' : ''}`}
            onClick={() => setActiveTab('JACKET')}
          >
            🧥 APPAREL JACKETS
          </button>
          <button 
            className={`fit-selector-btn ${activeTab === 'PANTS' ? 'active' : ''}`}
            onClick={() => setActiveTab('PANTS')}
          >
            👖 FURY RIDING PANTS
          </button>
          <button 
            className={`fit-selector-btn ${activeTab === 'JEANS' ? 'active' : ''}`}
            onClick={() => setActiveTab('JEANS')}
          >
            🔥 RETRO DENIM JEANS
          </button>
        </div>

        <div className="fit-matrix-grid">
          {/* Sliders Input Panel */}
          <div className="sliders-panel glass reveal-item">
            <div className="hud-title-bar">
              <span>ANATOMY_DIAGNOSTICS.LOG</span>
            </div>

            <div className="fit-sliders-deck">
              {/* Height */}
              <div className="slider-metric-row">
                <div className="slider-metric-header">
                  <span className="lbl">PILOT HEIGHT:</span>
                  <span className="val">{height} CM</span>
                </div>
                <input
                  type="range"
                  min="150"
                  max="210"
                  value={height}
                  onChange={(e) => setHeight(parseInt(e.target.value))}
                  className="tech-range-slider"
                />
              </div>

              {/* Chest */}
              <div className="slider-metric-row">
                <div className="slider-metric-header">
                  <span className="lbl">CHEST CIRCUMFERENCE:</span>
                  <span className="val">{chest} CM</span>
                </div>
                <input
                  type="range"
                  min="80"
                  max="130"
                  value={chest}
                  disabled={activeTab !== 'JACKET'}
                  className={`tech-range-slider ${activeTab !== 'JACKET' ? 'disabled' : ''}`}
                  onChange={(e) => setChest(parseInt(e.target.value))}
                />
              </div>

              {/* Waist */}
              <div className="slider-metric-row">
                <div className="slider-metric-header">
                  <span className="lbl">WAIST CIRCUMFERENCE:</span>
                  <span className="val">{waist} CM</span>
                </div>
                <input
                  type="range"
                  min="65"
                  max="120"
                  value={waist}
                  onChange={(e) => setWaist(parseInt(e.target.value))}
                  className="tech-range-slider"
                />
              </div>
            </div>

            <div className="vector-drawing">
              <svg viewBox="0 0 200 120" className="anatomical-svg">
                <path d="M70,18 C85,13 115,13 130,18 L135,38 L150,42 L135,68 L128,112 L72,112 L65,68 L50,42 L65,38 Z" className="torso-draw" />
                
                {activeTab === 'JACKET' && (
                  <>
                    <line x1="50" y1="46" x2="150" y2="46" className="active-spec-line" />
                    <text x="100" y="42" className="active-spec-text">CHEST LINE ({chest}cm)</text>
                  </>
                )}

                {(activeTab === 'PANTS' || activeTab === 'JEANS') && (
                  <>
                    <line x1="68" y1="82" x2="132" y2="82" className="active-spec-line" />
                    <text x="100" y="78" className="active-spec-text">WAIST LINE ({waist}cm)</text>
                  </>
                )}
              </svg>
            </div>
          </div>

          {/* Sizing Outputs Panel */}
          <div className="result-panel glass-card reveal-item delay-2">
            <div className="hud-corner top-left"></div>
            <div className="hud-corner top-right"></div>
            <div className="hud-corner bottom-left"></div>
            <div className="hud-corner bottom-right"></div>

            <div className="hud-title-bar">
              <span>CALIBRATED_MATRIX_RESULT</span>
              <span className="blinking-dot"></span>
            </div>

            <div className="result-layout">
              <span className="result-lbl">RECOMMENDED KORDA SIZE</span>
              <div className="result-box">{fitResult.size}</div>

              <div className="fit-feedback glass">
                <div className="hud-text mb-8">SAFETY FIT DIAGNOSIS</div>
                <p className="feedback-p">{fitResult.explanation}</p>
              </div>

              <div className="fits-diagnostics-tips">
                <h5 className="specs-table-title">FITTING PROTOCOLS</h5>
                <ul className="fit-tips">
                  <li>🏍️ <b>Riding Posture Check:</b> Fitment is tailored to seated layouts, allowing elastic expansion behind the waist.</li>
                  <li>🦵 <b>Lycra Knee Inserts:</b> Sizing includes high-flex Lycra behind knees to lock armors firmly over joint caps.</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

      </div>

      <style>{`
        .fit-section {
          background-color: var(--bg-body);
        }

        .fit-tabs-toggle {
          display: flex;
          justify-content: center;
          gap: 12px;
          margin-bottom: 40px;
        }

        .fit-selector-btn {
          background: #ffffff;
          border: 1px solid var(--border-light);
          padding: 12px 24px;
          border-radius: 4px;
          color: var(--text-muted);
          font-family: var(--font-title);
          font-weight: 700;
          font-size: 12.5px;
          letter-spacing: 0.05em;
          cursor: pointer;
          transition: all 0.3s;
          box-shadow: 0 4px 12px rgba(0,0,0,0.01);
        }

        .fit-selector-btn:hover {
          color: var(--text-dark);
          border-color: rgba(0,0,0,0.15);
        }

        .fit-selector-btn.active {
          color: #fff;
          background: var(--text-dark);
          border-color: var(--text-dark);
          box-shadow: 0 6px 16px rgba(0, 0, 0, 0.1);
        }

        .fit-matrix-grid {
          display: grid;
          grid-template-columns: 1.15fr 1fr;
          gap: 40px;
        }

        .sliders-panel {
          border-radius: 8px;
          padding: 24px;
          display: flex;
          flex-direction: column;
        }

        .fit-sliders-deck {
          display: flex;
          flex-direction: column;
          gap: 24px;
          margin-bottom: 30px;
        }

        .slider-metric-row {
          text-align: left;
        }

        .slider-metric-header {
          display: flex;
          justify-content: space-between;
          font-family: var(--font-title);
          font-size: 11.5px;
          font-weight: 700;
          color: var(--text-dark);
          letter-spacing: 0.05em;
        }

        .slider-metric-header .val {
          color: var(--accent-red);
        }

        /* Anatomical Torso SVG */
        .vector-drawing {
          margin-top: auto;
          background: #fbfbfc;
          border: 1px solid var(--border-light);
          border-radius: 6px;
          padding: 8px;
          display: flex;
          justify-content: center;
        }

        .anatomical-svg {
          width: 100%;
          max-width: 280px;
          height: auto;
        }

        .torso-draw {
          fill: rgba(0,0,0,0.015);
          stroke: #d4d4dc;
          stroke-width: 1.5;
        }

        .active-spec-line {
          stroke: var(--accent-red);
          stroke-width: 1.5;
          stroke-dasharray: 4 4;
        }

        .active-spec-text {
          fill: var(--text-dark);
          font-family: var(--font-title);
          font-size: 8.5px;
          font-weight: 700;
          text-anchor: middle;
          letter-spacing: 0.1em;
        }

        /* Result outputs */
        .result-panel {
          border-radius: 8px;
          padding: 30px;
          position: relative;
          display: flex;
          flex-direction: column;
          border-color: rgba(255, 30, 57, 0.15);
        }

        .result-layout {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          flex-grow: 1;
        }

        .result-lbl {
          font-family: var(--font-title);
          font-size: 11px;
          font-weight: 700;
          color: var(--text-dim);
          letter-spacing: 0.1em;
        }

        .result-box {
          font-family: var(--font-title);
          font-size: 42px;
          font-weight: 900;
          color: var(--text-dark);
          line-height: 1.1;
          margin: 12px 0 20px;
          text-shadow: 0 0 15px rgba(255, 30, 57, 0.05);
        }

        .fit-feedback {
          border-radius: 6px;
          padding: 16px;
          text-align: left;
          width: 100%;
          margin-bottom: 24px;
        }

        .feedback-p {
          font-size: 13.5px;
          color: var(--text-muted);
          line-height: 1.5;
        }

        .fits-diagnostics-tips {
          width: 100%;
          text-align: left;
        }

        .fit-tips {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 8px;
          font-size: 12px;
        }

        .fit-tips b {
          color: var(--text-dark);
        }

        .tech-range-slider.disabled {
          opacity: 0.35;
          pointer-events: none;
        }

        @media (max-width: 900px) {
          .fit-matrix-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
}
