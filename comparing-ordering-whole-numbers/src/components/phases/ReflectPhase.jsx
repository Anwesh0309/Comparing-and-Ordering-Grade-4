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
    <div style={{ position:'relative', zIndex:6 }}>
      <Confetti />
      <div className="animate-slideInUp card" style={{
        maxWidth:500, width:'100%', textAlign:'center', padding:'28px 28px',
        position:'relative', zIndex:7, maxHeight:'calc(100vh - 80px)', overflowY:'auto',
      }}>
        {/* Trophy */}
        <div style={{ fontSize:44, marginBottom:6 }}>🏆</div>
        <h2 style={{ fontFamily:"'Fredoka One',cursive", fontSize:30, color:'#fff', marginBottom:4 }}>
          Journey Complete!
        </h2>
        <p style={{ fontSize:14, color:'rgba(255,255,255,0.6)', marginBottom:14 }}>You finished all 5 phases!</p>

        {/* Percentage ring */}
        <div style={{ position:'relative', width:110, height:110, margin:'0 auto 14px' }}>
          <svg viewBox="0 0 110 110" style={{ width:110,height:110, transform:'rotate(-90deg)' }}>
            <circle cx="55" cy="55" r="48" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="10"/>
            <circle cx="55" cy="55" r="48" fill="none" stroke="#f5a623" strokeWidth="10"
              strokeDasharray={`${pct*3.016} 301.6`} strokeLinecap="round"/>
          </svg>
          <div style={{ position:'absolute',inset:0,display:'flex',flexDirection:'column',
            alignItems:'center',justifyContent:'center' }}>
            <span style={{ fontFamily:"'Fredoka One',cursive", fontSize:26, color:'#f5a623' }}>{pct}%</span>
            <span style={{ fontSize:11, color:'rgba(255,255,255,0.5)', fontWeight:700 }}>
              {totalCorrect}/{totalPossible}
            </span>
          </div>
        </div>

        {/* Stars row */}
        <div style={{ display:'flex', justifyContent:'center', gap:4, marginBottom:14 }}>
          {[1,2,3].map(n => (
            <span key={n} style={{ fontSize:24, opacity: n <= Math.round(totalStars/3) ? 1 : 0.25 }}>⭐</span>
          ))}
        </div>

        {/* Stats tiles */}
        <div style={{ display:'flex', gap:8, justifyContent:'center', marginBottom:14, flexWrap:'wrap' }}>
          {[
            { label:'XP Earned', value:state.xp || totalCorrect*10 },
            { label:'Max Streak', value:`🔥 ${state.maxStreak}` },
            { label:'Worlds', value:`${state.worldScores.filter(w=>w!==null).length}/10` },
          ].map(s=>(
            <div key={s.label} style={{
              background:'rgba(255,255,255,0.08)', borderRadius:12, padding:'10px 16px',
              minWidth:80,
            }}>
              <div style={{ fontFamily:"'Fredoka One',cursive", fontSize:20, color:'#f5a623' }}>{s.value}</div>
              <div style={{ fontSize:10, color:'rgba(255,255,255,0.5)', fontWeight:700 }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Per-world breakdown */}
        <div style={{ background:'rgba(255,255,255,0.04)', borderRadius:12, padding:'12px', marginBottom:14 }}>
          {WORLDS.map((w,i) => {
            const score = state.worldScores[i];
            const stars = score!==null ? calcStars(score) : 0;
            return (
              <div key={i} style={{ display:'flex', alignItems:'center', gap:8, marginBottom:5 }}>
                <span style={{ fontSize:14 }}>{w.emoji}</span>
                <span style={{ fontSize:12, color:'rgba(255,255,255,0.65)', flex:1, textAlign:'left' }}>{w.name}</span>
                <span style={{ fontSize:11, color:'rgba(255,255,255,0.4)', minWidth:30 }}>
                  {score!==null ? `${score}/10` : '—'}
                </span>
                <span style={{ fontSize:13 }}>{score!==null ? '⭐'.repeat(stars) || '—' : '🔒'}</span>
              </div>
            );
          })}
        </div>

        {/* Journal prompt */}
        <div style={{ marginBottom:14, textAlign:'left' }}>
          <p style={{ fontSize:13, fontWeight:700, color:'rgba(255,255,255,0.7)', marginBottom:6 }}>
            📝 What strategy helped you compare big numbers? Write your reflection:
          </p>
          <textarea
            value={journal}
            onChange={e => setJournal(e.target.value)}
            placeholder="I found that... The strategy I used was..."
            style={{
              width:'100%', background:'rgba(255,255,255,0.07)', border:'1.5px solid rgba(255,255,255,0.15)',
              borderRadius:10, padding:'10px', color:'#fff', fontSize:13, fontFamily:"'Nunito',sans-serif",
              fontWeight:600, resize:'none', minHeight:70, outline:'none',
            }}
          />
        </div>

        {/* Mascot */}
        <div style={{ marginBottom:16, display:'flex', justifyContent:'center' }}>
          <Mascot mood="celebrating" message={mascotMsg} />
        </div>

        {/* Badges */}
        {state.badges.length > 0 && (
          <div style={{ marginBottom:14 }}>
            <div style={{ fontSize:12, fontWeight:800, color:'rgba(255,255,255,0.5)', marginBottom:6 }}>BADGES EARNED</div>
            <div style={{ display:'flex', gap:6, flexWrap:'wrap', justifyContent:'center' }}>
              {state.badges.map(b => (
                <span key={b} style={{ background:'rgba(245,166,35,0.15)', border:'1px solid rgba(245,166,35,0.3)',
                  borderRadius:8, padding:'4px 10px', fontSize:12, fontWeight:700, color:'#f5a623' }}>
                  {b.replace(/_/g,' ')}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* CTA */}
        <div style={{ display:'flex', gap:10, justifyContent:'center', flexWrap:'wrap' }}>
          <button className="btn-gold" onClick={onPlayAgain} style={{ fontSize:16, padding:'12px 24px' }}>
            🔄 Play Again
          </button>
          <button className="btn-ghost" style={{ fontSize:16, padding:'12px 24px' }} onClick={() => window.location.href='/'}>
            🏠 Home
          </button>
        </div>
      </div>
    </div>
  );
}
