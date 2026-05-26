import React, { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: 'DIAGNOSTICS', message: '' });
  const [loading, setLoading] = useState(false);
  const [terminalLogs, setTerminalLogs] = useState([]);
  const [submitted, setSubmitted] = useState(false);
  const [shakeForm, setShakeForm] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.message) {
      setShakeForm(true);
      setTimeout(() => setShakeForm(false), 500);
      return;
    }

    setLoading(true);
    setTerminalLogs([
      'ESTABLISHING ENCRYPTED SATLINK FREQUENCY...',
      'LOCATING COORD: 12.934° N, 80.245° E (UTHANDI, CHENNAI)...'
    ]);

    setTimeout(() => {
      setTerminalLogs(prev => [...prev, 'SERVER: HANDSHAKE SECURED [KORDA_TACTICAL_GATEWAY]']);
    }, 600);

    setTimeout(() => {
      setTerminalLogs(prev => [...prev, 'PACKAGING TELEMETRY COMPOSITES...']);
    }, 1200);

    setTimeout(() => {
      setTerminalLogs(prev => [...prev, 'DISPATCH INITIATED -> ENCRYPTED VECTOR SENT']);
    }, 1800);

    setTimeout(() => {
      setTerminalLogs(prev => [...prev, 'DISPATCH SUCCESS // SECURE BAND DISENGAGED']);
      setLoading(false);
      setSubmitted(true);
    }, 2400);
  };

  return (
    <section className="contact-section section-padding">
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header-center">
          <div className="hud-text">TACTICAL TELEMETRY</div>
          <h2 className="section-title">CONNECT WITH THE LAB</h2>
          <p className="section-subtitle">Reach out directly to our Chennai headquarters for warranty processing, fitment custom orders, or dealer frequencies.</p>
        </div>

        <div className="contact-grid">
          {/* Telemetry Contact Form */}
          <div className="form-panel glass reveal-item">
            <div className="hud-title-bar">
              <span>ENCRYPTED_PILOT_TRANSMISSION.EXE</span>
              <span className="blinking-dot"></span>
            </div>

            {submitted ? (
              <div className="form-submitted-success">
                <div className="success-icon-badge">✓</div>
                <h3 className="success-h3">TRANSMISSION RECEIVED</h3>
                <p className="success-p">
                  Handshake verified. Your secure dispatch has been logged at our Chennai HQ. Expect response metrics shortly.
                </p>
                <div className="terminal-log-box">
                  {terminalLogs.map((log, index) => (
                    <div key={index} className="log-line">
                      <span className="cyan-prompt">&gt;</span> {log}
                    </div>
                  ))}
                </div>
                <button 
                  onClick={() => { setSubmitted(false); setFormData({ name: '', email: '', subject: 'DIAGNOSTICS', message: '' }); setTerminalLogs([]); }} 
                  className="btn-secondary mt-20 w-full"
                >
                  DISPATCH NEW LOG
                </button>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className={`comms-form ${shakeForm ? 'shake' : ''}`}>
                <div className="form-field-group">
                  <label htmlFor="form-name" className="field-hud-label">PILOT SIGNATURE / NAME:</label>
                  <input
                    type="text"
                    id="form-name"
                    name="name"
                    placeholder="ENTER SENDER ID"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="comms-input"
                  />
                </div>

                <div className="form-field-group">
                  <label htmlFor="form-email" className="field-hud-label">RESPONSE FREQUENCY (EMAIL):</label>
                  <input
                    type="email"
                    id="form-email"
                    name="email"
                    placeholder="ENTER RESPONSE VECTOR"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="comms-input"
                  />
                </div>

                <div className="form-field-group">
                  <label htmlFor="form-subject" className="field-hud-label">BANDWIDTH REGISTRY (SUBJECT):</label>
                  <select
                    id="form-subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    className="comms-select"
                  >
                    <option value="DIAGNOSTICS">WARRANTY & DIAGNOSTICS</option>
                    <option value="FITMENT">CUSTOM SIZING CORES</option>
                    <option value="DEALER">PHYSICAL DEALER NETWORKS</option>
                  </select>
                </div>

                <div className="form-field-group">
                  <label htmlFor="form-message" className="field-hud-label">TRANSMISSION CONTENT:</label>
                  <textarea
                    id="form-message"
                    name="message"
                    rows="4"
                    placeholder="ENTER RAW MESSAGE LOG DATA..."
                    value={formData.message}
                    onChange={handleInputChange}
                    className="comms-textarea"
                  ></textarea>
                </div>

                <button 
                  type="submit" 
                  disabled={loading} 
                  className="btn-primary w-full mt-10"
                >
                  {loading ? 'DISPATCHING PACKET...' : 'DISPATCH SECURE TRANSMISSION'}
                </button>

                {loading && (
                  <div className="terminal-log-box mt-20">
                    {terminalLogs.map((log, index) => (
                      <div key={index} className="log-line">
                        <span className="cyan-prompt">&gt;</span> {log}
                      </div>
                    ))}
                  </div>
                )}
              </form>
            )}
          </div>

          {/* Dealership & HQ Coordinates */}
          <div className="dealers-panel glass reveal-item delay-2">
            <div className="hud-title-bar">
              <span>ACTIVE_DEALERS_REGISTRY.TXT</span>
            </div>

            <div className="hq-coordinates-card glass-card">
              <div className="dealer-header-hud">
                <span className="dealer-lat">GPS: 12.934° N // 80.245° E</span>
                <h4 className="dealer-city">CHENNAI HQ</h4>
              </div>
              <h5 className="dealer-center">KORDA® MOTORCYCLE LIFESTYLE</h5>
              <p className="dealer-address">
                3/386, Gangai amman kovil street,<br />
                East coast road, Uthandi,<br />
                Chennai - 600119.
              </p>
              <div className="dealer-footer-hud">
                <span className="dealer-phone">HOTLINE: 76699 66611</span>
              </div>
            </div>

            <div className="hq-coordinates-card glass-card mt-20">
              <div className="dealer-header-hud">
                <span className="dealer-lat">SERVICE ASSURANCE ACTIVE</span>
                <h4 className="dealer-city">WARRANTY LOG</h4>
              </div>
              <h5 className="dealer-center">THE TACTICAL OATH</h5>
              <p className="dealer-address">
                Enjoy 2-Years Warranty across all helmets and armor apparel jackets paired with lifetime free labor service on seam stitches or zippers.
              </p>
            </div>
          </div>
        </div>

      </div>

      <style>{`
        .contact-section {
          background-color: var(--bg-body);
        }

        .contact-grid {
          display: grid;
          grid-template-columns: 1.1fr 1fr;
          gap: 40px;
        }

        .form-panel {
          border-radius: 8px;
          padding: 24px;
          text-align: left;
        }

        .comms-form {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .form-field-group {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .field-hud-label {
          font-family: var(--font-title);
          font-size: 11px;
          font-weight: 700;
          color: var(--text-dim);
          letter-spacing: 0.05em;
        }

        .comms-input,
        .comms-select,
        .comms-textarea {
          background: var(--bg-input-light);
          border: 1px solid var(--border-light);
          border-radius: 4px;
          padding: 12px;
          color: var(--text-dark);
          font-family: var(--font-title);
          font-size: 13px;
          letter-spacing: 0.05em;
          transition: all 0.3s;
        }

        .comms-input:focus,
        .comms-select:focus,
        .comms-textarea:focus {
          border-color: var(--accent-red);
          background: #fff;
          outline: none;
        }

        .comms-select option {
          background-color: var(--bg-body);
          color: var(--text-dark);
        }

        /* Success screen submitted */
        .form-submitted-success {
          text-align: center;
          padding: 30px 10px;
        }

        .success-icon-badge {
          width: 50px;
          height: 50px;
          background: rgba(255, 30, 57, 0.05);
          border: 2.5px solid var(--accent-red);
          color: var(--accent-red);
          border-radius: 50%;
          font-size: 24px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 20px;
          box-shadow: 0 0 15px var(--accent-red-glow);
        }

        .success-h3 {
          font-size: 18px;
          color: var(--text-dark);
          margin-bottom: 8px;
        }

        .success-p {
          font-size: 14px;
          color: var(--text-muted);
          line-height: 1.5;
          margin-bottom: 24px;
        }

        .mt-20 { margin-top: 20px; }
        .mt-10 { margin-top: 10px; }

        /* Terminal box logs */
        .terminal-log-box {
          background: var(--bg-dark);
          border: 1px solid var(--border-dark);
          border-radius: 4px;
          padding: 16px;
          font-family: var(--mono);
          font-size: 11px;
          text-align: left;
          height: 130px;
          overflow-y: auto;
          box-shadow: inset 0 0 15px rgba(0,0,0,0.6);
        }

        .log-line {
          color: var(--text-light-muted);
          margin-bottom: 6px;
          line-height: 1.4;
        }

        .cyan-prompt {
          color: var(--accent-cyan);
          margin-right: 4px;
        }

        .comms-form.shake {
          animation: formShake 0.4s ease;
        }

        /* Dealership Directory side */
        .dealers-panel {
          border-radius: 8px;
          padding: 24px;
          display: flex;
          flex-direction: column;
        }

        .hq-coordinates-card {
          padding: 20px;
          text-align: left;
        }

        .dealer-header-hud {
          display: flex;
          justify-content: space-between;
          border-bottom: 1px solid var(--border-light);
          padding-bottom: 8px;
          margin-bottom: 12px;
        }

        .dealer-lat {
          font-family: var(--font-title);
          font-size: 10px;
          color: var(--accent-red);
          letter-spacing: 0.05em;
          font-weight: 700;
        }

        .dealer-city {
          font-size: 13px;
          color: var(--text-dark);
          letter-spacing: 0.05em;
        }

        .dealer-center {
          font-size: 14px;
          color: var(--text-dark);
          margin-bottom: 6px;
        }

        .dealer-address {
          font-size: 13.5px;
          color: var(--text-muted);
          line-height: 1.5;
          margin-bottom: 14px;
        }

        .dealer-footer-hud {
          font-family: var(--font-title);
          font-size: 11px;
          color: var(--accent-cyan);
          letter-spacing: 0.05em;
          font-weight: 700;
        }

        @keyframes formShake {
          0%, 100% { transform: translateX(0); }
          20%, 60% { transform: translateX(-6px); }
          40%, 80% { transform: translateX(6px); }
        }

        @media (max-width: 900px) {
          .contact-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
}
