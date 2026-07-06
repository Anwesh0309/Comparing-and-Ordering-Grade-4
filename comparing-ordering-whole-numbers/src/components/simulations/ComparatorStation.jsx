import React, { useState, useCallback } from 'react';
import { findFirstDifferingPlace } from '../../utils/compare.js';

const PAIRS = [
  [63482, 63791], [45678, 45687], [82340, 82034], [34215, 34251],
  [90001, 90010], [72500, 71500], [55555, 55505],
];

export default function ComparatorStation({ state, onComplete }) {
  const [pairIdx, setPairIdx] = useState(0);
  const [numberB, setNumberB] = useState(PAIRS[0][1]);
  const [solvedCount, setSolvedCount] = useState(0);

  const pair = PAIRS[pairIdx % PAIRS.length];
  const numberA = pair[0];

  const result = findFirstDifferingPlace(numberA, numberB);

  const handleNextPair = () => {
    const nextCount = solvedCount + 1;
    setSolvedCount(nextCount);
    if (nextCount >= 3) {
      onComplete();
    } else {
      const next = (pairIdx+1) % PAIRS.length;
      setPairIdx(next);
      setNumberB(PAIRS[next][1]);
    }
  };

  const PLACES_LABELS = ['Ten-Thousands','Thousands','Hundreds','Tens','Ones'];
  const PLACE_KEYS    = ['tenThousands','thousands','hundreds','tens','ones'];

  const digitsB = String(numberB).padStart(5,'0').split('').map(Number);
  const changeDigit = (placeIdx, delta) => {
    const d = [...digitsB];
    d[placeIdx] = Math.min(9, Math.max(0, d[placeIdx]+delta));
    setNumberB(parseInt(d.join('')));
  };

  return (
    <div>
      <div style={{ marginBottom:10 }}>
        <span style={{ fontFamily:"'Fredoka One',cursive", fontSize:17, color:'#f5a623' }}>
          ⚖️ Digit-by-Digit Comparator ({solvedCount + 1}/3)
        </span>
        <p style={{ fontSize:13, color:'rgba(255,255,255,0.65)', marginTop:3 }}>
          Change digits of Number B using the steppers — watch the comparison update live!
        </p>
      </div>

      {/* The two numbers */}
      <div style={{ display:'flex', gap:20, justifyContent:'center', alignItems:'center', marginBottom:16, flexWrap:'wrap' }}>
        {/* Number A */}
        <div style={{ textAlign:'center' }}>
          <div style={{ fontSize:11, fontWeight:800, color:'rgba(231,76,60,0.8)', marginBottom:4 }}>NUMBER A</div>
          <div style={{ fontFamily:"'Fredoka One',cursive", fontSize:44, color:'#e74c3c',
            background:'rgba(231,76,60,0.12)', borderRadius:12, padding:'8px 20px',
            border:'2px solid rgba(231,76,60,0.3)' }}>
            {numberA.toLocaleString()}
          </div>
        </div>

        {/* Symbol */}
        <div style={{ fontFamily:"'Fredoka One',cursive", fontSize:48, color:'#f5a623',
          background:'rgba(245,166,35,0.15)', borderRadius:'50%', width:56, height:56,
          display:'flex', alignItems:'center', justifyContent:'center', border:'2px solid rgba(245,166,35,0.4)' }}>
          {result.symbol}
        </div>

        {/* Number B with steppers */}
        <div style={{ textAlign:'center' }}>
          <div style={{ fontSize:11, fontWeight:800, color:'rgba(52,152,219,0.8)', marginBottom:4 }}>NUMBER B (change me)</div>
          <div style={{ fontFamily:"'Fredoka One',cursive", fontSize:44, color:'#3498db',
            background:'rgba(52,152,219,0.12)', borderRadius:12, padding:'8px 20px',
            border:'2px solid rgba(52,152,219,0.3)' }}>
            {numberB.toLocaleString()}
          </div>
          {/* Steppers */}
          <div style={{ display:'flex', gap:4, justifyContent:'center', marginTop:8, flexWrap:'wrap' }}>
            {PLACES_LABELS.map((lbl, i) => (
              <div key={i} style={{ display:'flex', flexDirection:'column', alignItems:'center', gap:2 }}>
                <span style={{ fontSize:8, color:'rgba(255,255,255,0.4)', fontWeight:700 }}>{lbl.slice(0,3)}</span>
                <button onClick={() => changeDigit(i,1)} style={{ width:24,height:24,borderRadius:4,
                  border:'none',background:'rgba(52,152,219,0.3)',color:'#3498db',fontSize:12,fontWeight:900,cursor:'pointer' }}>+</button>
                <span style={{ fontFamily:"'Fredoka One',cursive", fontSize:18, color:'#3498db' }}>{digitsB[i]}</span>
                <button onClick={() => changeDigit(i,-1)} style={{ width:24,height:24,borderRadius:4,
                  border:'none',background:'rgba(255,255,255,0.08)',color:'#fff',fontSize:12,fontWeight:900,cursor:'pointer' }}>−</button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Comparison steps */}
      <div style={{ background:'rgba(255,255,255,0.04)', border:'1.5px solid rgba(255,255,255,0.1)',
        borderRadius:14, padding:'14px 16px', marginBottom:14 }}>
        {result.steps.map((step, i) => (
          <div key={i} style={{
            fontSize:13, fontWeight:700, marginBottom:4, padding:'4px 8px', borderRadius:6,
            background: step.type==='diff' ? 'rgba(245,166,35,0.15)' : 'transparent',
            color: step.type==='diff' ? '#f5a623' : step.type==='tie' ? '#22c55e' : 'rgba(255,255,255,0.5)',
            borderLeft: step.type==='diff' ? '3px solid #f5a623' : '3px solid transparent',
          }}>
            {step.type==='diff' && '🔍 '}{step.label}
          </div>
        ))}
        <div style={{ marginTop:8, fontFamily:"'Fredoka One',cursive", fontSize:22, color:'#f5a623', textAlign:'center' }}>
          {numberA.toLocaleString()} {result.symbol} {numberB.toLocaleString()}
        </div>
      </div>

      <div style={{ display:'flex', gap:10, justifyContent:'center' }}>
        <button className="btn-gold" onClick={handleNextPair}>
          {solvedCount === 2 ? '✓ Finish Station' : '🔄 Next Pair'}
        </button>
      </div>
    </div>
  );
}
