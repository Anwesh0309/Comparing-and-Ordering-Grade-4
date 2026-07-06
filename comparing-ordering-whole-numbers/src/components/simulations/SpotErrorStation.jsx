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
    <div>
      <div style={{ marginBottom:10 }}>
        <span style={{ fontFamily:"'Fredoka One',cursive", fontSize:17, color:'#f5a623' }}>
          🔍 Spot the Ordering Error ({solvedCount + 1}/3)
        </span>
        <p style={{ fontSize:13, color:'rgba(255,255,255,0.65)', marginTop:3 }}>
          This list should be in <strong style={{ color:'#f5a623' }}>{order}</strong> order.
          Tap the number that is in the WRONG position!
        </p>
      </div>

      {/* Sequence */}
      <div style={{ display:'flex', flexDirection:'column', gap:8, marginBottom:16, maxWidth:320, margin:'0 auto 16px' }}>
        {sequence.map((num, i) => {
          const isSelected = selected === i;
          const isError = result === 'correct' && (i === errorIndex || i === errorIndex+1);
          return (
            <button key={i}
              onClick={() => handleTap(i)}
              className={shake && isSelected ? 'animate-shake' : isError ? 'animate-bounceIn' : ''}
              style={{
                padding:'12px 24px', borderRadius:14, fontFamily:"'Fredoka One',cursive",
                fontSize:22, fontWeight:400, cursor:'pointer', transition:'all .2s',
                border: '2px solid',
                borderColor: isError ? '#22c55e' : isSelected && result==='wrong' ? '#ef4444' : 'rgba(255,255,255,0.15)',
                background: isError ? 'rgba(34,197,94,0.2)' : isSelected && result==='wrong' ? 'rgba(239,68,68,0.15)' : 'rgba(255,255,255,0.05)',
                color: isError ? '#22c55e' : isSelected && result==='wrong' ? '#ef4444' : '#fff',
                textAlign:'center',
              }}>
              {num.toLocaleString()}
              {isError && ' ← Error here!'}
            </button>
          );
        })}
      </div>

      {result === 'correct' && (
        <div style={{ textAlign:'center', color:'#22c55e', fontSize:15, fontWeight:800, marginBottom:10 }}>
          ✅ You spotted it! Compare each number to its neighbour to find errors. 🎉
        </div>
      )}
      {result === 'wrong' && (
        <div style={{ textAlign:'center', color:'#ef4444', fontSize:14, fontWeight:700, marginBottom:10 }}>
          Not quite — compare adjacent numbers more carefully! 🔍
        </div>
      )}

      <div style={{ display:'flex', gap:10, justifyContent:'center' }}>
        <button className="btn-ghost" onClick={newSeq}>🔄 New Sequence</button>
      </div>
    </div>
  );
}
