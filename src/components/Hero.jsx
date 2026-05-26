import React, { useState, useEffect } from 'react';

export default function Hero({ onNavigate }) {
  const [activeSlide, setActiveSlide] = useState(0);

  const slides = [
    {
      title: 'STORMTROOPER',
      subtitle: 'A REVOLUTION IN URBAN PROTECTION',
      image: 'https://www.kordamoto.com/wp-content/uploads/2026/03/korda-stormtrooper-1-2048x1152.jpg',
      badge: 'URBAN SERIES // EXTREME SAFETY'
    },
    {
      title: 'SONIC GP',
      subtitle: 'TRACK PRECISION & STREET AGGRESSION',
      image: 'https://www.kordamoto.com/wp-content/uploads/2025/09/KORDA-Sonic-GP-helmet-23-2048x1152.jpg',
      badge: 'PRO RACING // CERTIFIED'
    },
    {
      title: 'ICON SERIES',
      subtitle: 'AERODYNAMIC DOMINANCE',
      image: 'https://www.kordamoto.com/wp-content/uploads/2025/08/Korda-Icon-Helmet-55-2048x1152.jpg',
      badge: 'MATTE CARBON SHIELD'
    },
    {
      title: 'PATHFINDER',
      subtitle: 'ALL-IN-ONE RIDING COMBAT BOOT',
      image: 'https://www.kordamoto.com/wp-content/uploads/2022/12/Korda-tourance-bunny-helmet-4-2048x1463.jpg',
      badge: 'HEAVY DURABILITY // TOURING'
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const categories = [
    { name: 'HELMETS', count: '5 MODELS', label: 'H E L M E T S' },
    { name: 'JACKETS', count: '5 MODELS', label: 'J A C K E T S' },
    { name: 'GLOVES', count: '6 MODELS', label: 'G L O V E S' },
    { name: 'BOOTS', count: '3 MODELS', label: 'B O O T S' },
    { name: 'PANTS', count: '2 MODELS', label: 'P A N T S' },
    { name: 'LAYERS', count: '2 MODULES', label: 'L A Y E R S' },
    { name: 'ACCESSORIES', count: 'ACTIVE CATALOG', label: 'A C C E S S O R I E S' }
  ];

  return (
    <div className="hero-page">
      {/* 1. Cinematic Slider Showcase */}
      <section className="hero-slider-section">
        <div className="slider-container">
          {slides.map((slide, idx) => (
            <div 
              key={idx} 
              className={`slide-item ${activeSlide === idx ? 'active' : ''}`}
              style={{ backgroundImage: `linear-gradient(to right, rgba(0,0,0,0.85) 30%, rgba(0,0,0,0.2) 70%), url(${slide.image})` }}
            >
              <div className="slide-content container">
                <div className="hud-text hud-text-red mb-12">{slide.badge}</div>
                <h1 className="slide-title">{slide.title}</h1>
                <p className="slide-subtitle">{slide.subtitle}</p>
                <div className="slide-cta-row">
                  <a href="#/gear" onClick={(e) => { e.preventDefault(); onNavigate('#/gear'); }} className="btn-primary">
                    EXPLORE COLLECTION
                  </a>
                </div>
              </div>
            </div>
          ))}

          {/* Dots Indicator */}
          <div className="slider-dots">
            {slides.map((_, idx) => (
              <button 
                key={idx} 
                className={`dot-indicator ${activeSlide === idx ? 'active' : ''}`}
                onClick={() => setActiveSlide(idx)}
                aria-label={`Show slide ${idx+1}`}
              ></button>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Better By Design Pitch Block (White Theme) */}
      <section className="better-design-section">
        <div className="container design-grid">
          <div className="design-left reveal-item">
            <div className="hud-text">DESIGN PHILOSOPHY</div>
            <h2 className="design-title-h2">BETTER BY DESIGN!</h2>
          </div>
          <div className="design-right reveal-item delay-1">
            <p className="design-pitch-p">
              Each KORDA® product is designed with the rider in mind. Products are meticulously tailored to fit better and look better without compromising on safety. No awkward shapes. Pure technical performance.
            </p>
          </div>
        </div>
      </section>

      {/* 3. Real Category Matrix Grid */}
      <section className="category-matrix-section">
        <div className="container">
          <div className="matrix-title-bar reveal-item">
            <div className="hud-text hud-text-red">GEAR CODES // CLASSIFICATION MATRIX</div>
            <h2 className="matrix-title">ARMORY MODULES</h2>
          </div>

          <div className="categories-matrix-grid">
            {categories.map((cat, i) => (
              <div 
                key={i} 
                onClick={() => onNavigate('#/gear')}
                className={`category-matrix-card glass-card reveal-item delay-${(i % 4) + 1}`}
              >
                <div className="cat-matrix-label">{cat.label}</div>
                <div className="cat-matrix-footer">
                  <span className="cat-spec">{cat.count}</span>
                  <span className="cat-explore-arrow">EXPLORE &rarr;</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. About Korda Segment (White / Light Theme) */}
      <section className="about-korda-section section-padding">
        <div className="container about-grid">
          <div className="about-left-text reveal-item">
            <div className="hud-text">TACTICAL OVERVIEW</div>
            <h2 className="section-title">ABOUT KORDA</h2>
            <p className="about-desc-p">
              KORDA® Motorcycle Lifestyle is a young brand that believes that motorcycling is a lifestyle choice and that its gear should reflect that same passion and vibrant energy.
            </p>
            <p className="about-desc-p">
              The core focus of KORDA® is to engineer protective gear that is designed to be easy to use and yet offer the highest levels of protection possible for every occasion.
            </p>
            <button onClick={() => onNavigate('#/story')} className="btn-secondary mt-16">
              READ MORE STORIES
            </button>
          </div>
          <div className="about-right-visual glass-card reveal-item delay-2">
            <div className="visual-image-overlay">
              <span className="hud-text hud-text-cyan">KORDA® HELMET CLOSEUP</span>
            </div>
            <img 
              src="https://www.kordamoto.com/wp-content/uploads/2025/06/NEO-7-2048x1152.jpg" 
              alt="Korda Neo Helmet Close up" 
              className="about-closeup-img"
            />
          </div>
        </div>
      </section>

      {/* 5. Highlight Prom Promise and Top Items */}
      <section className="promise-highlights-section dark-panel section-padding">
        <div className="container">
          <div className="promise-block reveal-item">
            <div className="hud-text hud-text-red">OUR PROMISE // MISSION STATEMENT</div>
            <h2 className="promise-title">THE KORDA® QUALITY OATH</h2>
            <p className="promise-text-p">
              KORDA® stands by its products and believes that riders should be able to depend on the brand. To deliver reliable protective products, we believe in only working with the best premium materials and rigorous testing processes. Our ultimate goal is that a motorcyclist should have the best riding experience possible with KORDA®.
            </p>
          </div>

          <div className="top-products-title-bar reveal-item">
            <div className="hud-text hud-text-cyan">ACTIVE CATALOG // FEATURED RUN</div>
            <h3 className="featured-headline">TOP GEAR ARCHIVES</h3>
          </div>

          <div className="featured-products-grid">
            {/* Neo Helmet */}
            <div className="featured-item-card glass reveal-item delay-1">
              <div className="item-image-wrapper">
                <img 
                  src="https://www.kordamoto.com/wp-content/uploads/2025/06/NEO-7-2048x1152.jpg" 
                  alt="Korda Neo Helmet" 
                  className="featured-item-img"
                />
              </div>
              <div className="item-details">
                <span className="item-badge">NEO</span>
                <h4 className="item-name">PREMIUM SPORTS HELMET</h4>
                <p className="item-desc">Advanced ventilation, dual-visor setup, high-impact shell build.</p>
                <button onClick={() => onNavigate('#/gear')} className="btn-secondary item-btn">
                  EXPLORE SPECIFICATIONS
                </button>
              </div>
            </div>

            {/* Shockwave Helmets */}
            <div className="featured-item-card glass reveal-item delay-2">
              <div className="item-image-wrapper">
                <img 
                  src="https://www.kordamoto.com/wp-content/uploads/2025/06/Korda-Shockwave-helmet-21-2048x1152.jpg" 
                  alt="Korda Shockwave Helmet" 
                  className="featured-item-img"
                />
              </div>
              <div className="item-details">
                <span className="item-badge">SHOCKWAVE</span>
                <h4 className="item-name">ECE 22.06 & ISI CERTIFIED</h4>
                <p className="item-desc">Premium shock absorptive layers, track ready racing locks.</p>
                <button onClick={() => onNavigate('#/gear')} className="btn-secondary item-btn">
                  EXPLORE SPECIFICATIONS
                </button>
              </div>
            </div>

            {/* Tourmaster Boot */}
            <div className="featured-item-card glass reveal-item delay-3">
              <div className="item-image-wrapper">
                <img 
                  src="https://www.kordamoto.com/wp-content/uploads/2022/12/Korda-tourance-bunny-helmet-4-2048x1463.jpg" 
                  alt="Korda Tourmaster Boot" 
                  className="featured-item-img"
                />
              </div>
              <div className="item-details">
                <span className="item-badge">TOURMASTER</span>
                <h4 className="item-name">HIGH RIDING BOOT // D3O</h4>
                <p className="item-desc">With state-of-the-art D3O impact dispersion protectors fitted.</p>
                <button onClick={() => onNavigate('#/gear')} className="btn-secondary item-btn">
                  EXPLORE SPECIFICATIONS
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        .hero-page {
          background-color: var(--bg-body);
        }

        /* 1. Slider */
        .hero-slider-section {
          height: 600px;
          position: relative;
          overflow: hidden;
        }

        .slider-container {
          position: relative;
          height: 100%;
          width: 100%;
        }

        .slide-item {
          position: absolute;
          inset: 0;
          background-size: cover;
          background-position: center;
          display: flex;
          align-items: center;
          opacity: 0;
          visibility: hidden;
          transition: opacity 0.8s ease, visibility 0.8s ease;
          z-index: 1;
        }

        .slide-item.active {
          opacity: 1;
          visibility: visible;
          z-index: 2;
        }

        .slide-content {
          text-align: left;
          animation: fadeInUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        .slide-title {
          font-family: var(--font-title);
          font-size: 64px;
          color: #fff;
          font-weight: 800;
          line-height: 1;
          letter-spacing: -0.03em;
        }

        .slide-subtitle {
          font-size: 18px;
          color: rgba(255,255,255,0.8);
          margin: 12px 0 28px;
        }

        .slider-dots {
          position: absolute;
          bottom: 24px;
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          gap: 12px;
          z-index: 10;
        }

        .dot-indicator {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: rgba(255,255,255,0.4);
          border: none;
          cursor: pointer;
          transition: all 0.3s;
        }

        .dot-indicator.active {
          background: var(--accent-red);
          transform: scale(1.3);
          box-shadow: 0 0 10px var(--accent-red-glow);
        }

        /* 2. Better By Design */
        .better-design-section {
          background: var(--bg-light);
          border-bottom: 1px solid var(--border-light);
          padding: 60px 0;
        }

        .design-grid {
          display: grid;
          grid-template-columns: 1fr 2fr;
          gap: 40px;
          align-items: center;
        }

        .design-left {
          text-align: left;
        }

        .design-title-h2 {
          font-size: 32px;
          margin-top: 8px;
        }

        .design-right {
          text-align: left;
        }

        .design-pitch-p {
          font-size: 16px;
          line-height: 1.6;
          color: var(--text-muted);
        }

        /* 3. Category matrix */
        .category-matrix-section {
          padding: 80px 0;
        }

        .matrix-title-bar {
          text-align: left;
          margin-bottom: 36px;
        }

        .matrix-title {
          font-size: 28px;
          margin-top: 6px;
        }

        .categories-matrix-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 20px;
        }

        .category-matrix-card {
          padding: 30px 24px;
          cursor: pointer;
          text-align: left;
          display: flex;
          flex-direction: column;
          height: 160px;
          justify-content: space-between;
        }

        .cat-matrix-label {
          font-family: var(--font-title);
          font-weight: 800;
          font-size: 15px;
          color: var(--text-dark);
          letter-spacing: 0.1em;
          border-left: 3px solid var(--accent-red);
          padding-left: 12px;
          line-height: 1.2;
        }

        .cat-matrix-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 11px;
          color: var(--text-dim);
          border-top: 1px solid var(--border-light);
          padding-top: 12px;
        }

        .cat-explore-arrow {
          font-weight: 700;
          color: var(--accent-red);
          opacity: 0;
          transform: translateX(-4px);
          transition: all 0.3s;
        }

        .category-matrix-card:hover .cat-explore-arrow {
          opacity: 1;
          transform: translateX(0);
        }

        /* 4. About */
        .about-korda-section {
          background-color: var(--bg-light);
          border-top: 1px solid var(--border-light);
          border-bottom: 1px solid var(--border-light);
        }

        .about-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 60px;
          align-items: center;
        }

        .about-left-text {
          text-align: left;
        }

        .about-desc-p {
          font-size: 15px;
          color: var(--text-muted);
          line-height: 1.7;
          margin-top: 16px;
        }

        .about-right-visual {
          position: relative;
          border-radius: 8px;
          overflow: hidden;
          height: 340px;
        }

        .visual-image-overlay {
          position: absolute;
          top: 16px;
          left: 16px;
          background: rgba(255, 255, 255, 0.9);
          padding: 6px 14px;
          border-radius: 4px;
          z-index: 5;
        }

        .about-closeup-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.6s;
        }

        .about-right-visual:hover .about-closeup-img {
          transform: scale(1.04);
        }

        /* 5. Promise Highlights (Dark panel) */
        .promise-highlights-section {
          border-radius: 0;
          border-left: none;
          border-right: none;
        }

        .promise-block {
          text-align: left;
          max-width: 800px;
          margin-bottom: 80px;
          border-left: 3px solid var(--accent-red);
          padding-left: 24px;
        }

        .promise-title {
          font-size: 32px;
          margin: 10px 0 16px;
        }

        .promise-text-p {
          font-size: 15px;
          line-height: 1.7;
          color: var(--text-light-muted);
        }

        .top-products-title-bar {
          text-align: left;
          margin-bottom: 30px;
        }

        .featured-headline {
          font-size: 24px;
          margin-top: 6px;
          color: #fff;
        }

        .featured-products-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 30px;
        }

        .featured-item-card {
          border-radius: 8px;
          border-color: rgba(255,255,255,0.05);
          overflow: hidden;
          background: rgba(255,255,255,0.02);
          display: flex;
          flex-direction: column;
          text-align: left;
          transition: all 0.4s;
        }

        .featured-item-card:hover {
          transform: translateY(-4px);
          border-color: rgba(0, 180, 216, 0.2);
          box-shadow: 0 10px 25px rgba(0,0,0,0.5);
        }

        .item-image-wrapper {
          height: 200px;
          overflow: hidden;
          background: rgba(0,0,0,0.2);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .featured-item-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.6s;
        }

        .featured-item-card:hover .featured-item-img {
          transform: scale(1.05);
        }

        .item-details {
          padding: 24px;
          display: flex;
          flex-direction: column;
          flex-grow: 1;
        }

        .item-badge {
          font-family: var(--font-title);
          font-weight: 700;
          font-size: 10px;
          color: var(--accent-cyan);
          letter-spacing: 0.1em;
          margin-bottom: 6px;
        }

        .item-name {
          font-size: 16px;
          color: #fff;
          margin-bottom: 8px;
        }

        .item-desc {
          font-size: 13px;
          color: var(--text-light-muted);
          line-height: 1.5;
          margin-bottom: 24px;
          flex-grow: 1;
        }

        .item-btn {
          font-size: 11px;
          border-color: rgba(255,255,255,0.15);
          color: #fff;
        }

        .item-btn:hover {
          background: #fff;
          color: #000;
        }

        .mt-12 { margin-bottom: 12px; }

        @media (max-width: 900px) {
          .hero-slider-section {
            height: 480px;
          }
          .slide-title {
            font-size: 40px;
          }
          .design-grid {
            grid-template-columns: 1fr;
            gap: 20px;
          }
          .categories-matrix-grid {
            grid-template-columns: repeat(2, 1fr);
          }
          .about-grid {
            grid-template-columns: 1fr;
            gap: 40px;
          }
          .featured-products-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
}
