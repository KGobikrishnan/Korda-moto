import React, { useState } from 'react';

export default function GearCatalog({ onAddToCart, onAddToFavs }) {
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFeatures, setSelectedFeatures] = useState([]);
  const [activeSheetProduct, setActiveSheetProduct] = useState(null);

  const categories = ['ALL', 'HELMETS', 'JACKETS', 'GLOVES', 'PANTS', 'JEANS', 'PHALANX LINERS'];

  const products = [
    // --- HELMETS ---
    {
      id: 1,
      name: 'KORDA® STORMTROOPER HELMET',
      category: 'HELMETS',
      price: '₹12,800',
      image: 'https://www.kordamoto.com/wp-content/uploads/2026/03/korda-stormtrooper-1-2048x1152.jpg',
      badge: 'URBAN SAFETY',
      rating: 4.9,
      features: ['ECE 22.06', 'High Ventilation', 'Double Visor'],
      shortDesc: 'A revolution in urban rider protection featuring aerospace-grade shells and aerodynamic ventilation.',
      specifications: {
        'Safety Standard': 'ECE 22.06 & ISI Certified protective shell',
        'Impact Protection': 'High density shock absorption EPS inner core structure',
        'Ventilation': 'Active direct-air intake vent slots at chin and crown',
        'Visor Details': 'Scratch resistant smoke visor with pinlock readiness'
      },
      impactZones: ['Crown', 'Mandible', 'Rear Temples']
    },
    {
      id: 2,
      name: 'KORDA® SONIC GP HELMET',
      category: 'HELMETS',
      price: '₹14,500',
      image: 'https://www.kordamoto.com/wp-content/uploads/2025/09/KORDA-Sonic-GP-helmet-23-2048x1152.jpg',
      badge: 'TRACK SERIES',
      rating: 4.8,
      features: ['ECE 22.06', 'Aerodynamic Visor'],
      shortDesc: 'Track precision blended with aggressive daily street layouts. High speed drag tested.',
      specifications: {
        'Safety Standard': 'ECE 22.06 high velocity crash approved',
        'Visor System': 'Ultra-wide viewing angle with locking buckle system',
        'Structure': 'High pressure thermal injected multi-composite shell'
      },
      impactZones: ['Crown', 'Chin guard', 'Side panels']
    },
    {
      id: 3,
      name: 'KORDA® ICON HELMET',
      category: 'HELMETS',
      price: '₹15,200',
      image: 'https://www.kordamoto.com/wp-content/uploads/2025/08/Korda-Icon-Helmet-55-2048x1152.jpg',
      badge: 'AERO ACTIVE',
      rating: 4.9,
      features: ['ECE 22.06', 'Carbon Blend', 'Double Visor'],
      shortDesc: 'Matte carbon aerodynamic Dominator helmet engineered for extreme highway speed touring.',
      specifications: {
        'Safety Rating': 'ECE 22.06 certified impact resistance shell',
        'Lining Core': 'Removable sanitized moisture wicking interior cushions'
      },
      impactZones: ['Crown', 'Front lobes']
    },
    // --- JACKETS ---
    {
      id: 4,
      name: 'KORDA® STREET JACKET',
      category: 'JACKETS',
      price: '₹6,800',
      image: 'https://www.kordamoto.com/wp-content/uploads/2025/06/KORDA-Street-Riding-Jacket-B11-1024x780.jpg',
      badge: 'URBAN TOURING',
      rating: 4.7,
      features: ['CE Level 2 Armor', 'High Ventilation', 'Street Comfort'],
      shortDesc: 'A casual, ultra-lightweight commuter jacket engineered for the everyday urban biker.',
      specifications: {
        'Chassis Fabric': 'High airflow AeroMesh™ paired with heavy-duty ballistic panels',
        'Impact Armor': 'CE Level 2 certified Safe-Tech EN-1621 guards at shoulders and elbows',
        'Reflective details': 'Integrated high-visibility active reflectives for safe night rides'
      },
      impactZones: ['Shoulders', 'Elbows', 'Upper spine']
    },
    {
      id: 5,
      name: 'KORDA® URBAN JACKET',
      category: 'JACKETS',
      price: '₹8,200',
      image: 'https://www.kordamoto.com/wp-content/uploads/2025/11/KORDA-Urban-Riding-Jacket-A6-1024x576.jpg',
      badge: 'TACTICAL SHIELD',
      rating: 4.8,
      features: ['CE Level 2 Armor', 'Waterproof Option'],
      shortDesc: 'A true urban commuter tactical jacket with the premium hardware specs to back it up.',
      specifications: {
        'Outer Fabric': 'Heavy-duty 600D DuraCor™ ballistic weave overlay',
        'Impact Protection': 'Safe-Tech Level 2 soft protective pads fitted internally'
      },
      impactZones: ['Elbow joints', 'Back plate']
    },
    {
      id: 6,
      name: 'KORDA® EDGE 2.0 JACKET',
      category: 'JACKETS',
      price: '₹9,800',
      image: 'https://www.kordamoto.com/wp-content/uploads/2024/08/Korda-Edge-2.0-Riding-Jacket-3-1024x731.jpg',
      badge: 'BEST SELLER',
      rating: 4.9,
      features: ['CE Level 2 Armor', 'High Ventilation', 'PHALANX Compatible'],
      shortDesc: 'A trendy sports touring jacket loaded with Safe-Tech Level 2 armour grids and ventilation slots.',
      specifications: {
        'Shell Material': 'MaxTex® 600D polyester with SupraMesh™ ventilation templates',
        'Armour Slots': 'Includes Level 2 certified guards with back armor standard'
      },
      impactZones: ['Shoulders', 'Elbows', 'Full back']
    },
    {
      id: 7,
      name: 'KORDA® FURY JACKET',
      category: 'JACKETS',
      price: '₹11,500',
      image: 'https://www.kordamoto.com/wp-content/uploads/2022/12/Korda-Fury-Riding-Jacket-Fluorescent-Yellow-3-1024x731.jpg',
      badge: 'HIGH VIS PRO',
      rating: 4.9,
      features: ['CE Level 2 Armor', 'High Visibility', 'High Ventilation'],
      shortDesc: 'A premium, stylish, lightweight technical sports jacket featuring high-visibility fluorescence.',
      specifications: {
        'Shell Grid': 'High density breathable mesh combined with impact-shielding cordura overlays',
        'Armor Set': 'Equipped with Safe-Tech CE Level 2 lightweight armored inserts'
      },
      impactZones: ['Forearms', 'Shoulder caps']
    },
    {
      id: 8,
      name: 'KORDA® SUMMIT JACKET',
      category: 'JACKETS',
      price: '₹14,900',
      image: 'https://www.kordamoto.com/wp-content/uploads/2022/12/KORDA-SUMMIT-RIDING-JACKET-RED-6-1-1024x731.jpg',
      badge: 'ADVENTURE PRO',
      rating: 4.9,
      features: ['CE Level 2 Armor', 'Waterproof Option', 'Premium Comfort'],
      shortDesc: 'European-designed, premium pro-level adventure touring jacket ready for cross-country runs.',
      specifications: {
        'Adventure chassis': 'Reinforced dual-weave ripstop fabric coupled with SupraMesh™ airflow channels',
        'Adjustment Core': 'Multi-point waist and arm adjusters for absolute riding comfort'
      },
      impactZones: ['Elbows', 'Shoulders', 'Full spinal shield']
    },
    // --- GLOVES ---
    {
      id: 9,
      name: 'KORDA® STREET 2.0 SF GLOVES',
      category: 'GLOVES',
      price: '₹2,600',
      image: 'https://www.kordamoto.com/wp-content/uploads/2022/12/Korda-Fury-Riding-Jacket-Fluorescent-Yellow-3-1024x731.jpg',
      badge: 'DAILY RUNNER',
      rating: 4.7,
      features: ['High Ventilation', 'Comfort Grip'],
      shortDesc: 'Engineered specifically for the modern city commuter. Lightweight and highly breathing.',
      specifications: {
        'Chassis': 'Stretch fabric back with pre-curved leather palm pads',
        'Knuckles': 'Molded tactical rubber safety protectors'
      },
      impactZones: ['Main knuckles', 'Palm slide']
    },
    {
      id: 10,
      name: 'KORDA® TRIAD GLOVES',
      category: 'GLOVES',
      price: '₹3,400',
      image: 'https://www.kordamoto.com/wp-content/uploads/2024/08/Korda-Edge-2.0-Riding-Jacket-3-1024x731.jpg',
      badge: 'PRECISE FIT',
      rating: 4.8,
      features: ['Carbon Blend', 'Comfort Grip'],
      shortDesc: 'Protection. Precision. Performance. Armored carbon knuckles fitted for super-moto pilots.',
      specifications: {
        'Material': 'Full grain leather reinforced palm with carbon safety plates'
      },
      impactZones: ['Metacarpals', 'Scaphoid pad']
    },
    {
      id: 11,
      name: 'KORDA® HYBRID GLOVES',
      category: 'GLOVES',
      price: '₹3,900',
      image: 'https://www.kordamoto.com/wp-content/uploads/2025/11/KORDA-Urban-Riding-Jacket-A6-1024x576.jpg',
      badge: 'DUAL PERFORMANCE',
      rating: 4.8,
      features: ['CE Level 2 Armor', 'High Ventilation'],
      shortDesc: 'High Performance hybrid riding gloves blending soft stretch mesh with hard-shell safety plates.',
      specifications: {
        'Chassis': 'AeroMesh ventilation core with reinforced goat-skin palm elements'
      },
      impactZones: ['Main knuckles', 'Wrist slider']
    },
    {
      id: 12,
      name: 'KORDA® ADVENTURE GLOVES',
      category: 'GLOVES',
      price: '₹4,500',
      image: 'https://www.kordamoto.com/wp-content/uploads/2025/06/KORDA-Street-Riding-Jacket-B11-1024x780.jpg',
      badge: 'TOUR READY',
      rating: 4.8,
      features: ['CE Level 2 Armor', 'Comfort Grip', 'Waterproof Option'],
      shortDesc: 'Active Fit and Dynamic Protection for long-distance terrain touring and high-impact conditions.',
      specifications: {
        'Grip core': 'Silicone textured palm segments for no-slip clutch control'
      },
      impactZones: ['Finger joints', 'Palm heel']
    },
    {
      id: 13,
      name: 'KORDA® GUARD GLOVES',
      category: 'GLOVES',
      price: '₹4,800',
      image: 'https://www.kordamoto.com/wp-content/uploads/2025/08/Korda-Icon-Helmet-55-2048x1152.jpg',
      badge: 'SPRINT RACING',
      rating: 4.9,
      features: ['Carbon Blend', 'CE Level 2 Armor'],
      shortDesc: 'Technical & advanced riding gloves, tailor-made for your next aggressive highway sprint.',
      specifications: {
        'Knuckles': 'Aerospace carbon fiber shields with integrated high flow air scoops'
      },
      impactZones: ['Metacarpals', 'Finger joints', 'Palm edge']
    },
    {
      id: 14,
      name: 'KORDA® SPLASH WATERPROOF GLOVES',
      category: 'GLOVES',
      price: '₹3,800',
      image: 'https://www.kordamoto.com/wp-content/uploads/2025/09/KORDA-Sonic-GP-helmet-23-2048x1152.jpg',
      badge: 'RAIN SHIELD',
      rating: 4.7,
      features: ['Waterproof', 'Comfort Grip'],
      shortDesc: 'High-performance gloves that serve as your shield against the challenges of wet monsoon weather.',
      specifications: {
        'Rain Membrane': 'HydraTec® waterproof internal lining with taped breathable seams'
      },
      impactZones: ['Knuckles', 'Palm slide']
    },
    // --- PANTS & JEANS ---
    {
      id: 15,
      name: 'KORDA® FURY RIDING PANTS',
      category: 'PANTS',
      price: '₹8,900',
      image: 'https://www.kordamoto.com/wp-content/uploads/2022/12/KORDA-FURY-RIDING-PANTS-3-1.jpg',
      badge: 'AEROMESH PRO',
      rating: 4.9,
      features: ['CE Level 2 Armor', 'High Ventilation', 'Accordion Stretch'],
      shortDesc: 'Constructed from AeroMesh™ and heavy ballistic 600D Duracor™ fabric paired with level 2 Safe-tech knee guards.',
      specifications: {
        'Chassis Construction': 'Heavy duty ballistic 600D DuraCor™ abrasion-resistant textile overlay',
        'Ventilation System': 'Tailored AeroMesh™ breathable panels for premium all-day comfort',
        'Joint Protectors': 'CE Level 2 Safe-Tech certified knee protectors (adjustable height slots)',
        'Flex Comfort': 'Accordion stretch panels behind waist and knees with Lycra behind knees',
        'Traction Grip': 'Silicone printed grip on the seat area to prevent seat slippage'
      },
      impactZones: ['Knees', 'Hips', 'Seat Area']
    },
    {
      id: 16,
      name: 'KORDA® MOTORCYCLE DENIM JEANS',
      category: 'JEANS',
      price: '₹7,500',
      image: 'https://www.kordamoto.com/wp-content/uploads/2022/12/KORDA-FURY-RIDING-PANTS-3-1.jpg',
      badge: 'KEVLAR RETRO',
      rating: 4.8,
      features: ['CE Level 2 Armor', 'Kevlar Lining', 'Accordion Stretch'],
      shortDesc: 'Motorcycle denims focused on absolute comfort & safety, featuring heavy-duty weave denim.',
      specifications: {
        'Fabric Base': 'Heavy-duty 14oz Denim textile with Triple-stitched outseam reinforcement',
        'Aramid Armor': 'Genuine Kevlar® yellow shielding panels lined inside knee and seat zones',
        'Joint Shields': 'CE Level 2 Safe-Tech EN-1621 impact protectors (adjustable heights)',
        'Cooling': 'Two zippered air intake ventilation slots placed along thighs'
      },
      impactZones: ['Knees', 'Seat area', 'Side hip bones']
    },
    // --- PHALANX LINERS ---
    {
      id: 17,
      name: 'PHALANX™ HYDRATEC PARKA',
      category: 'PHALANX LINERS',
      price: '₹3,500',
      image: 'https://www.kordamoto.com/wp-content/uploads/2022/12/Korda-Fury-Riding-Jacket-Fluorescent-Yellow-3-1024x731.jpg',
      badge: 'PHALANX LAYER',
      rating: 4.8,
      features: ['Waterproof'],
      shortDesc: 'Only KORDA® uses premium HydraTec membranes with taped seams to ensure a truly rainproof cover.',
      specifications: {
        'Water Column': '12,000mm hydrostatic resistance water-tight membrane rating',
        'Breathability': '7,500g/m2 dynamic atmospheric vapor breathability standard',
        'Taping': 'Full thermo-taped seams with standalone styling off the bike'
      },
      impactZones: ['Water seams']
    },
    {
      id: 18,
      name: 'PHALANX™ POLAR FLEECE',
      category: 'PHALANX LINERS',
      price: '₹2,900',
      image: 'https://www.kordamoto.com/wp-content/uploads/2024/08/Korda-Edge-2.0-Riding-Jacket-3-1024x731.jpg',
      badge: 'PHALANX LAYER',
      rating: 4.9,
      features: ['Thermal Fleece'],
      shortDesc: 'Premium polar fleece thermal liner delivering high heating while riding and looking cool off the bike.',
      specifications: {
        'Material Density': '300gsm anti-pill premium polar thermal fleece backing',
        'Styling': 'Full YKK front zip with secure thumb loops and side pockets'
      },
      impactZones: ['Thermal insulation']
    }
  ];

  const handleFeatureToggle = (feature) => {
    if (selectedFeatures.includes(feature)) {
      setSelectedFeatures(selectedFeatures.filter(f => f !== feature));
    } else {
      setSelectedFeatures([...selectedFeatures, feature]);
    }
  };

  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === 'ALL' || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          product.shortDesc.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFeatures = selectedFeatures.every(feat => product.features.includes(feat));
    return matchesCategory && matchesSearch && matchesFeatures;
  });

  const availableFeatures = ['CE Level 2 Armor', 'High Ventilation', 'Waterproof', 'Carbon Blend', 'Kevlar Lining', 'Accordion Stretch'];

  return (
    <section className="catalog-section section-padding">
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header-center">
          <div className="hud-text">TACTICAL DATABASE</div>
          <h2 className="section-title">GEAR & APPAREL DECK</h2>
          <p className="section-subtitle">Select any category to browse KORDA® helmets, jackets, riding pants, Kevlar jeans, and modular Phalanx liners.</p>
        </div>

        {/* Search & Tabs Controls */}
        <div className="filters-container glass">
          <div className="filters-top">
            <div className="search-bar-wrapper">
              <span className="search-icon">🔍</span>
              <input
                type="text"
                placeholder="SEARCH FOR STREET, URBAN, EDGE OR FURY..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="search-input"
              />
            </div>
            
            <div className="category-tabs">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`cat-tab ${selectedCategory === cat ? 'active' : ''}`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="features-checklist-bar">
            <span className="checklist-label">SAFETY ARCHITECTURES:</span>
            <div className="checklist-options">
              {availableFeatures.map((feat) => (
                <label key={feat} className="feat-checkbox-label">
                  <input
                    type="checkbox"
                    checked={selectedFeatures.includes(feat)}
                    onChange={() => handleFeatureToggle(feat)}
                    className="feat-checkbox"
                  />
                  <span className="custom-check-box"></span>
                  {feat.toUpperCase()}
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Dynamic Products Grid */}
        <div className="products-grid">
          {filteredProducts.map((p, idx) => (
            <div key={p.id} className={`product-card-wrap glass-card reveal-item delay-${(idx % 2) + 1}`}>
              <div className="product-badge-bar">
                <span className="hud-text product-badge">{p.badge}</span>
                <span className="product-rating">★ {p.rating}</span>
              </div>
              
              <div className="product-image-container" onClick={() => setActiveSheetProduct(p)}>
                <img src={p.image} alt={p.name} className="product-card-image" />
                <div className="product-hover-overlay">
                  <span className="hud-text hud-text-cyan">EXAMINE BLUEPRINTS</span>
                </div>
              </div>

              <div className="product-info-panel">
                <div className="product-category-hud">{p.category} // TACTICAL SPEC</div>
                <h3 className="product-name" onClick={() => setActiveSheetProduct(p)}>{p.name}</h3>
                <p className="product-brief">{p.shortDesc}</p>
                
                <div className="product-footer-hud">
                  <span className="product-price">{p.price}</span>
                  <div className="product-actions-group">
                    <button 
                      onClick={() => onAddToFavs()} 
                      className="btn-icon-fav" 
                      aria-label="Add product to tactical list"
                    >
                      ♥
                    </button>
                    <button 
                      onClick={() => onAddToCart()} 
                      className="btn-primary btn-add-bag"
                    >
                      ACQUIRE
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Spring-Animated Center Popup (Desktop) and Slide-Up Sheet Drawer (Mobile) */}
      {activeSheetProduct && (
        <div className="bottom-sheet-overlay">
          {/* Backdrop blur fade-in */}
          <div className="sheet-backdrop animate-backdrop" onClick={() => setActiveSheetProduct(null)}></div>
          
          <div className="bottom-sheet-drawer glass animate-sheet">
            {/* Native pull-handle drawer indicator (Mobile) */}
            <div className="sheet-pull-handle" onClick={() => setActiveSheetProduct(null)}></div>
            <button className="sheet-close-x" onClick={() => setActiveSheetProduct(null)}>&times;</button>
            
            <div className="sheet-scrollable-content">
              <div className="sheet-layout-grid">
                
                {/* Visual side */}
                <div className="sheet-visual-col animate-fade-in stagger-1">
                  <div className="sheet-tech-header">
                    <span>SPECIFICATION VECTOR // 0{activeSheetProduct.id}</span>
                    <span className="blinking-dot"></span>
                  </div>
                  
                  <div className="sheet-img-wrap">
                    <img src={activeSheetProduct.image} alt={activeSheetProduct.name} className="sheet-large-img" />
                  </div>

                  <div className="sheet-impact-zones">
                    <h5 className="specs-table-title">IMPACT SHIELD COORDINATES</h5>
                    <div className="sheet-zones-flex">
                      {activeSheetProduct.impactZones.map((zone, idx) => (
                        <span key={idx} className="sheet-zone-tag">
                          🎯 {zone.toUpperCase()}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Specs text list */}
                <div className="sheet-specs-col animate-fade-in stagger-2">
                  <div className="sheet-title-area">
                    <div className="hud-text">{activeSheetProduct.category} BLUEPRINT LOG</div>
                    <h2 className="sheet-product-title">{activeSheetProduct.name}</h2>
                    <div className="sheet-price">{activeSheetProduct.price}</div>
                  </div>

                  <p className="sheet-brief-p">{activeSheetProduct.shortDesc}</p>

                  <div className="sheet-specs-table">
                    <h5 className="specs-table-title">DIAGNOSTIC BLUEPRINTS</h5>
                    <div className="sheet-specs-rows">
                      {Object.entries(activeSheetProduct.specifications).map(([key, val], index) => (
                        <div 
                          key={key} 
                          className={`sheet-spec-row animate-fade-in stagger-${index + 3}`}
                        >
                          <span className="sheet-spec-key">{key.toUpperCase()}:</span>
                          <span className="sheet-spec-val">{val}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="sheet-action-row animate-fade-in stagger-5">
                    <button 
                      onClick={() => { onAddToCart(); setActiveSheetProduct(null); }} 
                      className="btn-primary w-full"
                    >
                      ADD TO GEAR BAG
                    </button>
                    <button 
                      onClick={() => { onAddToFavs(); setActiveSheetProduct(null); }} 
                      className="btn-secondary w-full"
                    >
                      FAVORITE MODEL
                    </button>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </div>
      )}

      <style>{`
        .catalog-section {
          background-color: var(--bg-body);
        }

        .filters-container {
          border-radius: 8px;
          padding: 24px;
          margin-bottom: 40px;
        }

        .filters-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 20px;
          border-bottom: 1px solid var(--border-light);
          padding-bottom: 20px;
          margin-bottom: 20px;
        }

        .search-bar-wrapper {
          position: relative;
          flex-grow: 1;
          max-width: 420px;
        }

        .search-icon {
          position: absolute;
          left: 16px;
          top: 50%;
          transform: translateY(-50%);
          font-size: 14px;
          color: var(--text-dim);
        }

        .search-input {
          width: 100%;
          background: var(--bg-input-light);
          border: 1px solid var(--border-light);
          border-radius: 4px;
          padding: 12px 16px 12px 42px;
          color: var(--text-dark);
          font-family: var(--font-title);
          font-size: 13px;
          letter-spacing: 0.05em;
          transition: all 0.3s;
        }

        .search-input:focus {
          border-color: var(--accent-red);
          background: #fff;
          outline: none;
        }

        .category-tabs {
          display: flex;
          gap: 6px;
        }

        .cat-tab {
          background: rgba(0, 0, 0, 0.02);
          border: 1px solid var(--border-light);
          color: var(--text-muted);
          font-family: var(--font-title);
          font-size: 11px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          padding: 8px 14px;
          border-radius: 4px;
          cursor: pointer;
          transition: all 0.2s;
        }

        .cat-tab:hover {
          color: var(--text-dark);
          border-color: rgba(0,0,0,0.15);
        }

        .cat-tab.active {
          color: #fff;
          background: var(--text-dark);
          border-color: var(--text-dark);
        }

        /* Features */
        .features-checklist-bar {
          display: flex;
          align-items: center;
          gap: 16px;
          text-align: left;
        }

        .checklist-label {
          font-family: var(--font-title);
          font-size: 11px;
          font-weight: 700;
          color: var(--text-dim);
          letter-spacing: 0.05em;
        }

        .checklist-options {
          display: flex;
          flex-wrap: wrap;
          gap: 16px;
        }

        .feat-checkbox-label {
          display: flex;
          align-items: center;
          gap: 8px;
          cursor: pointer;
          font-size: 11px;
          font-weight: 700;
          color: var(--text-muted);
        }

        .feat-checkbox {
          display: none;
        }

        .custom-check-box {
          width: 14px;
          height: 14px;
          border: 1.5px solid #d4d4dc;
          border-radius: 3px;
          background: #fff;
          display: inline-block;
          position: relative;
        }

        .feat-checkbox:checked + .custom-check-box {
          border-color: var(--accent-red);
          background: var(--accent-red);
        }

        .feat-checkbox:checked + .custom-check-box::after {
          content: '';
          position: absolute;
          left: 4px;
          top: 1px;
          width: 3px;
          height: 6px;
          border: solid #fff;
          border-width: 0 2px 2px 0;
          transform: rotate(45deg);
        }

        /* Products Grid */
        .products-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 32px;
        }

        .product-card-wrap {
          padding: 20px;
          display: flex;
          flex-direction: column;
          animation: fadeInUp 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        .product-badge-bar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 12px;
        }

        .product-badge {
          font-size: 9px;
        }

        .product-rating {
          font-size: 11px;
          color: var(--accent-red);
        }

        .product-image-container {
          position: relative;
          background: #fdfdfd;
          border: 1px solid var(--border-light);
          border-radius: 6px;
          padding: 16px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          margin-bottom: 20px;
          height: 240px;
          overflow: hidden;
        }

        .product-card-image {
          max-height: 100%;
          max-width: 100%;
          object-fit: cover;
          transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .product-card-wrap:hover .product-card-image {
          transform: scale(1.05);
        }

        .product-hover-overlay {
          position: absolute;
          inset: 0;
          background: rgba(255, 255, 255, 0.85);
          backdrop-filter: blur(4px);
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0;
          transition: all 0.3s;
        }

        .product-image-container:hover .product-hover-overlay {
          opacity: 1;
        }

        .product-category-hud {
          font-family: var(--font-title);
          font-size: 10px;
          letter-spacing: 0.08em;
          color: var(--text-dim);
          margin-bottom: 4px;
          text-align: left;
        }

        .product-name {
          font-size: 18px;
          margin-bottom: 8px;
          cursor: pointer;
          text-align: left;
          transition: color 0.3s;
        }

        .product-name:hover {
          color: var(--accent-red);
        }

        .product-brief {
          font-size: 13.5px;
          color: var(--text-muted);
          line-height: 1.5;
          margin-bottom: 20px;
          flex-grow: 1;
          text-align: left;
        }

        .product-footer-hud {
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-top: 1px solid var(--border-light);
          padding-top: 16px;
        }

        .product-price {
          font-family: var(--font-title);
          font-size: 20px;
          font-weight: 700;
          color: var(--text-dark);
        }

        .product-actions-group {
          display: flex;
          gap: 6px;
        }

        .btn-icon-fav {
          width: 38px;
          height: 38px;
          border-radius: 4px;
          background: rgba(0,0,0,0.02);
          border: 1px solid var(--border-light);
          color: var(--text-muted);
          font-size: 16px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.3s;
        }

        .btn-icon-fav:hover {
          color: var(--accent-red);
          border-color: rgba(255, 30, 57, 0.2);
          background: rgba(255, 30, 57, 0.04);
        }

        .btn-add-bag {
          padding: 8px 16px;
          font-size: 11px;
        }

        /* Spring-Animated Dialog Popups (Desktop centered, Mobile bottom slide) */
        .bottom-sheet-overlay {
          position: fixed;
          inset: 0;
          z-index: 200;
          display: flex;
          align-items: center; /* Desktop centered alignment */
          justify-content: center;
        }

        .sheet-backdrop {
          position: absolute;
          inset: 0;
          background: rgba(9, 9, 12, 0.45);
          cursor: pointer;
        }

        .animate-backdrop {
          animation: backdropFade 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        .bottom-sheet-drawer {
          position: relative;
          width: 900px;
          max-width: 90%;
          max-height: 88vh;
          border-radius: 16px;
          background: #ffffff;
          border: 1px solid var(--border-light);
          box-shadow: 0 24px 60px rgba(0, 0, 0, 0.15), 0 0 30px rgba(255, 30, 57, 0.03);
          z-index: 10;
          display: flex;
          flex-direction: column;
        }

        .animate-sheet {
          animation: popupScaleIn 0.45s cubic-bezier(0.34, 1.56, 0.64, 1) forwards; /* Spring active desktop popup */
        }

        .sheet-pull-handle {
          display: none; /* Hide drag bar on desktop overlay */
        }

        .sheet-close-x {
          position: absolute;
          right: 24px;
          top: 18px;
          font-size: 28px;
          background: transparent;
          border: none;
          color: var(--text-dim);
          cursor: pointer;
          transition: color 0.2s;
        }

        .sheet-close-x:hover {
          color: var(--accent-red);
        }

        .sheet-scrollable-content {
          overflow-y: auto;
          padding: 40px;
          flex-grow: 1;
        }

        .sheet-layout-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 40px;
          text-align: left;
        }

        .sheet-visual-col {
          display: flex;
          flex-direction: column;
        }

        .sheet-tech-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-family: var(--font-title);
          font-size: 11px;
          color: var(--accent-red);
          border-bottom: 1px solid var(--border-light);
          padding-bottom: 8px;
          margin-bottom: 16px;
          font-weight: 700;
        }

        .sheet-img-wrap {
          background: #fbfbfc;
          border: 1px solid var(--border-light);
          border-radius: 6px;
          padding: 24px;
          height: 280px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 20px;
        }

        .sheet-large-img {
          max-height: 100%;
          max-width: 100%;
          object-fit: contain;
        }

        .sheet-zones-flex {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-top: 8px;
        }

        .sheet-zone-tag {
          font-family: var(--font-title);
          font-size: 10px;
          font-weight: 700;
          color: var(--text-dark);
          background: rgba(0,0,0,0.03);
          border: 1px solid var(--border-light);
          padding: 4px 10px;
          border-radius: 4px;
        }

        /* Text Side specs */
        .sheet-specs-col {
          display: flex;
          flex-direction: column;
        }

        .sheet-title-area {
          border-bottom: 1px solid var(--border-light);
          padding-bottom: 14px;
          margin-bottom: 16px;
        }

        .sheet-product-title {
          font-size: 24px;
          margin: 4px 0 8px;
        }

        .sheet-price {
          font-family: var(--font-title);
          font-size: 22px;
          font-weight: 700;
          color: var(--accent-red);
        }

        .sheet-brief-p {
          font-size: 14px;
          color: var(--text-muted);
          line-height: 1.6;
          margin-bottom: 20px;
        }

        .specs-table-title {
          font-family: var(--font-title);
          font-size: 11px;
          color: var(--text-dark);
          border-bottom: 1.5px solid var(--text-dark);
          padding-bottom: 4px;
          margin-bottom: 10px;
          letter-spacing: 0.05em;
          text-transform: uppercase;
        }

        .sheet-spec-row {
          display: flex;
          justify-content: space-between;
          font-size: 12.5px;
          padding: 6px 0;
          border-bottom: 1px solid var(--border-light);
          gap: 12px;
          opacity: 0;
          animation: fadeInUp 0.4s ease forwards;
        }

        .sheet-spec-key {
          font-family: var(--font-title);
          font-weight: 700;
          color: var(--text-dark);
        }

        .sheet-spec-val {
          color: var(--text-muted);
          text-align: right;
        }

        .sheet-action-row {
          display: flex;
          gap: 10px;
          margin-top: 24px;
        }

        .w-full { width: 100%; }

        .blinking-dot {
          width: 7px;
          height: 7px;
          background-color: var(--accent-red);
          border-radius: 50%;
          animation: redPulse 1.5s infinite;
        }

        @keyframes redPulse {
          0% { transform: scale(0.95); opacity: 0.5; }
          50% { transform: scale(1.05); opacity: 1; }
          100% { transform: scale(0.95); opacity: 0.5; }
        }

        /* Mobile Viewport Slide Up Drawers */
        @media (max-width: 800px) {
          .products-grid {
            grid-template-columns: 1fr;
          }
          .filters-top {
            flex-direction: column;
            align-items: flex-start;
          }
          .category-tabs {
            width: 100%;
            overflow-x: auto;
            padding-bottom: 4px;
          }
          .bottom-sheet-overlay {
            align-items: flex-end; /* Align sheet to bottom on mobile viewports */
            justify-content: flex-end;
          }
          .bottom-sheet-drawer {
            width: 100%;
            max-width: 100%;
            max-height: 84vh;
            border-radius: 20px 20px 0 0;
            border-bottom: none;
          }
          .animate-sheet {
            animation: sheetSlideUp 0.42s cubic-bezier(0.16, 1, 0.3, 1) forwards; /* Spring mobile bottom sheet slide */
          }
          .sheet-pull-handle {
            display: block; /* Show pull bar indicator on mobile */
          }
          .sheet-layout-grid {
            grid-template-columns: 1fr;
            gap: 20px;
          }
          .sheet-scrollable-content {
            padding: 0 24px 32px;
          }
          .sheet-img-wrap {
            height: 200px;
          }
          .sheet-close-x {
            top: 10px;
          }
        }
      `}</style>
    </section>
  );
}
