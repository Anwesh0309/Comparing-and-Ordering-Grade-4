import React from 'react';
// Panel 3: Column-by-column comparison with highlight on Tens
export default function StoryPanel3() {
  const cols = ['TTh','Th','H','T','O'];
  const a = [3,4,2,1,5];
  const b = [3,4,2,5,1];
  const statuses = ['tie','tie','tie','diff','after'];
  const statusColor = { tie:'#22c55e', diff:'#f5a623', after:'rgba(255,255,255,0.3)' };
  return (
    <svg viewBox="0 0 300 240" xmlns="http://www.w3.org/2000/svg" style={{width:'100%',height:'100%'}}>
      <rect width="300" height="240" fill="#1a1235"/>
      <text x="150" y="18" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#f5a623">COMPARING COLUMN BY COLUMN</text>
      {cols.map((c,i)=>{
        const s = statuses[i];
        const col = statusColor[s];
        const isKey = s === 'diff';
        return (
          <g key={c}>
            <rect x={10+i*56} y="25" width="48" height="170" fill={isKey?'rgba(245,166,35,0.12)':'rgba(255,255,255,0.03)'} rx="8"
              stroke={isKey?'#f5a623':'rgba(255,255,255,0.08)'} strokeWidth={isKey?2:1}/>
            <text x={34+i*56} y="42" textAnchor="middle" fontSize="9" fontWeight="bold" fill="rgba(255,255,255,0.6)">{c}</text>
            {/* A digit */}
            <text x={34+i*56} y="82" textAnchor="middle" fontSize="32" fontWeight="bold"
              fill={isKey?'#f5a623':'rgba(255,255,255,0.7)'} fontFamily="Fredoka One,cursive">{a[i]}</text>
            {/* Status icon */}
            <text x={34+i*56} y="108" textAnchor="middle" fontSize="13" fill={col}>
              {s==='tie'?'=':(s==='diff'?'<':'—')}
            </text>
            {/* B digit */}
            <text x={34+i*56} y="142" textAnchor="middle" fontSize="32" fontWeight="bold"
              fill={isKey?'#c4b5fd':'rgba(255,255,255,0.7)'} fontFamily="Fredoka One,cursive">{b[i]}</text>
            {/* Status label */}
            <text x={34+i*56} y="162" textAnchor="middle" fontSize="8" fill={col} fontWeight="bold">
              {s==='tie'?'TIE':(s==='diff'?'DIFF!':'—')}
            </text>
          </g>
        );
      })}
      {/* Row labels */}
      <text x="5" y="82"  fontSize="8" fill="rgba(231,76,60,0.8)" fontWeight="bold">A</text>
      <text x="5" y="142" fontSize="8" fill="rgba(52,152,219,0.8)" fontWeight="bold">B</text>
      {/* Result banner */}
      <rect x="10" y="198" width="280" height="32" fill="rgba(245,166,35,0.2)" rx="10" stroke="#f5a623" strokeWidth="1.5"/>
      <text x="150" y="219" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#f5a623">
        34,251 &gt; 34,215 — Tens column decides!
      </text>
    </svg>
  );
}
