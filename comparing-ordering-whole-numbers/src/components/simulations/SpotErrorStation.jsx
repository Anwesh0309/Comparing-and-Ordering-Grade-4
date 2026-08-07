import React, { useState } from 'react';
import { generateBrokenSequence } from '../../utils/compare.js';

export default function SpotErrorStation({ state, onComplete }) {
  const [order, setOrder] = useState('ascending');
  const [seqData, setSeqData] = useState(() => generateBrokenSequence('ascending', 5, 50000));
  const [selected, setSelected] = useState(null);
  const [result, setResult] = useState(null); // 'correct' | 'wrong'
  const [shake, setShake] = useState(false);
  const [solvedCount, setSolvedCount] = useState(0);

  const { sequence, errorIndex } = seqData;

  const handleTap = (idx) => {
    if (result === 'correct') return;
    setSelected(idx);
    if (idx === errorIndex || idx === errorIndex + 1) {
      setResult('correct');
      const nextCount = solvedCount + 1;
      setSolvedCount(nextCount);
      if (nextCount >= 3) {
        setTimeout(onComplete, 1200);
      } else {
        setTimeout(() => {
          const newOrder = Math.random() > 0.5 ? 'ascending' : 'descending';
          setOrder(newOrder);
          setSeqData(generateBrokenSequence(newOrder, 5, 80000));
          setSelected(null);
          setResult(null);
        }, 1200);
      }
    } else {
      setResult('wrong');
      setShake(true);
      setTimeout(() => { setShake(false); setResult(null); setSelected(null); }, 900);
    }
  };

  const newSeq = () => {
    const newOrder = Math.random() > 0.5 ? 'ascending' : 'descending';
    setOrder(newOrder);
    setSeqData(generateBrokenSequence(newOrder, 5, 80000));
    setSelected(null); setResult(null);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      <div style={{ textAlign: 'center', marginBottom: 2 }}>
        <span style={{ fontFamily: "var(--font-head)", fontSize: 20, fontWeight: 900, color: '#ffd000' }}>
          🔍 Spot the Ordering Error ({solvedCount + 1}/3)
        </span>
        <p style={{ fontSize: 14, color: '#ffffff', fontWeight: 800, marginTop: 3 }}>
          <strong style={{ color: '#00f2fe' }}>INSTRUCTION:</strong> This sequence should be in <strong style={{ color: '#ffd000', textTransform: 'uppercase', fontSize: '1.1em' }}>{order}</strong> order. Tap the number in the WRONG position!
        </p>
      </div>

      {/* Sequence */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 8, maxWidth: 360, margin: '0 auto' }}>
        {sequence.map((num, i) => {
          const isSelected = selected === i;
          const isError = result === 'correct' && (i === errorIndex || i === errorIndex + 1);
          return (
            <button key={i}
              onClick={() => handleTap(i)}
              className={shake && isSelected ? 'animate-shake' : isError ? 'animate-bounceIn' : ''}
              style={{
                padding: '10px 20px', borderRadius: 14, fontFamily: "var(--font-head)",
                fontSize: 24, fontWeight: 900, cursor: 'pointer', transition: 'all .2s',
                border: '2.5px solid',
                borderColor: isError ? '#22c55e' : isSelected && result === 'wrong' ? '#ef4444' : 'rgba(255,255,255,0.2)',
                background: isError ? 'rgba(34,197,94,0.25)' : isSelected && result === 'wrong' ? 'rgba(239,68,68,0.25)' : 'rgba(255,255,255,0.08)',
                color: isError ? '#22c55e' : isSelected && result === 'wrong' ? '#ef4444' : '#ffffff',
                textAlign: 'center', boxShadow: isError ? '0 0 16px rgba(34,197,94,0.4)' : 'none'
              }}>
              {num.toLocaleString()}
              {isError && ' ← Error here!'}
            </button>
          );
        })}
      </div>

      {result === 'correct' && (
        <div style={{ textAlign: 'center', color: '#22c55e', fontSize: 16, fontWeight: 900, marginBottom: 4 }}>
          ✅ You spotted it! Compare adjacent numbers to spot sequence errors. 🎉
        </div>
      )}
      {result === 'wrong' && (
        <div style={{ textAlign: 'center', color: '#ef4444', fontSize: 15, fontWeight: 900, marginBottom: 4 }}>
          Not quite — compare adjacent numbers more carefully! 🔍
        </div>
      )}

      <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
        <button className="btn-ghost" onClick={newSeq} style={{ fontWeight: 900, fontSize: 15, padding: '10px 20px' }}>🔄 New Sequence</button>
      </div>
    </div>
  );
}
