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
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      <div style={{ textAlign: 'center', marginBottom: 2 }}>
        <span style={{ fontFamily: "var(--font-head)", fontSize: 20, fontWeight: 900, color: '#ffd000' }}>
          📏 Number Line Ranger ({solvedCount + 1}/3)
        </span>
        <p style={{ fontSize: 14, color: '#ffffff', fontWeight: 800, marginTop: 3 }}>
          <strong style={{ color: '#00f2fe' }}>INSTRUCTION:</strong> Click numbers below to place them on the line in order from <strong style={{ color: '#ff7b47' }}>LEFT (SMALLEST)</strong> to <strong style={{ color: '#22c55e' }}>RIGHT (GREATEST)</strong>!
        </p>
      </div>

      {/* Unplaced chips */}
      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', justifyContent: 'center', marginBottom: 12, minHeight: 44 }}>
        {chips.map(v => (
          <button key={v} onClick={() => placeChip(v)} className={wrong ? 'animate-shake' : ''} style={{
            padding: '10px 20px', borderRadius: 20, fontFamily: "var(--font-head)",
            fontSize: 18, fontWeight: 900, background: 'rgba(124,58,237,0.4)',
            border: '2.5px solid #9b59e8', color: '#ffffff', cursor: 'pointer',
            transition: 'all .2s', boxShadow: '0 4px 14px rgba(124,58,237,0.35)'
          }}>
            {v.toLocaleString()}
          </button>
        ))}
      </div>

      {/* Number line SVG */}
      <svg viewBox="0 0 560 80" style={{ width: '100%', maxWidth: 560, display: 'block', margin: '0 auto 8px', overflow: 'visible' }}>
        {/* Line */}
        <line x1="30" y1="50" x2="530" y2="50" stroke="rgba(255,255,255,0.4)" strokeWidth="4"/>
        {/* Arrow */}
        <polygon points="530,50 518,42 518,58" fill="#ffd000"/>
        {/* Min/Max labels */}
        <text x="30" y="74" textAnchor="middle" fontSize="12" fontWeight="900" fill="#ffd000">{min.toLocaleString()}</text>
        <text x="530" y="74" textAnchor="middle" fontSize="12" fontWeight="900" fill="#ffd000">{max.toLocaleString()}</text>
        {/* Tick marks */}
        {[0,0.25,0.5,0.75,1].map((f,i) => {
          const x = 30 + f * 500;
          const v = min + f * range;
          return (<g key={i}>
            <line x1={x} y1="42" x2={x} y2="58" stroke="rgba(255,255,255,0.4)" strokeWidth="2"/>
            {f>0 && f<1 && <text x={x} y="74" textAnchor="middle" fontSize="10" fontWeight="800" fill="rgba(255,255,255,0.7)">{v.toLocaleString()}</text>}
          </g>);
        })}
        {/* Placed chips on line */}
        {placed.map((v, i) => {
          const x = 30 + ((v - min) / range) * 500;
          return (
            <g key={i} style={{ cursor: 'pointer' }} onClick={() => removeChip(v, i)}>
              <circle cx={x} cy="50" r="20" fill={validated ? '#22c55e' : '#ffd000'} stroke="#1a1235" strokeWidth="3"/>
              <text x={x} y="55" textAnchor="middle" fontSize="10" fontWeight="900" fill="#1a1235">{v.toLocaleString()}</text>
            </g>
          );
        })}
      </svg>

      <div style={{ textAlign: 'center', fontSize: 13, color: '#c4b5fd', fontWeight: 800, marginBottom: 8 }}>
        💡 Click a placed chip on the line to remove it back to the bin.
      </div>

      {validated && (
        <div style={{ textAlign: 'center', color: '#22c55e', fontSize: 17, fontWeight: 900, marginBottom: 4 }}>
          ✅ Perfect order! Greater numbers are further right! 🎉
        </div>
      )}

      <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
        {placed.length === currentSet.vals.length && !validated && (
          <button className="btn-gold" onClick={validate} style={{ fontWeight: 900, fontSize: 17, padding: '12px 28px' }}>✓ Check Order</button>
        )}
        <button className="btn-ghost" onClick={reset} style={{ fontWeight: 900, fontSize: 15, padding: '10px 20px' }}>🔄 New Set</button>
      </div>
    </div>
  );
}
