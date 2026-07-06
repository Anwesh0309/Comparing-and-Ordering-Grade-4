import React from 'react';

const LABELS = ['Ten Thousands', 'Thousands', 'Hundreds', 'Tens', 'Ones'];
const SHORT   = ['TTh', 'Th', 'H', 'T', 'O'];

export default function PlaceValueChart({ number, highlightPlace, missingPlace, animated, secondNumber }) {
  const digits  = number  != null ? String(Math.abs(Math.floor(number))).padStart(5,'0').split('').map(Number) : null;
  const digits2 = secondNumber != null ? String(Math.abs(Math.floor(secondNumber))).padStart(5,'0').split('').map(Number) : null;

  return (
    <div style={{ overflowX:'auto' }}>
      <table style={{ borderCollapse:'separate', borderSpacing:4, tableLayout:'fixed', minWidth:320 }}>
        <thead>
          <tr>
            {LABELS.map((lbl, i) => (
              <th key={lbl} style={{
                background: highlightPlace === i ? 'rgba(245,166,35,0.25)' : 'rgba(255,255,255,0.08)',
                color: highlightPlace === i ? '#f5a623' : 'rgba(255,255,255,0.7)',
                borderRadius:8, padding:'6px 8px', fontSize:11, fontWeight:800,
                textAlign:'center', border:'1.5px solid',
                borderColor: highlightPlace === i ? '#f5a623' : 'rgba(255,255,255,0.12)',
                boxShadow: highlightPlace === i ? '0 0 12px rgba(245,166,35,0.3)' : 'none',
                transition:'all .3s', minWidth:58,
              }}>
                <span style={{display:'block'}}>{lbl}</span>
                <span style={{fontSize:9, opacity:.7}}>{SHORT[i]}</span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {digits && (
            <tr>
              {digits.map((d, i) => (
                <td key={i} style={{
                  background: highlightPlace === i ? 'rgba(245,166,35,0.18)' : 'rgba(255,255,255,0.05)',
                  borderRadius:8, textAlign:'center', padding:'12px 8px',
                  border:'1.5px solid', borderColor: highlightPlace === i ? '#f5a623' : 'rgba(255,255,255,0.1)',
                  animation: animated && highlightPlace === i ? 'pulseGlow 1.5s ease infinite' : 'none',
                }}>
                  <span style={{
                    fontSize: 32, fontWeight:900, fontFamily:"'Fredoka One', cursive",
                    color: missingPlace === i ? 'rgba(255,255,255,0.3)' : (highlightPlace === i ? '#f5a623' : '#fff'),
                  }}>
                    {missingPlace === i ? '?' : d}
                  </span>
                </td>
              ))}
            </tr>
          )}
          {digits2 && (
            <tr>
              {digits2.map((d, i) => (
                <td key={i} style={{
                  background:'rgba(124,58,237,0.18)', borderRadius:8, textAlign:'center', padding:'12px 8px',
                  border:'1.5px solid rgba(124,58,237,0.35)',
                }}>
                  <span style={{ fontSize:32, fontWeight:900, fontFamily:"'Fredoka One', cursive", color:'#c4b5fd' }}>
                    {d}
                  </span>
                </td>
              ))}
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
