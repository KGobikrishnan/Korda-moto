import React, { useState, useEffect } from 'react';

export default function Header({ currentHash, onNavigate, cartCount, favCount }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', hash: '#/' },
    { name: 'Apparel & Gear', hash: '#/gear' },
    { name: 'Fit Matrix', hash: '#/technology' },
    { name: 'Our Story', hash: '#/story' },
    { name: 'Contact Us', hash: '#/contact' }
  ];

  const handleNavClick = (hash) => {
    onNavigate(hash);
  };

  return (
    <div className={`header-wrapper ${scrolled ? 'wrapper-scrolled' : ''}`}>
      <header className={`header-pill glass ${scrolled ? 'scrolled' : ''}`}>
        <div className="header-container">
          
          {/* Creative Logo Area */}
          <a href="#/" onClick={() => handleNavClick('#/')} className="logo-area">
            <img 
              src="https://www.kordamoto.com/wp-content/uploads/2020/06/korda-White-03-1536x418.png" 
              alt="KORDA® Moto" 
              className="korda-logo-img" 
            />
            <span className="logo-tech-tag">[v8.0]</span>
          </a>

          {/* Desktop Nav Items */}
          <nav className="desktop-nav">
            {navLinks.map((link) => {
              const isActive = currentHash === link.hash || 
                               (link.hash === '#/' && (currentHash === '' || currentHash === '#'));
              return (
                <a
                  key={link.hash}
                  href={link.hash}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.hash);
                  }}
                  className={`nav-link ${isActive ? 'active' : ''}`}
                >
                  {link.name}
                  <span className="dot-active"></span>
                </a>
              );
            })}
          </nav>

          {/* HUD Counters */}
          <div className="hud-actions">
            <button 
              className="hud-btn" 
              onClick={() => handleNavClick('#/gear')}
              aria-label="Wishlist"
              title="Tactical Registry wishlist"
            >
              <svg className="hud-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
              </svg>
              {favCount > 0 && <span className="hud-badge cyan-badge">{favCount}</span>}
            </button>

            <button 
              className="hud-btn" 
              onClick={() => handleNavClick('#/gear')}
              aria-label="Cart"
              title="Acquired products cart"
            >
              <svg className="hud-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <circle cx="9" cy="21" r="1" />
                <circle cx="20" cy="21" r="1" />
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
              </svg>
              {cartCount > 0 && <span className="hud-badge red-badge">{cartCount}</span>}
            </button>
          </div>

        </div>
      </header>

      <style>{`
        .header-wrapper {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 100;
          padding: 20px 24px;
          pointer-events: none; /* Let clicks pass to background elements outside the pill */
          transition: padding 0.3s ease;
        }

        .header-wrapper.wrapper-scrolled {
          padding: 10px 24px;
        }

        .header-pill {
          max-width: 1200px;
          margin: 0 auto;
          border-radius: 40px;
          pointer-events: auto; /* Re-enable clicks inside the header itself */
          border: 1px solid var(--border-light);
          box-shadow: 0 4px 30px rgba(0, 0, 0, 0.03), 0 1px 3px rgba(0,0,0,0.01);
          transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .header-pill.scrolled {
          background: rgba(255, 255, 255, 0.94);
          box-shadow: 0 10px 40px rgba(0, 0, 0, 0.05), 0 0 12px rgba(255, 30, 57, 0.02);
          border-color: rgba(255, 30, 57, 0.1);
        }

        .header-container {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 32px;
          height: 64px;
        }

        /* Unique Logo Layout */
        .logo-area {
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .korda-logo-img {
          height: 20px;
          width: auto;
          filter: invert(1);
          transition: transform 0.3s;
        }

        .logo-tech-tag {
          font-family: var(--font-title);
          font-size: 8px;
          font-weight: 700;
          color: var(--text-dim);
          letter-spacing: 0.05em;
          border: 1px solid var(--border-light);
          padding: 2px 6px;
          border-radius: 10px;
        }

        .logo-area:hover .korda-logo-img {
          transform: scale(1.03);
        }

        /* Desktop Navigation Links */
        .desktop-nav {
          display: flex;
          gap: 28px;
          background: rgba(0,0,0,0.02);
          padding: 6px 20px;
          border-radius: 30px;
          border: 1px solid var(--border-light);
        }

        .nav-link {
          font-family: var(--font-title);
          font-weight: 700;
          font-size: 12px;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: var(--text-muted);
          padding: 4px 0;
          position: relative;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .nav-link:hover {
          color: var(--text-dark);
        }

        .dot-active {
          width: 4px;
          height: 4px;
          background-color: var(--accent-red);
          border-radius: 50%;
          margin-top: 2px;
          opacity: 0;
          transform: scale(0.5);
          transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        }

        .nav-link.active {
          color: var(--text-dark);
        }

        .nav-link.active .dot-active {
          opacity: 1;
          transform: scale(1);
          box-shadow: 0 0 6px var(--accent-red);
        }

        /* HUD Counters buttons */
        .hud-actions {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .hud-btn {
          background: rgba(0, 0, 0, 0.015);
          border: 1px solid var(--border-light);
          width: 36px;
          height: 36px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--text-muted);
          cursor: pointer;
          position: relative;
          transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .hud-btn:hover {
          border-color: rgba(0, 0, 0, 0.12);
          color: var(--text-dark);
          background: rgba(0, 0, 0, 0.04);
          transform: translateY(-1px);
        }

        .hud-icon {
          width: 15px;
          height: 15px;
        }

        .hud-badge {
          position: absolute;
          top: -2px;
          right: -2px;
          font-family: var(--font-title);
          font-weight: 700;
          font-size: 8px;
          width: 15px;
          height: 15px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #fff;
        }

        .red-badge {
          background: var(--accent-red);
          box-shadow: 0 0 6px var(--accent-red-glow);
        }

        .cyan-badge {
          background: var(--accent-cyan);
          box-shadow: 0 0 6px rgba(0, 180, 216, 0.3);
        }

        @media (max-width: 768px) {
          .desktop-nav {
            display: none; /* Nav links handled inside mobile bottom bar nav */
          }
          .header-wrapper {
            padding: 12px 16px;
          }
          .header-container {
            padding: 0 16px;
            height: 52px;
          }
          .korda-logo-img {
            height: 16px;
          }
          .logo-tech-tag {
            font-size: 7px;
            padding: 1px 4px;
          }
        }
      `}</style>
    </div>
  );
}
