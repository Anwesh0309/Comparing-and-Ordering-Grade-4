import React, { useEffect, useRef } from 'react';
import { calcStars } from '../../utils/scoring.js';
import { useAudio } from '../../hooks/useAudio.js';
import { reflectNarration } from '../../utils/narration.js';
import Mascot from '../shared/Mascot.jsx';

const WORLDS = [
  { emoji:'🍎', name:'Apple Orchard'  },{ emoji:'⭐', name:'Sticker Studio'  },
  { emoji:'🧸', name:'Toy Town'       },{ emoji:'🐶', name:'Puppy Park'       },
  { emoji:'✏️', name:'Pencil Palace'  },{ emoji:'🚀', name:'Group Galaxy'     },
  { emoji:'🧺', name:'Basket Bay'     },{ emoji:'🔢', name:'Number Nest'       },
  { emoji:'🌈', name:'Rainbow Groups' },{ emoji:'🏰', name:'Division Castle'   },
];

function Confetti() {
  const colors = ['#f5a623','#7c3aed','#22c55e','#ef4444','#3b82f6','#ec4899'];
  return (
    <div style={{ position:'fixed',inset:0,pointerEvents:'none',zIndex:5,overflow:'hidden' }} aria-hidden="true">
      {Array.from({length:30},(_,i) => (
        <div key={i} style={{
          position:'absolute',
          left:`${Math.random()*100}%`,
          top:`-20px`,
          width:`${6+Math.random()*8}px`,
          height:`${6+Math.random()*8}px`,
          background: colors[i % colors.length],
          borderRadius: Math.random()>0.5 ? '50%' : '2px',
          animation:`confettiFall ${2+Math.random()*3}s ${Math.random()*2}s ease-in forwards`,
        }}/>
      ))}
    </div>
  );
}

export default function ReflectPhase({ state, dispatch, onPlayAgain }) {
  const { play, stop } = useAudio(state.audioEnabled);
  const [journal, setJournal] = React.useState('');

  useEffect(() => {
    play(reflectNarration());
    return () => stop();
  }, []);

  // Calculate totals
  const totalCorrect = state.worldScores.reduce((s,w) => s+(w||0), 0);
  const totalPossible = state.worldScores.filter(w => w!==null).length * 10;
  const pct = totalPossible > 0 ? Math.round((totalCorrect/totalPossible)*100) : 0;
  const totalStars = state.worldScores.reduce((s,w) => s + (w!==null ? calcStars(w) : 0), 0);

  const mascotMsg = pct >= 80 ? "Outstanding! You're a Number Champion! 🏆"
    : pct >= 60 ? "Great work! Keep practising! 💪"
    : "Good effort! Try again to improve! 👍";

  return (
    <div style={{ position: 'relative', zIndex: 6, width: '100%', display: 'flex', justifyContent: 'center' }}>
      <Confetti />
      <div className="animate-slideInUp card" style={{
        maxWidth: 540, width: '100%', textAlign: 'center', padding: '20px 24px',
        position: 'relative', zIndex: 7, maxHeight: 'calc(100vh - 80px)', overflow: 'hidden',
        display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'center'
      }}>
        {/* Title */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, justifyContent: 'center' }}>
          <span style={{ fontSize: 36 }}>🏆</span>
          <h2 className="edu-heading" style={{ fontSize: 26, color: '#ffd000', fontWeight: 900 }}>
            JOURNEY COMPLETE!
          </h2>
        </div>
        <p style={{ fontSize: 13, color: '#ffffff', fontWeight: 800 }}>
          Congratulations! You completed all <strong style={{ color: '#ffd000' }}>5 LEARNING PHASES</strong>!
        </p>

        {/* Percentage ring & stats row */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 20, margin: '4px 0' }}>
          <div style={{ position: 'relative', width: 90, height: 90 }}>
            <svg viewBox="0 0 110 110" style={{ width: 90, height: 90, transform: 'rotate(-90deg)' }}>
              <circle cx="55" cy="55" r="48" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="12"/>
              <circle cx="55" cy="55" r="48" fill="none" stroke="#ffd000" strokeWidth="12"
                strokeDasharray={`${pct * 3.016} 301.6`} strokeLinecap="round"/>
            </svg>
            <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column',
              alignItems: 'center', justifyContent: 'center' }}>
              <span className="edu-number" style={{ fontSize: 22, color: '#ffd000', fontWeight: 900 }}>{pct}%</span>
              <span style={{ fontSize: 10, color: '#ffffff', fontWeight: 800 }}>
                {totalCorrect}/{totalPossible}
              </span>
            </div>
          </div>

          {/* Stats tiles */}
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', justifyContent: 'center' }}>
            {[
              { label: 'XP EARNED', value: state.xp || totalCorrect * 10 },
              { label: 'MAX STREAK', value: `🔥 ${state.maxStreak}` },
              { label: 'WORLDS', value: `${state.worldScores.filter(w => w !== null).length}/10` },
            ].map(s => (
              <div key={s.label} style={{
                background: 'rgba(255,255,255,0.08)', border: '1.5px solid rgba(255,255,255,0.18)',
                borderRadius: 12, padding: '8px 12px', minWidth: 84, textAlign: 'center'
              }}>
                <div className="edu-number" style={{ fontSize: 18, color: '#ffd000', fontWeight: 900 }}>{s.value}</div>
                <div style={{ fontSize: 9, color: '#ffffff', fontWeight: 900, textTransform: 'uppercase' }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Reflection strategy box */}
        <div style={{ width: '100%', textAlign: 'left' }}>
          <p style={{ fontSize: 13, fontWeight: 900, color: '#ffd000', marginBottom: 4 }}>
            📝 REFLECTION OBJECTIVE: What strategy helped you compare big numbers?
          </p>
          <textarea
            value={journal}
            onChange={e => setJournal(e.target.value)}
            placeholder="I learned that comparing from left to right starting at the highest place value helps because..."
            style={{
              width: '100%', background: 'rgba(255,255,255,0.09)', border: '2px solid rgba(255,255,255,0.2)',
              borderRadius: 10, padding: '8px 12px', color: '#ffffff', fontSize: 13, fontFamily: "var(--font-main)",
              fontWeight: 700, resize: 'none', height: 58, outline: 'none',
            }}
          />
        </div>

        {/* Mascot */}
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <Mascot mood="celebrating" message={mascotMsg} size={44} />
        </div>

        {/* Badges */}
        {state.badges.length > 0 && (
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', justifyContent: 'center' }}>
            {state.badges.map(b => (
              <span key={b} style={{ background: 'rgba(255,208,0,0.2)', border: '1.5px solid #ffd000',
                borderRadius: 8, padding: '3px 8px', fontSize: 11, fontWeight: 900, color: '#ffd000' }}>
                🏆 {b.replace(/_/g, ' ').toUpperCase()}
              </span>
            ))}
          </div>
        )}

        {/* CTA */}
        <div style={{ display: 'flex', gap: 10, justifyContent: 'center', width: '100%' }}>
          <button className="btn-gold" onClick={onPlayAgain} style={{ fontSize: 16, padding: '10px 24px', fontWeight: 900, flex: 1, justifyContent: 'center' }}>
            🔄 Play Again
          </button>
          <button className="btn-ghost" style={{ fontSize: 16, padding: '10px 24px', fontWeight: 900 }} onClick={() => window.location.href = '/'}>
            🏠 Home
          </button>
        </div>
      </div>
    </div>
  );
}
