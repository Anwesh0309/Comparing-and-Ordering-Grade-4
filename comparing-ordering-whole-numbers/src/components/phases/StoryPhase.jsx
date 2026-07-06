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

  return (
    <div className="animate-slideInUp" style={{ maxWidth:820, width:'100%' }}>
      {/* Progress bar */}
      <div style={{ display:'flex', gap:8, marginBottom:10, justifyContent:'center' }}>
        {storyPanels.map((_, i) => (
          <div key={i} style={{
            height:4, flex:1, maxWidth:120, borderRadius:4,
            background: i <= current ? '#f5a623' : 'rgba(255,255,255,0.15)',
            transition:'background .3s',
          }} />
        ))}
        <span style={{ fontSize:12, color:'rgba(255,255,255,0.5)', fontWeight:700, whiteSpace:'nowrap' }}>
          {current + 1} / {storyPanels.length}
        </span>
      </div>

      {/* Panel card */}
      <div className="card" style={{ display:'flex', gap:24, minHeight:320, padding:'24px', flexWrap:'wrap' }}>
        {/* Illustration */}
        <div style={{
          flex:'0 0 300px', maxWidth:300, minWidth:220, borderRadius:16, overflow:'hidden',
          background:'rgba(255,255,255,0.04)', border:'1.5px solid rgba(255,255,255,0.1)',
          display:'flex', alignItems:'center', justifyContent:'center', minHeight:240,
        }}>
          <img
            src={`/assets/story_panel_${current + 1}.png`}
            alt={panel.imageAlt}
            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
          />
        </div>

        {/* Text */}
        <div style={{ flex:1, minWidth:240, display:'flex', flexDirection:'column', justifyContent:'space-between' }}>
          <div>
            <h2 style={{
              fontFamily:"'Fredoka One', cursive", fontSize:'clamp(18px,2.5vw,26px)',
              fontWeight:400, marginBottom:14, color:'#f5a623',
            }}>{panel.title}</h2>

            <div style={{ display:'flex', flexDirection:'column', gap:8, marginBottom:16 }}>
              {panel.paragraphs.map((p, i) => (
                <p key={i} style={{
                  fontSize:15, color:'rgba(255,255,255,0.88)', lineHeight:1.6, fontWeight:600,
                }}>{p}</p>
              ))}
            </div>

            <div style={{
              background:'rgba(124,58,237,0.2)', border:'1.5px solid rgba(124,58,237,0.4)',
              borderRadius:12, padding:'10px 16px', marginBottom:14,
              fontSize:14, fontWeight:800, color:'#c4b5fd',
            }}>
              ✨ {panel.questionPill} ✨
            </div>
          </div>

          <Mascot mood={current === 3 ? 'celebrating' : 'happy'} message={panel.mascotText} />
        </div>
      </div>

      {/* Navigation */}
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginTop:12 }}>
        <button className="btn-ghost" onClick={goPrev} disabled={current === 0}
          style={{ opacity: current === 0 ? 0.4 : 1 }}>
          ← Back
        </button>
        <div style={{ display:'flex', gap:6 }}>
          {storyPanels.map((_, i) => (
            <div key={i} style={{
              width: i === current ? 20 : 8, height:8, borderRadius:4,
              background: i <= current ? '#f5a623' : 'rgba(255,255,255,0.25)',
              transition:'all .3s', cursor:'pointer',
            }} onClick={() => setCurrent(i)} />
          ))}
        </div>
        <button className="btn-gold" onClick={goNext}>
          {current < storyPanels.length - 1 ? 'Next →' : '🎮 Start Simulations!'}
        </button>
      </div>
    </div>
  );
}
