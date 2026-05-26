import React, { useState } from 'react';

export default function InteractiveExplorer() {
  const [impactForce, setImpactForce] = useState(12);

  // Molecule status
  const kineticStatus = 
    impactForce < 25 ? { state: 'FLUID / ELASTIC MOBILITY', desc: 'Polymer molecules are scattered and flow past each other smoothly. Complete cruising range of movement.', color: '#00b4d8', energy: '0%' } :
    impactForce < 65 ? { state: 'ACCELERATING TRANSITION', desc: 'Molecules sense frictional drag force and immediately trigger cross-linking polymers.', color: '#ffd166', energy: '52.4%' } :
    { state: 'RIGID CRYSTALLIZATION GRID', desc: 'Molecules instantly lock into a solid carbon protective shield, distributing the impact force globally.', color: '#ff1e39', energy: '98.2%' };

  const moleculeSize = 14 + (impactForce * 0.08);
  const moleculeGlow = impactForce * 0.15;
  const mockMolecules = Array.from({ length: 42 }, (_, i) => ({
    id: i,
    x: (i % 7) * 15 + (Math.sin(i + impactForce * 0.12) * (35 - impactForce * 0.32)),
    y: Math.floor(i / 7) * 18 + (Math.cos(i + impactForce * 0.12) * (35 - impactForce * 0.32))
  }));

  return (
    <section className="tech-explorer-section section-padding">
      <div className="container">
        <div className="dark-panel simulation-wrapper">
          <div className="explorer-grid">
            
            {/* Visual molecular viewport */}
            <div className="sandbox-pane reveal-item">
              <div className="hud-title-bar-dark">
                <span className="hud-text hud-text-cyan">MOLECULAR_ACCELEROMETER.EXE</span>
                <span className="blinking-dot" style={{ backgroundColor: kineticStatus.color, boxShadow: `0 0 10px ${kineticStatus.color}` }}></span>
              </div>

              <div className="molecular-viewport-dark">
                <div className="grid-overlay-lines"></div>

                <div className="molecules-mesh">
                  {mockMolecules.map((m) => (
                    <div
                      key={m.id}
                      className="molecule-node"
                      style={{
                        left: `${Math.min(92, Math.max(4, m.x))}%`,
                        top: `${Math.min(90, Math.max(4, m.y))}%`,
                        width: `${moleculeSize}px`,
                        height: `${moleculeSize}px`,
                        backgroundColor: kineticStatus.color,
                        boxShadow: `0 0 ${moleculeGlow}px ${kineticStatus.color}`,
                        transition: 'all 0.15s ease'
                      }}
                    />
                  ))}
                </div>

                <div className="molecular-state-card" style={{ borderColor: kineticStatus.color }}>
                  <span className="state-lbl">POLYMER SHIELD MATRIX:</span>
                  <h3 className="state-name" style={{ color: kineticStatus.color }}>{kineticStatus.state}</h3>
                </div>
              </div>

              {/* Slider details */}
              <div className="range-controls-hud">
                <div className="controls-lbl-flex">
                  <span>VELOCITY / IMPACT:</span>
                  <span style={{ color: kineticStatus.color }}>{impactForce * 1.6} KM/H // {impactForce}G FORCE</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={impactForce}
                  onChange={(e) => setImpactForce(parseInt(e.target.value))}
                  className="tech-slider-range"
                />
                <div className="range-markers">
                  <span>0 G (REST STANCE)</span>
                  <span>50 G (ROAD FRICTION)</span>
                  <span>100 G (TRACK SHOCK)</span>
                </div>
              </div>
            </div>

            {/* Scientific Diagnostics log text */}
            <div className="diagnostics-pane-dark reveal-item delay-2">
              <div className="spec-header-dark">
                <div className="hud-text">MOLECULAR MECHANICS</div>
                <h3 className="spec-title-dark">CE LEVEL 2 SAFE-TECH® SCIENCE</h3>
              </div>

              <div className="dial-display-group">
                <div className="circle-dial-container">
                  <svg viewBox="0 0 100 100" className="dial-svg">
                    <circle cx="50" cy="50" r="42" className="dial-bg-path" />
                    <circle 
                      cx="50" 
                      cy="50" 
                      r="42" 
                      className="dial-fill-path" 
                      style={{
                        strokeDashoffset: 264 - (264 * impactForce) / 100,
                        stroke: kineticStatus.color
                      }}
                    />
                  </svg>
                  <div className="dial-overlay-metrics">
                    <span className="dial-percent">{kineticStatus.energy}</span>
                    <span className="dial-lbl">DISSIPATION</span>
                  </div>
                </div>

                <div className="dial-text-block">
                  <h4 className="dial-heading">KINETIC ENERGY CONVERSION</h4>
                  <p className="dial-body-text">{kineticStatus.desc}</p>
                </div>
              </div>

              <div className="features-hud-list">
                <h5 className="specs-table-title">MATERIALS INTEGRATION</h5>
                <div className="specs-tech-log">
                  <div className="tech-log-row">
                    <span className="tech-dot cyan"></span>
                    <div className="tech-text-block">
                      <h6>MAXTEX® BALLISTIC MESH</h6>
                      <p>Meticulously stitched along key slide overlays to deliver maximum abrasion durability.</p>
                    </div>
                  </div>
                  <div className="tech-log-row">
                    <span className="tech-dot red"></span>
                    <div className="tech-text-block">
                      <h6>SUPRAMESH™ DUAL CORE</h6>
                      <p>Maximum ventilation design to ensure optimal body cooling through highway runs.</p>
                    </div>
                  </div>
                </div>
              </div>

            </div>

          </div>
        </div>
      </div>

      <style>{`
        .tech-explorer-section {
          background-color: var(--bg-body);
        }

        .simulation-wrapper {
          padding: 40px;
        }

        .explorer-grid {
          display: grid;
          grid-template-columns: 1.2fr 1fr;
          gap: 40px;
        }

        .hud-title-bar-dark {
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-bottom: 1px solid rgba(255,255,255,0.05);
          padding-bottom: 10px;
          margin-bottom: 16px;
        }

        .molecular-viewport-dark {
          height: 300px;
          background: rgba(0,0,0,0.6);
          border: 1px solid rgba(255,255,255,0.04);
          border-radius: 6px;
          position: relative;
          overflow: hidden;
          margin-bottom: 24px;
        }

        .grid-overlay-lines {
          position: absolute;
          inset: 0;
          background: linear-gradient(rgba(255,255,255,0.015) 1px, transparent 1px) 0 0 / 100% 20px,
                      linear-gradient(90deg, rgba(255,255,255,0.015) 1px, transparent 1px) 0 0 / 20px 100%;
        }

        .molecules-mesh {
          position: absolute;
          inset: 0;
          padding: 10px;
        }

        .molecule-node {
          position: absolute;
          border-radius: 50%;
          transform: translate(-50%, -50%);
        }

        .molecular-state-card {
          position: absolute;
          bottom: 16px;
          left: 16px;
          right: 16px;
          background: rgba(9, 9, 12, 0.9);
          border-left: 3px solid var(--accent-cyan);
          padding: 10px 16px;
          border-radius: 4px;
        }

        .state-lbl {
          font-family: var(--font-title);
          font-size: 9px;
          color: var(--text-light-muted);
          letter-spacing: 0.08em;
        }

        .state-name {
          font-family: var(--font-title);
          font-size: 16px;
          font-weight: 700;
          margin-top: 2px;
          letter-spacing: 0.04em;
        }

        /* Slider Controls */
        .tech-slider-range {
          -webkit-appearance: none;
          width: 100%;
          height: 4px;
          background: rgba(255,255,255,0.1);
          border-radius: 2px;
          outline: none;
          margin: 10px 0 6px;
        }

        .tech-slider-range::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 16px;
          height: 16px;
          border-radius: 50%;
          background: var(--accent-red);
          box-shadow: 0 0 10px var(--accent-red-glow);
          cursor: pointer;
          border: 1.5px solid #fff;
        }

        .controls-lbl-flex {
          display: flex;
          justify-content: space-between;
          font-family: var(--font-title);
          font-size: 11px;
          color: var(--text-light-muted);
          font-weight: 700;
        }

        .range-markers {
          display: flex;
          justify-content: space-between;
          font-size: 9px;
          color: var(--text-light-muted);
          font-family: var(--font-title);
        }

        /* Technical Dial details */
        .spec-header-dark {
          border-bottom: 1px solid rgba(255,255,255,0.05);
          padding-bottom: 14px;
          margin-bottom: 20px;
          text-align: left;
        }

        .spec-title-dark {
          font-size: 20px;
          margin-top: 4px;
        }

        .dial-display-group {
          display: flex;
          align-items: center;
          gap: 20px;
          border-bottom: 1px solid rgba(255,255,255,0.05);
          padding-bottom: 20px;
          margin-bottom: 20px;
          text-align: left;
        }

        .circle-dial-container {
          position: relative;
          width: 100px;
          height: 100px;
          flex-shrink: 0;
        }

        .dial-svg {
          width: 100%;
          height: 100%;
          transform: rotate(-90deg);
        }

        .dial-bg-path {
          fill: none;
          stroke: rgba(255,255,255,0.03);
          stroke-width: 7;
        }

        .dial-fill-path {
          fill: none;
          stroke-width: 7;
          stroke-linecap: round;
          stroke-dasharray: 264;
          transition: stroke-dashoffset 0.3s ease, stroke 0.3s;
        }

        .dial-overlay-metrics {
          position: absolute;
          inset: 0;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
        }

        .dial-percent {
          font-family: var(--font-title);
          font-size: 16px;
          font-weight: 700;
          color: #fff;
          line-height: 1;
        }

        .dial-lbl {
          font-size: 7px;
          color: var(--text-light-muted);
          font-weight: 700;
          text-transform: uppercase;
          margin-top: 2px;
        }

        .dial-heading {
          font-size: 13px;
          color: #fff;
          margin-bottom: 4px;
        }

        .dial-body-text {
          font-size: 12.5px;
          color: var(--text-light-muted);
          line-height: 1.5;
        }

        /* Material lines */
        .specs-tech-log {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .tech-log-row {
          display: flex;
          gap: 12px;
          text-align: left;
        }

        .tech-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          margin-top: 5px;
          flex-shrink: 0;
        }

        .tech-dot.cyan { background: var(--accent-cyan); box-shadow: 0 0 6px var(--accent-cyan); }
        .tech-dot.red { background: var(--accent-red); box-shadow: 0 0 6px var(--accent-red); }

        .tech-text-block h6 {
          font-size: 11px;
          color: #fff;
          margin-bottom: 2px;
          letter-spacing: 0.05em;
        }

        .tech-text-block p {
          font-size: 12px;
          color: var(--text-light-muted);
          line-height: 1.4;
        }

        @media (max-width: 900px) {
          .explorer-grid {
            grid-template-columns: 1fr;
          }
          .simulation-wrapper {
            padding: 20px;
          }
          .dial-display-group {
            flex-direction: column;
            text-align: center;
          }
        }
      `}</style>
    </section>
  );
}
