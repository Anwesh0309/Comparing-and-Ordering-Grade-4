import React, { useEffect } from 'react';
import Mascot from '../shared/Mascot.jsx';
import { useAudio } from '../../hooks/useAudio.js';
import { wonderNarration } from '../../utils/narration.js';

export default function WonderPhase({ state, onComplete }) {
  const { play, stop } = useAudio(state.audioEnabled);

  useEffect(() => {
    play(wonderNarration());
    return () => stop();
  }, []);

  return (
    <div className="animate-slideInUp" style={{
      maxWidth: 640, width: '100%', display: 'flex', flexDirection: 'column', gap: 14, alignItems: 'center',
    }}>
      {/* Mascot */}
      <Mascot mood="thinking" message="Hmm... I wonder how we compare big numbers? 🤔" size={54} />

      {/* Main card */}
      <div className="card" style={{ width: '100%', textAlign: 'center', padding: '24px 28px' }}>
        {/* Question mark icon */}
        <div style={{
          width: 72, height: 72, borderRadius: '50%',
          background: 'linear-gradient(135deg, #6d28d9, #9333ea)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 38, fontWeight: 900, margin: '0 auto 16px',
          boxShadow: '0 0 32px rgba(147,51,234,0.5)',
          color: '#ffd000',
          border: '2px solid rgba(255,255,255,0.2)'
        }}>
          ?
        </div>

        <h2 className="edu-heading" style={{
          fontSize: 'clamp(20px, 3.2vw, 30px)',
          fontWeight: 900, marginBottom: 16, lineHeight: 1.3,
          color: '#ffffff',
        }}>
          Riverdale Town has <span style={{ color: '#ffd000', fontWeight: 900, fontSize: '1.15em', textShadow: '0 2px 10px rgba(255,208,0,0.35)' }}>45,678</span> people.
          <br />
          Brookfield Town has <span style={{ color: '#00f2fe', fontWeight: 900, fontSize: '1.15em', textShadow: '0 2px 10px rgba(0,242,254,0.35)' }}>45,687</span> people.
        </h2>

        <div style={{ fontSize: 24, fontWeight: 900, color: '#ffffff', marginBottom: 18, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
          WHICH TOWN HAS <span style={{ color: '#ff7b47', fontWeight: 900 }}>MORE</span> PEOPLE? 🏙️
        </div>

        {/* Learning Objective / Strategy Pill */}
        <div className="edu-objective-badge" style={{ marginBottom: 22, width: '100%', justifyContent: 'center' }}>
          ✨ <strong style={{ color: '#ffd000', fontWeight: 900 }}>LEARNING OBJECTIVE:</strong> Compare numbers digit-by-digit from left to right! ✨
        </div>

        <button className="btn-gold" onClick={onComplete} style={{ fontSize: 20, padding: '15px 36px', fontWeight: 900, width: '100%', justifyContent: 'center' }}>
          🔍 Let's Investigate!
        </button>
      </div>
    </div>
  );
}
