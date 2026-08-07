import React, { useState, useEffect } from 'react';
import Mascot from '../shared/Mascot.jsx';
import { useAudio } from '../../hooks/useAudio.js';
import { storyNarrations } from '../../utils/narration.js';
import { storyPanels } from '../../data/storyContent.js';

export default function StoryPhase({ state, onComplete }) {
  const [current, setCurrent] = useState(0);
  const { play, stop } = useAudio(state.audioEnabled);

  useEffect(() => {
    stop();
    play(storyNarrations[current]);
    return () => stop();
  }, [current, state.audioEnabled]);

  const panel = storyPanels[current];

  const goNext = () => {
    if (current < storyPanels.length - 1) setCurrent(c => c + 1);
    else onComplete();
  };
  const goPrev = () => { if (current > 0) setCurrent(c => c - 1); };

  // Helper to format story text with extra-bold numbers and keywords
  const formatStoryParagraph = (text) => {
    // Regex matches 5-digit numbers, numbers with commas, or uppercase keywords
    const parts = text.split(/(\b\d{1,3}(?:,\d{3})+\b|\b[A-Z]{3,}\b|>|<|=)/g);
    return parts.map((part, idx) => {
      if (/^\d{1,3}(?:,\d{3})+$/.test(part)) {
        return <strong key={idx} style={{ color: '#ffd000', fontWeight: 900, fontSize: '1.08em' }}>{part}</strong>;
      }
      if (/^(MORE|LESS|GREATER|SMALLEST|GREATEST|TENS|HUNDREDS|THOUSANDS|DIFFERENCE|WINNER)$/.test(part)) {
        return <strong key={idx} style={{ color: '#ff7b47', fontWeight: 900, textTransform: 'uppercase' }}>{part}</strong>;
      }
      if (part === '>' || part === '<' || part === '=') {
        return <strong key={idx} style={{ color: '#22c55e', fontWeight: 900, fontSize: '1.2em' }}> {part} </strong>;
      }
      return part;
    });
  };

  return (
    <div className="animate-slideInUp" style={{ maxWidth: 840, width: '100%', display: 'flex', flexDirection: 'column', gap: 10 }}>
      {/* Progress bar */}
      <div style={{ display: 'flex', gap: 8, alignItems: 'center', justifyContent: 'center' }}>
        {storyPanels.map((_, i) => (
          <div key={i} style={{
            height: 6, flex: 1, maxWidth: 120, borderRadius: 4,
            background: i <= current ? '#ffd000' : 'rgba(255,255,255,0.18)',
            transition: 'background .3s',
            boxShadow: i === current ? '0 0 8px rgba(255,208,0,0.6)' : 'none',
          }} />
        ))}
        <span style={{ fontSize: 13, color: '#ffd000', fontWeight: 900, whiteSpace: 'nowrap', marginLeft: 6 }}>
          PANEL {current + 1} / {storyPanels.length}
        </span>
      </div>

      {/* Panel card */}
      <div className="card" style={{ display: 'flex', gap: 20, padding: '20px 24px', alignItems: 'stretch' }}>
        {/* Illustration */}
        <div style={{
          flex: '0 0 280px', maxWidth: 280, borderRadius: 16, overflow: 'hidden',
          background: 'rgba(255,255,255,0.04)', border: '2px solid rgba(255,255,255,0.15)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 220,
        }}>
          <img
            src={`/assets/story_panel_${current + 1}.png`}
            alt={panel.imageAlt}
            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
          />
        </div>

        {/* Text */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div>
            <h2 className="edu-heading" style={{
              fontSize: 'clamp(20px, 2.4vw, 26px)',
              fontWeight: 900, marginBottom: 12, color: '#ffd000',
            }}>{panel.title}</h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 14 }}>
              {panel.paragraphs.map((p, i) => (
                <p key={i} style={{
                  fontSize: 16, color: '#ffffff', lineHeight: 1.5, fontWeight: 700,
                }}>{formatStoryParagraph(p)}</p>
              ))}
            </div>

            <div className="edu-objective-badge" style={{ width: '100%', marginBottom: 12, padding: '8px 14px', fontSize: 14 }}>
              ✨ <strong style={{ color: '#ffd000', fontWeight: 900 }}>KEY OBJECTIVE:</strong> {panel.questionPill} ✨
            </div>
          </div>

          <Mascot mood={current === 3 ? 'celebrating' : 'happy'} message={panel.mascotText} size={46} />
        </div>
      </div>

      {/* Navigation */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 4 }}>
        <button className="btn-ghost" onClick={goPrev} disabled={current === 0}
          style={{ opacity: current === 0 ? 0.4 : 1, fontWeight: 900, fontSize: 15 }}>
          ← Back
        </button>
        <div style={{ display: 'flex', gap: 8 }}>
          {storyPanels.map((_, i) => (
            <div key={i} style={{
              width: i === current ? 24 : 10, height: 10, borderRadius: 5,
              background: i <= current ? '#ffd000' : 'rgba(255,255,255,0.25)',
              transition: 'all .3s', cursor: 'pointer',
              border: '1px solid rgba(255,255,255,0.2)'
            }} onClick={() => setCurrent(i)} />
          ))}
        </div>
        <button className="btn-gold" onClick={goNext} style={{ fontWeight: 900, fontSize: 17, padding: '12px 28px' }}>
          {current < storyPanels.length - 1 ? 'Next →' : '🎮 Start Simulations!'}
        </button>
      </div>
    </div>
  );
}
