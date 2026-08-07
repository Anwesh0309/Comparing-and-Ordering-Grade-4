import React from 'react';
import { calcStars, canUnlockWorld } from '../../utils/scoring.js';

const WORLDS = [
  { emoji:'🍎', name:'Apple Orchard',   range:'up to 10,000',  qs:'1–10'   },
  { emoji:'⭐', name:'Sticker Studio',   range:'up to 10,000',  qs:'11–20'  },
  { emoji:'🧸', name:'Toy Town',         range:'up to 30,000',  qs:'21–30'  },
  { emoji:'🐶', name:'Puppy Park',       range:'up to 30,000',  qs:'31–40'  },
  { emoji:'✏️', name:'Pencil Palace',    range:'up to 50,000',  qs:'41–50'  },
  { emoji:'🚀', name:'Group Galaxy',     range:'up to 50,000',  qs:'51–60'  },
  { emoji:'🧺', name:'Basket Bay',       range:'up to 70,000',  qs:'61–70'  },
  { emoji:'🔢', name:'Number Nest',      range:'up to 100,000', qs:'71–80'  },
  { emoji:'🌈', name:'Rainbow Groups',   range:'up to 100,000', qs:'81–90'  },
  { emoji:'🏰', name:'Division Castle',  range:'all ranges',    qs:'91–100' },
];

export default function WorldMap({ worldScores, currentWorld, onSelectWorld, onComplete }) {
  const allDone = worldScores.every(s => s !== null);

  return (
    <div style={{ maxWidth:760, width:'100%' }}>
      <div style={{ textAlign:'center', marginBottom:14 }}>
        <div style={{ fontFamily:"'Fredoka One',cursive", fontSize:24, color:'#fff' }}>
          🎮 Practice — Choose Your World!
        </div>
        <div style={{ fontSize:13, color:'rgba(255,255,255,0.6)', fontWeight:600 }}>
          Answer questions in each world. Earn stars and XP!
        </div>
      </div>

      <div style={{ display:'grid', gridTemplateColumns:'repeat(5,1fr)', gap:10 }}>
        {WORLDS.map((w, i) => {
          const score   = worldScores[i];
          const done    = score !== null;
          const stars   = done ? calcStars(score) : 0;
          const locked  = i > 0 && !canUnlockWorld(worldScores[i-1]);
          const isFirst = i === 0;

          return (
            <div key={i} onClick={() => !locked && onSelectWorld(i)}
              style={{
                background: locked ? 'rgba(255,255,255,0.03)' : done ? 'rgba(245,166,35,0.08)' : 'rgba(255,255,255,0.07)',
                border: `2px solid ${locked ? 'rgba(255,255,255,0.08)' : done ? '#f5a623' : 'rgba(255,255,255,0.15)'}`,
                borderRadius:16, padding:'14px 8px', textAlign:'center', cursor:locked?'not-allowed':'pointer',
                opacity: locked ? 0.5 : 1, transition:'all .2s', position:'relative',
                minHeight:130,
              }}>
              {/* Lock icon */}
              {locked && (
                <div style={{ position:'absolute', top:6, right:8, fontSize:14 }}>🔒</div>
              )}
              {done && (
                <div style={{ position:'absolute', top:6, right:8, fontSize:12 }}>
                  {'⭐'.repeat(stars)}
                </div>
              )}
              <div style={{ fontSize:30, marginBottom:6 }}>{w.emoji}</div>
              <div style={{ fontSize:12, fontWeight:800, color: locked ? 'rgba(255,255,255,0.4)' : '#fff', marginBottom:3, lineHeight:1.2 }}>
                {w.name}
              </div>
              <div style={{ fontSize:10, color:'rgba(255,255,255,0.4)', marginBottom:6 }}>
                Questions {w.qs}
              </div>
              {isFirst && !done && (
                <div style={{
                  background:'#f5a623', color:'#1a1235', borderRadius:8,
                  padding:'4px 10px', fontSize:11, fontWeight:900, display:'inline-flex', alignItems:'center', gap:4,
                }}>
                  ▶ PLAY
                </div>
              )}
              {done && (
                <div style={{ fontSize:11, color:'#f5a623', fontWeight:700 }}>
                  {score}/10
                </div>
              )}
            </div>
          );
        })}
      </div>

      {allDone && (
        <div style={{ textAlign:'center', marginTop:16 }}>
          <button className="btn-gold" onClick={onComplete} style={{ fontSize:18 }}>
            📝 Go to Reflect Phase!
          </button>
        </div>
      )}
    </div>
  );
}
