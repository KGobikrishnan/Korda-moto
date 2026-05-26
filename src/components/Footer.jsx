import React, { useState } from 'react';

export default function Footer({ onNavigate }) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [shake, setShake] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      setShake(true);
      setTimeout(() => setShake(false), 500);
      return;
    }
    setSubscribed(true);
    setEmail('');
  };

  const navLinks = [
    { name: 'Home', hash: '#/' },
    { name: 'Apparel & Gear', hash: '#/gear' },
    { name: 'Fit Matrix', hash: '#/technology' },
    { name: 'Our Story', hash: '#/story' },
    { name: 'Contact Us', hash: '#/contact' }
  ];

  return (
    <footer className="footer dark-panel">
      <div className="container footer-grid">
        
        {/* Brand Area with high-res brand logo */}
        <div className="footer-brand">
          <a href="#/" onClick={() => onNavigate('#/')} className="footer-logo-link">
            <img 
              src="https://www.kordamoto.com/wp-content/uploads/2020/06/korda-White-03-1536x418.png" 
              alt="KORDA® Moto" 
              className="footer-logo-img" 
            />
          </a>
          <p className="brand-pitch">
            High-performance protective motorcycle gear engineered to be easy to use and yet offer the highest levels of safety choice possible.
          </p>
          <div className="hq-detail-block">
            <span className="hq-tag">CHENNAI FLAGSHIP LAB</span>
            <p className="hq-addr">
              3/386, Gangai amman kovil street,<br />
              East coast road, Uthandi,<br />
              Chennai - 600119.
            </p>
            <p className="hq-phone">📞 76699 66611</p>
          </div>
        </div>

        {/* Quick Links */}
        <div className="footer-links">
          <h4 className="footer-title">EXPLORE CODES</h4>
          <ul className="footer-links-list">
            {navLinks.map((link) => (
              <li key={link.hash}>
                <a
                  href={link.hash}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(link.hash);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="footer-nav-link"
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Newsletter */}
        <div className="footer-newsletter">
          <h4 className="footer-title">TELEMETRY BRIEF</h4>
          <p className="newsletter-desc">Subscribe to secure regular updates on new gear releases, safety tests, and crash warranty logs.</p>
          
          {subscribed ? (
            <div className="subscribe-success">
              <div className="hud-text hud-text-red">TRANSMISSION RECEIVED</div>
              <p>Your response vector has been registered. Stand by for briefs.</p>
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className={`newsletter-form ${shake ? 'shake' : ''}`}>
              <input
                type="email"
                placeholder="ENTER EMAIL ADDRESS"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="newsletter-input"
              />
              <button type="submit" className="btn-primary newsletter-btn" aria-label="Subscribe to newsletter">
                JOIN
              </button>
            </form>
          )}
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-flex">
          <p className="copyright">&copy; {new Date().getFullYear()} KORDA® Moto. All Rights Reserved. Tailored for absolute protection.</p>
          <div className="tech-disclaimer">
            <span className="hud-text hud-text-cyan">SECURE LINK // PHALANX™ LEVEL 2 PROTECT</span>
          </div>
        </div>
      </div>

      <style>{`
        .footer {
          border-top: 1px solid var(--border-dark);
          padding-top: 60px;
          margin-top: auto;
          background: #09090c;
          border-radius: 0;
        }

        .footer-grid {
          display: grid;
          grid-template-columns: 1.4fr 0.8fr 1.4fr;
          gap: 50px;
          padding-bottom: 50px;
          text-align: left;
        }

        .footer-logo-link {
          display: inline-block;
          margin-bottom: 20px;
        }

        .footer-logo-img {
          height: 24px;
          width: auto;
          transition: opacity 0.3s;
        }

        .footer-logo-img:hover {
          opacity: 0.9;
        }

        .brand-pitch {
          font-size: 13.5px;
          color: var(--text-light-muted);
          margin-bottom: 18px;
          max-width: 320px;
          line-height: 1.5;
        }

        .hq-detail-block {
          border-left: 2px solid var(--accent-red);
          padding-left: 14px;
        }

        .hq-tag {
          font-family: var(--font-title);
          font-size: 9px;
          font-weight: 700;
          color: #fff;
          letter-spacing: 0.1em;
          display: block;
          margin-bottom: 4px;
        }

        .hq-addr {
          font-size: 12.5px;
          color: var(--text-light-muted);
          line-height: 1.4;
        }

        .hq-phone {
          font-family: var(--font-title);
          font-size: 12px;
          font-weight: 700;
          color: var(--accent-cyan);
          margin-top: 6px;
        }

        /* Columns */
        .footer-title {
          font-size: 12px;
          letter-spacing: 0.12em;
          color: #fff;
          margin-bottom: 20px;
          position: relative;
          display: inline-block;
        }

        .footer-title::after {
          content: '';
          position: absolute;
          left: 0;
          bottom: -4px;
          width: 18px;
          height: 1.5px;
          background-color: var(--accent-red);
        }

        .footer-links-list {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .footer-nav-link {
          font-size: 13.5px;
          color: var(--text-light-muted);
        }

        .footer-nav-link:hover {
          color: #fff;
          padding-left: 4px;
        }

        /* Newsletter */
        .newsletter-desc {
          font-size: 13.5px;
          color: var(--text-light-muted);
          margin-bottom: 16px;
          line-height: 1.5;
        }

        .newsletter-form {
          display: flex;
          gap: 6px;
        }

        .newsletter-input {
          background: var(--bg-input-dark);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 4px;
          padding: 10px 14px;
          color: #fff;
          font-family: var(--font-title);
          font-size: 12px;
          letter-spacing: 0.05em;
          flex-grow: 1;
          transition: all 0.3s;
        }

        .newsletter-input:focus {
          border-color: var(--accent-red);
          outline: none;
        }

        .newsletter-btn {
          padding-inline: 18px;
        }

        /* Shake animation on invalid form input */
        .newsletter-form.shake {
          animation: formShake 0.4s ease;
        }

        .subscribe-success {
          background: rgba(255, 30, 57, 0.04);
          border: 1px solid rgba(255, 30, 57, 0.15);
          border-radius: 4px;
          padding: 16px;
        }

        .subscribe-success p {
          font-size: 13px;
          color: #fff;
          margin-top: 6px;
        }

        /* Bottom segment */
        .footer-bottom {
          border-top: 1px solid rgba(255, 255, 255, 0.03);
          padding: 24px 0;
          margin-top: 40px;
        }

        .footer-bottom-flex {
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 12px;
          color: var(--text-light-muted);
        }

        /* Responsive Mobile 1*2 proper layout grid aligning */
        @media (max-width: 768px) {
          .footer-grid {
            grid-template-columns: repeat(2, 1fr) !important; /* Forces a neat 1x2 or 2-column layout rather than single stacking! */
            gap: 32px;
            padding-bottom: 32px;
          }
          .footer-newsletter {
            grid-column: span 2; /* Let newsletter stretch fully across the grid base */
          }
          .footer-bottom-flex {
            flex-direction: column;
            gap: 12px;
            text-align: center;
          }
        }
      `}</style>
    </footer>
  );
}
