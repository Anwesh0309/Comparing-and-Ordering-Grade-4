import React from 'react';

const PHASE_ICONS = { wonder:'🔮', story:'📖', simulate:'✏️', play:'🎮', reflect:'📝' };
const PHASE_NUMS  = { wonder:'01', story:'02', simulate:'03', play:'04', reflect:'05' };
const PHASE_LABELS = { wonder:'Wonder', story:'Story', simulate:'Simulate', play:'Practice', reflect:'Reflect' };

export default function ProgressMap({ phases, currentPhase, phaseComplete, audioEnabled, onToggleAudio, onHome, onPhaseClick }) {
  const isIntro = currentPhase === 'intro';

  return (
    <div className="top-bar">
      <button
        className="home-btn"
        onClick={onHome}
        aria-label="Home"
        style={{ visibility: isIntro ? 'hidden' : 'visible', pointerEvents: isIntro ? 'none' : 'auto' }}
      >
        <span style={{ marginRight: 6 }}>🏠</span>Home
      </button>

      <div className="nav-center-group">
        <div
          className="phase-tracker-capsule"
          role="navigation"
          aria-label="Learning phases"
          style={{ visibility: isIntro ? 'hidden' : 'visible', pointerEvents: isIntro ? 'none' : 'auto' }}
        >
          {phases.map((p, i) => {
            const done   = phaseComplete[p];
            const active = currentPhase === p;
            const currentIdx = phases.indexOf(currentPhase);
            const isConnectorDone = done && (currentIdx > i || phaseComplete[phases[i + 1]]);

            return (
              <React.Fragment key={p}>
                {i > 0 && (
                  <div className={`phase-connector-line${isConnectorDone ? ' done' : ''}`} />
                )}
                <button
                  className={`phase-track-item${active ? ' active' : done ? ' done' : ' locked'}`}
                  onClick={() => onPhaseClick(p)}
                  aria-current={active ? 'step' : undefined}
                >
                  <div className="phase-badge-circle">
                    {done ? '✓' : PHASE_NUMS[p]}
                  </div>
                  <span className="phase-item-label">
                    {PHASE_ICONS[p]} {PHASE_LABELS[p]}
                  </span>
                </button>
              </React.Fragment>
            );
          })}
        </div>

        <button
          className="audio-btn"
          onClick={onToggleAudio}
          aria-label={audioEnabled ? 'Mute audio' : 'Unmute audio'}
          title={audioEnabled ? 'Mute audio' : 'Unmute audio'}
        >
          {audioEnabled ? '🔊' : '🔇'}
        </button>
      </div>

      {/* Balancing spacer to keep nav-center-group perfectly centered in top bar */}
      <div className="top-bar-spacer" aria-hidden="true" />
    </div>
  );
}

