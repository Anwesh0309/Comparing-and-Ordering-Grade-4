import React from 'react';

export default function IntroScreen({ onBegin }) {
  return (
    <div className="intro-container">
      <div className="intro-card animate-slideInUp">
        {/* Top Curriculum Pill */}
        <div className="curriculum-pill">
          ✨ Intellia SG · Grade 4 Math
        </div>

        {/* Title */}
        <h1 className="intro-title">
          <span className="coral-text">Comparing</span> <span className="white-text">as</span> <span className="yellow-text">Ordering</span>
          <br />
          <span className="yellow-text sub">Whole Numbers</span>
        </h1>

        {/* Subtitle / Quest */}
        <div className="intro-subtitle">
          CompareQuest · Place Value Adventure
        </div>

        {/* Mascot section */}
        <div className="intro-mascot-section">
          <div className="mascot-circle-lion">
            🦁
          </div>
          <div className="mascot-speech-bubble">
            Hi! I'm Leo. Ready to compare? ⚡
          </div>
        </div>

        <p className="intro-description">
          Join Alex on a journey to compare and order numbers up to 100,000
          through stories, simulations, and exciting games!
        </p>

        {/* Journey Map */}
        <div className="journey-map-container">
          <div className="journey-map-title">
            YOUR LEARNING JOURNEY
          </div>
          <div className="journey-map-flow">
            {[
              { icon:'🔮', label:'Wonder', sub:'A number mystery!' },
              { icon:'📖', label:'Story',  sub:'See place value in action' },
              { icon:'✏️', label:'Simulate',sub:'4 Interactive labs' },
              { icon:'🎮', label:'Play',   sub:'100 challenges' },
              { icon:'📝', label:'Reflect',sub:'What did you learn?' },
            ].map((item, i) => (
              <React.Fragment key={item.label}>
                {i > 0 && <span className="journey-arrow">→</span>}
                <div className="journey-step-node">
                  <div className="journey-step-icon-wrap">
                    <span style={{ fontSize: 18 }}>{item.icon}</span>
                  </div>
                  <div className="journey-step-label">{item.label}</div>
                  <div className="journey-step-sub">{item.sub}</div>
                </div>
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Begin Journey Button */}
        <button className="btn-gold-journey" onClick={onBegin}>
          🚀 Begin Your Journey!
        </button>

        {/* Bottom Feature Cards */}
        <div className="intro-feature-row">
          {[
            { icon:'🎯', label:'100 Questions' },
            { icon:'🧺', label:'Place Value' },
            { icon:'✨', label:'Badges & XP' },
          ].map(f => (
            <div key={f.label} className="intro-feature-card">
              <div className="feature-card-icon">{f.icon}</div>
              <div className="feature-card-label">{f.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
