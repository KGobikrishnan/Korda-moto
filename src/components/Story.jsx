import React, { useState } from 'react';

export default function Story({ onNavigate }) {
  const [activePhalanxTab, setActivePhalanxTab] = useState('HYDRATEC');

  const promises = [
    {
      title: 'VALUE FOR MONEY',
      desc: 'Affordable yet professional protection engineered specifically for the everyday commuter and tourer alike.',
      icon: '💎'
    },
    {
      title: 'CRASH REPLACEMENT',
      desc: 'We stand by your safety. If you undergo an active crash, we are here to support and help get you back on your feet with replacement packages.',
      icon: '🛡️'
    },
    {
      title: '2-YEARS WARRANTY',
      desc: 'The absolute highest warranty coverage period provided by any motorcycle apparel brand in the country.',
      icon: '🗓️'
    },
    {
      title: 'LIFETIME FREE SERVICE',
      desc: 'KORDA® promises free labor on any service, stitch rebuild, or slider replacement provided throughout the lifetime of the garment.',
      icon: '🛠️'
    }
  ];

  const timeline = [
    {
      year: '2022',
      title: 'FOUNDING CHENNAI',
      desc: 'KORDA® was founded with a singular focus: to engineer premium protective gear designed to be easy to use and yet offer the highest levels of protection possible.'
    },
    {
      year: '2024',
      title: 'FABRICS PATENTED',
      desc: 'Introduction of robust ballistic 600D Duracor™ fabrics and AeroMesh™ templates to secure all-day comfort.'
    },
    {
      year: '2026',
      title: 'THE MODERN BENCHMARK',
      desc: 'Integrating Safe-Tech CE Level 2 EN protectors, retro-reflectives, and custom touring D3O templates.'
    }
  ];

  return (
    <section className="story-section section-padding">
      <div className="container">
        
        {/* 1. Brand Narrative */}
        <div className="section-header-center">
          <div className="hud-text">OUR GENESIS</div>
          <h2 className="section-title">THE PURSUIT OF SAFETY</h2>
          <p className="section-subtitle">Read how KORDA® Motorcycle Lifestyle balances extreme protective safety standards with contemporary aesthetics.</p>
        </div>

        <div className="narrative-grid">
          <div className="narrative-text-box reveal-item">
            <h3 className="narrative-subtitle">MOTORCYCLING IS A LIFESTYLE CHOICE</h3>
            <p className="narrative-p">
              At KORDA®, we believe motorcycling is not just a form of transportation—it’s an active lifestyle choice. Your protective gear should reflect that same passion, vibrant energy, and uncompromising safety.
            </p>
            <p className="narrative-p">
              We work tirelessly to tailor products that fit better and look better without ever compromising on safety. Every seam is triple-stitched, and every lining is built to serve a purpose.
            </p>
          </div>

          <div className="timeline-panel glass reveal-item delay-1">
            <div className="hud-title-bar">
              <span>BRAND_MILESTONES.TXT</span>
            </div>
            <div className="timeline-mini-list">
              {timeline.map((item, idx) => (
                <div key={idx} className="timeline-mini-row">
                  <span className="timeline-mini-year">{item.year}</span>
                  <div className="timeline-mini-detail">
                    <h6>{item.title}</h6>
                    <p>{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 2. PHALANX Modular System Section (Dark Theme Accent Card) */}
        <div className="dark-panel phalanx-card section-padding mt-60 reveal-item">
          <div className="phalanx-header">
            <div className="hud-text hud-text-red">THE PHALANX™ MODULAR SYSTEM</div>
            <h2 className="phalanx-main-title">THE FREEDOM OF CHOICE™</h2>
            <p className="phalanx-desc-p">
              Most motorcycle garments are marketed as “all weather,” bundling low-quality liners which are consequently more expensive. The PHALANX™ Modular System allows you to select exactly which layer you want—The Freedom of Choice™.
            </p>
          </div>

          <div className="phalanx-toggle-tabs">
            <button 
              className={`phalanx-tab ${activePhalanxTab === 'HYDRATEC' ? 'active' : ''}`}
              onClick={() => setActivePhalanxTab('HYDRATEC')}
            >
              HYDRATEC PARKA (RAIN LINER)
            </button>
            <button 
              className={`phalanx-tab ${activePhalanxTab === 'POLAR' ? 'active' : ''}`}
              onClick={() => setActivePhalanxTab('POLAR')}
            >
              POLAR FLEECE (THERMAL LINER)
            </button>
          </div>

          <div className="phalanx-content-grid">
            {activePhalanxTab === 'HYDRATEC' ? (
              <div className="phalanx-view animate-fade-in">
                <div className="phalanx-text-col">
                  <h4>PHALANX™ HYDRATEC PARKA</h4>
                  <p className="phalanx-p">
                    Only KORDA® uses premium HydraTec membranes with taped seams to ensure a truly rainproof cover over the garment to protect you from rain. Ideal for riding and also as a standalone jacket at your destination.
                  </p>
                  <ul className="phalanx-specs-list">
                    <li>🌧️ <b>12,000mm</b> Hydrostatic Water Column resistance.</li>
                    <li>💨 <b>7,500g/m²</b> Active breathability rating.</li>
                    <li>🔥 <b>Thermo-Taped Seams</b> with standalone tactical styling.</li>
                  </ul>
                  <button onClick={() => onNavigate('#/gear')} className="btn-primary mt-16">
                    BUY HYDRATEC NOW
                  </button>
                </div>
                <div className="phalanx-img-col">
                  <img 
                    src="https://www.kordamoto.com/wp-content/uploads/2022/12/Korda-Fury-Riding-Jacket-Fluorescent-Yellow-3-1024x731.jpg" 
                    alt="Korda HydraTec Rain Liner" 
                    className="phalanx-layer-img"
                  />
                </div>
              </div>
            ) : (
              <div className="phalanx-view animate-fade-in">
                <div className="phalanx-text-col">
                  <h4>PHALANX™ POLAR FLEECE</h4>
                  <p className="phalanx-p">
                    Only KORDA® uses premium thermal polar fleece to provide the biker with both a tangible heating solution to keep warm and yet look cool off the bike. Double-sided styling for touring in freezing altitudes.
                  </p>
                  <ul className="phalanx-specs-list">
                    <li>❄️ <b>Polar Insulation:</b> Tangible heat retention fibers.</li>
                    <li>🚴 <b>Comfort Cuffs:</b> Fitted thumb-loops for draft prevention.</li>
                    <li>🔥 <b>Double-Sided:</b> Standalone styling after reaching camp.</li>
                  </ul>
                  <button onClick={() => onNavigate('#/gear')} className="btn-primary mt-16">
                    BUY POLAR FLEECE NOW
                  </button>
                </div>
                <div className="phalanx-img-col">
                  <img 
                    src="https://www.kordamoto.com/wp-content/uploads/2024/08/Korda-Edge-2.0-Riding-Jacket-3-1024x731.jpg" 
                    alt="Korda Polar Fleece Liner" 
                    className="phalanx-layer-img"
                  />
                </div>
              </div>
            )}
          </div>
        </div>

        {/* 3. Promises Grid (Light Theme Cards) */}
        <div className="story-promises-section mt-80">
          <div className="section-header-center">
            <div className="hud-text">SERVICE ASSURANCE</div>
            <h2 className="section-title">THE KORDA® PROMISE</h2>
          </div>

          <div className="promises-grid">
            {promises.map((p, i) => (
              <div key={i} className={`glass-card promise-card reveal-item delay-${(i % 4) + 1}`}>
                <div className="promise-icon">{p.icon}</div>
                <h4 className="promise-title">{p.title}</h4>
                <p className="promise-desc">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>

      </div>

      <style>{`
        .story-section {
          background-color: var(--bg-body);
        }

        .narrative-grid {
          display: grid;
          grid-template-columns: 1.2fr 1fr;
          gap: 50px;
          align-items: center;
          margin-bottom: 60px;
        }

        .narrative-text-box {
          text-align: left;
        }

        .narrative-subtitle {
          font-size: 22px;
          color: var(--text-dark);
          margin-bottom: 16px;
        }

        .narrative-p {
          font-size: 15px;
          color: var(--text-muted);
          line-height: 1.7;
          margin-bottom: 16px;
        }

        /* Timeline panel */
        .timeline-panel {
          padding: 24px;
          border-radius: 8px;
          text-align: left;
        }

        .hud-title-bar {
          font-family: var(--font-title);
          font-size: 11px;
          color: var(--text-dim);
          border-bottom: 1px solid var(--border-light);
          padding-bottom: 8px;
          margin-bottom: 16px;
        }

        .timeline-mini-list {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .timeline-mini-row {
          display: flex;
          gap: 16px;
        }

        .timeline-mini-year {
          font-family: var(--font-title);
          font-size: 18px;
          font-weight: 800;
          color: var(--accent-red);
          flex-shrink: 0;
          width: 50px;
        }

        .timeline-mini-detail h6 {
          font-size: 13.5px;
          color: var(--text-dark);
          margin-bottom: 4px;
          letter-spacing: 0.02em;
        }

        .timeline-mini-detail p {
          font-size: 12px;
          color: var(--text-muted);
          line-height: 1.4;
        }

        /* Phalanx Modular System */
        .phalanx-card {
          padding: 50px 40px;
          text-align: left;
        }

        .phalanx-header {
          max-width: 800px;
          margin-bottom: 36px;
        }

        .phalanx-main-title {
          font-size: 32px;
          color: #fff;
          margin: 10px 0 16px;
        }

        .phalanx-desc-p {
          font-size: 15px;
          color: var(--text-light-muted);
          line-height: 1.7;
        }

        .phalanx-toggle-tabs {
          display: flex;
          gap: 10px;
          border-bottom: 1px solid rgba(255,255,255,0.06);
          padding-bottom: 16px;
          margin-bottom: 30px;
        }

        .phalanx-tab {
          background: rgba(255,255,255,0.02);
          border: 1px solid rgba(255,255,255,0.05);
          color: var(--text-light-muted);
          font-family: var(--font-title);
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.05em;
          padding: 10px 18px;
          border-radius: 4px;
          cursor: pointer;
          transition: all 0.2s;
        }

        .phalanx-tab.active {
          color: #fff;
          background: var(--accent-red);
          border-color: var(--accent-red);
        }

        .phalanx-view {
          display: grid;
          grid-template-columns: 1.2fr 1fr;
          gap: 40px;
          align-items: center;
        }

        .phalanx-text-col h4 {
          font-size: 20px;
          color: #fff;
          margin-bottom: 12px;
          letter-spacing: 0.02em;
        }

        .phalanx-p {
          font-size: 14px;
          color: var(--text-light-muted);
          line-height: 1.6;
          margin-bottom: 20px;
        }

        .phalanx-specs-list {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 8px;
          font-size: 13px;
        }

        .phalanx-specs-list b {
          color: #fff;
        }

        .phalanx-layer-img {
          width: 100%;
          border-radius: 8px;
          max-height: 240px;
          object-fit: cover;
          border: 1px solid rgba(255,255,255,0.05);
        }

        /* Promises */
        .promises-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 20px;
        }

        .promise-card {
          padding: 30px 20px;
          text-align: left;
        }

        .promise-icon {
          font-size: 28px;
          margin-bottom: 16px;
        }

        .promise-title {
          font-size: 14px;
          letter-spacing: 0.05em;
          color: var(--text-dark);
          margin-bottom: 8px;
        }

        .promise-desc {
          font-size: 12.5px;
          color: var(--text-muted);
          line-height: 1.5;
        }

        .mt-60 { margin-top: 60px; }
        .mt-80 { margin-top: 80px; }

        @media (max-width: 900px) {
          .narrative-grid {
            grid-template-columns: 1fr;
            gap: 30px;
          }
          .phalanx-view {
            grid-template-columns: 1fr;
            gap: 30px;
          }
          .promises-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
      `}</style>
    </section>
  );
}
