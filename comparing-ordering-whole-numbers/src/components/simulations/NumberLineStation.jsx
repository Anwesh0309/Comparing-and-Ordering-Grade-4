import React, { useState, useCallback } from 'react';
import { shuffleArray } from '../../utils/shuffle.js';

const SETS = [
  { min:40000, max:50000, vals:[42000,44500,47000,49000] },
  { min:0,     max:10000, vals:[2000,5500,7000,9000] },
  { min:70000, max:80000, vals:[71000,73500,76000,78500] },
  { min:20000, max:30000, vals:[21000,24000,27000,29500] },
];

export default function NumberLineStation({ state, onComplete }) {
  const [setIdx, setSetIdx] = useState(0);
  const [chips, setChips] = useState(() => shuffleArray(SETS[0].vals));
  const [placed, setPlaced] = useState([]);
  const [validated, setValidated] = useState(false);
  const [wrong, setWrong] = useState(false);
  const [solvedCount, setSolvedCount] = useState(0);

  const currentSet = SETS[setIdx % SETS.length];

  const placeChip = (val) => {
    setPlaced(p => [...p, val]);
    setChips(c => c.filter(v => v !== val));
  };

  const removeChip = (val, idx) => {
    setPlaced(p => p.filter((_,i) => i !== idx));
    setChips(c => [...c, val]);
  };

  const validate = () => {
    const sorted = [...placed].sort((a,b) => a-b);
    const isCorrect = placed.every((v,i) => v === sorted[i]);
    if (isCorrect) {
      setValidated(true);
      const nextCount = solvedCount + 1;
      setSolvedCount(nextCount);
      if (nextCount >= 3) {
        setTimeout(onComplete, 1200);
      } else {
        setTimeout(() => {
          const next = (setIdx+1) % SETS.length;
          setSetIdx(next);
          setChips(shuffleArray(SETS[next].vals));
          setPlaced([]);
          setValidated(false);
          setWrong(false);
        }, 1200);
      }
    } else {
      setWrong(true);
      setTimeout(() => setWrong(false), 800);
    }
  };

  const reset = () => {
    const next = (setIdx+1) % SETS.length;
    setSetIdx(next);
    setChips(shuffleArray(SETS[next].vals));
    setPlaced([]);
    setValidated(false);
    setWrong(false);
  };

  const { min, max } = currentSet;
  const range = max - min;

  return (
    <div>
      <div style={{ marginBottom:10 }}>
        <span style={{ fontFamily:"'Fredoka One',cursive", fontSize:17, color:'#f5a623' }}>
          📏 Number Line Ranger ({solvedCount + 1}/3)
        </span>
        <p style={{ fontSize:13, color:'rgba(255,255,255,0.65)', marginTop:3 }}>
          Click numbers to place them on the line in order from left (smallest) to right (greatest)!
        </p>
      </div>

      {/* Unplaced chips */}
      <div style={{ display:'flex', gap:8, flexWrap:'wrap', marginBottom:16, minHeight:40 }}>
        {chips.map(v => (
          <button key={v} onClick={() => placeChip(v)} className={wrong ? 'animate-shake' : ''} style={{
            padding:'8px 16px', borderRadius:20, fontFamily:"'Fredoka One',cursive",
            fontSize:16, fontWeight:400, background:'rgba(124,58,237,0.3)',
            border:'2px solid #7c3aed', color:'#c4b5fd', cursor:'pointer',
            transition:'all .2s',
          }}>
            {v.toLocaleString()}
          </button>
        ))}
      </div>

      {/* Number line SVG */}
      <svg viewBox="0 0 560 80" style={{ width:'100%', maxWidth:560, display:'block', margin:'0 auto 12px', overflow:'visible' }}>
        {/* Line */}
        <line x1="30" y1="50" x2="530" y2="50" stroke="rgba(255,255,255,0.3)" strokeWidth="3"/>
        {/* Arrow */}
        <polygon points="530,50 518,43 518,57" fill="rgba(255,255,255,0.3)"/>
        {/* Min/Max labels */}
        <text x="30" y="70" textAnchor="middle" fontSize="10" fill="rgba(255,255,255,0.5)">{min.toLocaleString()}</text>
        <text x="530" y="70" textAnchor="middle" fontSize="10" fill="rgba(255,255,255,0.5)">{max.toLocaleString()}</text>
        {/* Tick marks */}
        {[0,0.25,0.5,0.75,1].map((f,i) => {
          const x = 30 + f * 500;
          const v = min + f * range;
          return (<g key={i}>
            <line x1={x} y1="44" x2={x} y2="56" stroke="rgba(255,255,255,0.25)" strokeWidth="1.5"/>
            {f>0 && f<1 && <text x={x} y="70" textAnchor="middle" fontSize="9" fill="rgba(255,255,255,0.35)">{v.toLocaleString()}</text>}
          </g>);
        })}
        {/* Placed chips on line */}
        {placed.map((v, i) => {
          const x = 30 + ((v - min) / range) * 500;
          return (
            <g key={i} style={{ cursor:'pointer' }} onClick={() => removeChip(v, i)}>
              <circle cx={x} cy="50" r="18" fill={validated ? '#22c55e' : '#7c3aed'} stroke="white" strokeWidth="2"/>
              <text x={x} y="54" textAnchor="middle" fontSize="9" fontWeight="bold" fill="white">{v.toLocaleString()}</text>
            </g>
          );
        })}
      </svg>

      <div style={{ textAlign:'center', fontSize:12, color:'rgba(255,255,255,0.4)', marginBottom:10 }}>
        Click a chip on the line to remove it. Numbers placed left → right should be smallest → greatest.
      </div>

      {validated && (
        <div style={{ textAlign:'center', color:'#22c55e', fontSize:15, fontWeight:800, marginBottom:8 }}>
          ✅ Perfect order! Greater numbers are further right! 🎉
        </div>
      )}

      <div style={{ display:'flex', gap:10, justifyContent:'center' }}>
        {placed.length === currentSet.vals.length && !validated && (
          <button className="btn-gold" onClick={validate}>✓ Check Order</button>
        )}
        <button className="btn-ghost" onClick={reset}>🔄 New Set</button>
      </div>
    </div>
  );
}
