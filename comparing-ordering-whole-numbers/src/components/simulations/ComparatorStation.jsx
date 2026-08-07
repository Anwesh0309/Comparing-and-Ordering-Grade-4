import React, { useState } from 'react';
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
      const next = (pairIdx + 1) % PAIRS.length;
      setPairIdx(next);
      setNumberB(PAIRS[next][1]);
    }
  };

  const PLACES_LABELS = ['Ten-Thousands', 'Thousands', 'Hundreds', 'Tens', 'Ones'];
  const digitsB = String(numberB).padStart(5, '0').split('').map(Number);

  const changeDigit = (placeIdx, delta) => {
    const d = [...digitsB];
    d[placeIdx] = Math.min(9, Math.max(0, d[placeIdx] + delta));
    setNumberB(parseInt(d.join(''), 10));
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      <div style={{ textAlign: 'center', marginBottom: 2 }}>
        <span style={{ fontFamily: "var(--font-head)", fontSize: 20, fontWeight: 900, color: '#ffd000' }}>
          ⚖️ Digit-by-Digit Comparator ({solvedCount + 1}/3)
        </span>
        <p style={{ fontSize: 14, color: '#ffffff', fontWeight: 800, marginTop: 3 }}>
          <strong style={{ color: '#00f2fe' }}>INSTRUCTION:</strong> Change digits of Number B using the steppers — watch the comparison update live!
        </p>
      </div>

      {/* The two numbers */}
      <div style={{ display: 'flex', gap: 16, justifyContent: 'center', alignItems: 'center', marginBottom: 8 }}>
        {/* Number A */}
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 12, fontWeight: 900, color: '#ff7b47', marginBottom: 4, letterSpacing: 0.5 }}>NUMBER A</div>
          <div className="edu-number" style={{
            fontSize: 44, color: '#ff7b47',
            background: 'rgba(255,123,71,0.15)', borderRadius: 14, padding: '6px 18px',
            border: '2.5px solid #ff7b47', boxShadow: '0 0 16px rgba(255,123,71,0.25)'
          }}>
            {numberA.toLocaleString()}
          </div>
        </div>

        {/* Symbol */}
        <div className="edu-number" style={{
          fontSize: 48, color: '#ffd000',
          background: 'rgba(255,208,0,0.2)', borderRadius: '50%', width: 58, height: 58,
          display: 'flex', alignItems: 'center', justifyContent: 'center', border: '2.5px solid #ffd000',
          boxShadow: '0 0 20px rgba(255,208,0,0.35)', flexShrink: 0
        }}>
          {result.symbol}
        </div>

        {/* Number B with steppers */}
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 12, fontWeight: 900, color: '#00f2fe', marginBottom: 4, letterSpacing: 0.5 }}>NUMBER B (STEPPERS)</div>
          <div className="edu-number" style={{
            fontSize: 44, color: '#00f2fe',
            background: 'rgba(0,242,254,0.15)', borderRadius: 14, padding: '6px 18px',
            border: '2.5px solid #00f2fe', boxShadow: '0 0 16px rgba(0,242,254,0.25)'
          }}>
            {numberB.toLocaleString()}
          </div>
          {/* Steppers */}
          <div style={{ display: 'flex', gap: 4, justifyContent: 'center', marginTop: 6 }}>
            {PLACES_LABELS.map((lbl, i) => (
              <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
                <span style={{ fontSize: 9, color: '#ffd000', fontWeight: 900 }}>{lbl.slice(0, 3).toUpperCase()}</span>
                <button onClick={() => changeDigit(i, 1)} style={{
                  width: 26, height: 26, borderRadius: 6,
                  border: 'none', background: '#00f2fe', color: '#0f0a2e', fontSize: 16, fontWeight: 900, cursor: 'pointer'
                }}>+</button>
                <span className="edu-number" style={{ fontSize: 20, color: '#ffffff', fontWeight: 900 }}>{digitsB[i]}</span>
                <button onClick={() => changeDigit(i, -1)} style={{
                  width: 26, height: 26, borderRadius: 6,
                  border: 'none', background: 'rgba(255,255,255,0.18)', color: '#fff', fontSize: 16, fontWeight: 900, cursor: 'pointer'
                }}>-</button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Comparison steps */}
      <div style={{
        background: 'rgba(18, 12, 42, 0.9)', border: '2px solid rgba(255,255,255,0.18)',
        borderRadius: 14, padding: '12px 16px', marginBottom: 8
      }}>
        {result.steps.map((step, i) => (
          <div key={i} style={{
            fontSize: 14, fontWeight: 800, marginBottom: 4, padding: '4px 10px', borderRadius: 8,
            background: step.type === 'diff' ? 'rgba(255,208,0,0.2)' : 'transparent',
            color: step.type === 'diff' ? '#ffd000' : step.type === 'tie' ? '#22c55e' : 'rgba(255,255,255,0.7)',
            borderLeft: step.type === 'diff' ? '4px solid #ffd000' : '4px solid transparent',
          }}>
            {step.type === 'diff' && '🔍 '}{step.label}
          </div>
        ))}
        <div className="edu-number" style={{ marginTop: 6, fontSize: 24, color: '#ffd000', textAlign: 'center', fontWeight: 900 }}>
          {numberA.toLocaleString()} {result.symbol} {numberB.toLocaleString()}
        </div>
      </div>

      <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
        <button className="btn-gold" onClick={handleNextPair} style={{ fontWeight: 900, fontSize: 17, padding: '12px 28px' }}>
          {solvedCount === 2 ? '✓ Finish Station' : '🔄 Next Pair'}
        </button>
      </div>
    </div>
  );
}
