import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Hero from './components/Hero';
import InteractiveExplorer from './components/InteractiveExplorer';
import GearCatalog from './components/GearCatalog';
import Story from './components/Story';
import FitCalculator from './components/FitCalculator';
import Contact from './components/Contact';
import Lenis from 'lenis';

function App() {
  const [currentHash, setCurrentHash] = useState(window.location.hash || '#/');
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [activeView, setActiveView] = useState(window.location.hash || '#/');
  const [cartCount, setCartCount] = useState(0);
  const [favCount, setFavCount] = useState(0);

  // 1. Initialize Lenis Smooth Scrolling
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // smooth springy easeOutExpo
      smoothWheel: true,
      wheelMultiplier: 1.1,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  // 2. High-Performance Intersection Observer for Scroll-Reveal animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
          }
        });
      },
      { threshold: 0.05, rootMargin: '0px 0px -40px 0px' } // reveal slightly before it fully rolls up
    );

    const observeItems = () => {
      const revealableItems = document.querySelectorAll('.reveal-item');
      revealableItems.forEach((item) => observer.observe(item));
    };

    // Observe immediately
    observeItems();

    // Staggered scan in case component renders asynchronously
    const timeoutId = setTimeout(observeItems, 200);
    const secondTimeoutId = setTimeout(observeItems, 600);

    return () => {
      observer.disconnect();
      clearTimeout(timeoutId);
      clearTimeout(secondTimeoutId);
    };
  }, [activeView]);

  // Deep linked Hash Router
  useEffect(() => {
    const handleHashChange = () => {
      const newHash = window.location.hash || '#/';
      setCurrentHash(newHash);

      setIsTransitioning(true);
      setTimeout(() => {
        setActiveView(newHash);
        setIsTransitioning(false);
        window.scrollTo({ top: 0, behavior: 'instant' });
      }, 200); // Fast snap view swap
    };

    window.addEventListener('hashchange', handleHashChange);
    handleHashChange();

    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleNavigate = (hash) => {
    window.location.hash = hash;
  };

  const handleAddToCart = () => {
    setCartCount(prev => prev + 1);
  };

  const handleAddToFavs = () => {
    setFavCount(prev => prev + 1);
  };

  const renderView = () => {
    switch (activeView) {
      case '#/':
      case '#':
      case '':
        return (
          <>
            <Hero onNavigate={handleNavigate} onAddToCart={handleAddToCart} onAddToFavs={handleAddToFavs} />
            <InteractiveExplorer />
          </>
        );
      case '#/gear':
        return <GearCatalog onAddToCart={handleAddToCart} onAddToFavs={handleAddToFavs} />;
      case '#/technology':
        return (
          <>
            <FitCalculator />
            <InteractiveExplorer />
          </>
        );
      case '#/story':
        return <Story onNavigate={handleNavigate} />;
      case '#/contact':
        return <Contact />;
      default:
        return (
          <>
            <Hero onNavigate={handleNavigate} onAddToCart={handleAddToCart} onAddToFavs={handleAddToFavs} />
            <InteractiveExplorer />
          </>
        );
    }
  };

  const navTabs = [
    {
      name: 'Home',
      hash: '#/',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="tab-icon">
          <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
          <polyline points="9 22 9 12 15 12 15 22" />
        </svg>
      )
    },
    {
      name: 'Gear',
      hash: '#/gear',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="tab-icon">
          <rect x="3" y="3" width="7" height="9" />
          <rect x="14" y="3" width="7" height="5" />
          <rect x="14" y="12" width="7" height="9" />
          <rect x="3" y="16" width="7" height="5" />
        </svg>
      )
    },
    {
      name: 'Fit',
      hash: '#/technology',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="tab-icon">
          <line x1="8" y1="6" x2="21" y2="6" />
          <line x1="8" y1="12" x2="21" y2="12" />
          <line x1="8" y1="18" x2="21" y2="18" />
          <line x1="3" y1="6" x2="3.01" y2="6" />
          <line x1="3" y1="12" x2="3.01" y2="12" />
          <line x1="3" y1="18" x2="3.01" y2="18" />
        </svg>
      )
    },
    {
      name: 'Story',
      hash: '#/story',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="tab-icon">
          <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
          <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
        </svg>
      )
    },
    {
      name: 'Comms',
      hash: '#/contact',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="tab-icon">
          <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
          <polyline points="22,6 12,13 2,6" />
        </svg>
      )
    }
  ];

  return (
    <div className="app-wrapper">
      {/* Top micro racing stripe */}
      <div className="cyber-glow-line top-line"></div>

      <Header 
        currentHash={currentHash} 
        onNavigate={handleNavigate} 
        cartCount={cartCount} 
        favCount={favCount} 
      />

      <main className={`main-content-flow ${isTransitioning ? 'fade-out' : 'fade-in'}`}>
        {renderView()}
      </main>

      <Footer onNavigate={handleNavigate} />

      {/* Mobile-Native Floating Pill Bottom Dock */}
      <nav className="mobile-bottom-nav glass">
        <div className="bottom-nav-flex">
          {navTabs.map((tab) => {
            const isActive = currentHash === tab.hash || 
                             (tab.hash === '#/' && (currentHash === '' || currentHash === '#'));
            return (
              <a
                key={tab.hash}
                href={tab.hash}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavigate(tab.hash);
                }}
                className={`bottom-tab-item ${isActive ? 'active' : ''}`}
              >
                <div className="tab-icon-wrapper">
                  {tab.icon}
                  {tab.name === 'Gear' && cartCount > 0 && (
                    <span className="tab-badge">{cartCount}</span>
                  )}
                </div>
                <span className="tab-label">{tab.name}</span>
              </a>
            );
          })}
        </div>
      </nav>

      <style>{`
        .app-wrapper {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          position: relative;
          background-color: var(--bg-body);
        }

        .cyber-glow-line {
          position: fixed;
          left: 0;
          right: 0;
          height: 3px;
          background: linear-gradient(90deg, transparent, var(--accent-red), var(--accent-cyan), transparent);
          z-index: 1000;
        }

        .cyber-glow-line.top-line {
          top: 0;
        }

        /* Shift content down to prevent floating pill header blockages */
        .main-content-flow {
          flex-grow: 1;
          padding-top: 104px;
          transition: opacity 0.2s ease, transform 0.2s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .main-content-flow.fade-out {
          opacity: 0;
          transform: translateY(6px);
        }

        .main-content-flow.fade-in {
          opacity: 1;
          transform: translateY(0);
        }

        /* Mobile-Native Floating Dock bottom pill */
        .mobile-bottom-nav {
          display: none;
          position: fixed;
          bottom: 16px;
          left: 16px;
          right: 16px;
          height: 64px;
          border-radius: 32px;
          z-index: 99;
          border: 1px solid var(--border-light);
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.08), 0 0 10px rgba(255, 30, 57, 0.02);
        }

        .bottom-nav-flex {
          display: flex;
          justify-content: space-around;
          align-items: center;
          height: 100%;
          padding: 0 8px;
        }

        .bottom-tab-item {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          color: var(--text-dim);
          text-decoration: none;
          flex: 1;
          height: 100%;
          transition: all 0.2s;
          position: relative;
        }

        .tab-icon-wrapper {
          position: relative;
          height: 20px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .tab-icon {
          width: 20px;
          height: 20px;
          transition: transform 0.25s cubic-bezier(0.175, 0.885, 0.32, 1.275), color 0.2s;
        }

        .tab-label {
          font-family: var(--font-title);
          font-size: 9px;
          font-weight: 800;
          margin-top: 3px;
          text-transform: uppercase;
          letter-spacing: 0.04em;
          transition: color 0.2s;
        }

        .bottom-tab-item.active {
          color: var(--accent-red);
        }

        .bottom-tab-item.active .tab-icon {
          transform: translateY(-2px) scale(1.12);
        }

        .tab-badge {
          position: absolute;
          top: -4px;
          right: -8px;
          background: var(--accent-red);
          color: #fff;
          font-size: 8px;
          font-family: var(--font-title);
          font-weight: 700;
          width: 13px;
          height: 13px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 1px solid #fff;
        }

        @media (max-width: 768px) {
          .mobile-bottom-nav {
            display: block; /* Show bottom nav pill bar on mobile viewports */
          }
          .main-content-flow {
            padding-top: 80px; /* Reduced header padding on smaller screen frames */
          }
          .app-wrapper {
            padding-bottom: 96px; /* Padding safety buffer at the bottom */
          }
        }
      `}</style>
    </div>
  );
}

export default App;
