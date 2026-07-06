import React from 'react';
// Panel 2: Place-value chart with two numbers
export default function StoryPanel2() {
  const cols = ['TTh','Th','H','T','O'];
  const a = [3,4,2,1,5];
  const b = [3,4,2,5,1];
  const colors = ['#9b59b6','#3498db','#2ecc71','#e67e22','#e74c3c'];
  return (
    <svg viewBox="0 0 300 240" xmlns="http://www.w3.org/2000/svg" style={{width:'100%',height:'100%'}}>
      <rect width="300" height="240" fill="#1a1235"/>
      {/* Title */}
      <text x="150" y="22" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#f5a623">PLACE VALUE CHART</text>
      {/* Column headers */}
      {cols.map((c,i)=>(
        <g key={c}>
          <rect x={10+i*57} y="30" width="50" height="28" fill={colors[i]} rx="6" opacity="0.85"/>
          <text x={35+i*57} y="48" textAnchor="middle" fontSize="10" fontWeight="bold" fill="white">{c}</text>
        </g>
      ))}
      {/* Divider line */}
      <line x1="8" y1="60" x2="292" y2="60" stroke="rgba(255,255,255,0.2)" strokeWidth="1"/>
      {/* Label A */}
      <text x="5" y="98" fontSize="9" fill="#e74c3c" fontWeight="bold">A:</text>
      {a.map((d,i)=>(
        <g key={i}>
          <rect x={10+i*57} y="68" width="50" height="44" fill="rgba(231,76,60,0.15)" rx="6" stroke="#e74c3c" strokeWidth="1.5"/>
          <text x={35+i*57} y="98" textAnchor="middle" fontSize="28" fontWeight="bold" fill="#e74c3c" fontFamily="Fredoka One,cursive">{d}</text>
        </g>
      ))}
      {/* Label B */}
      <text x="5" y="155" fontSize="9" fill="#3498db" fontWeight="bold">B:</text>
      {b.map((d,i)=>(
        <g key={i}>
          <rect x={10+i*57} y="125" width="50" height="44" fill="rgba(52,152,219,0.15)" rx="6" stroke="#3498db" strokeWidth="1.5"/>
          <text x={35+i*57} y="155" textAnchor="middle" fontSize="28" fontWeight="bold" fill="#3498db" fontFamily="Fredoka One,cursive">{d}</text>
        </g>
      ))}
      {/* Numbers displayed */}
      <rect x="15" y="180" width="120" height="30" fill="rgba(231,76,60,0.2)" rx="8" stroke="#e74c3c" strokeWidth="1"/>
      <text x="75" y="200" textAnchor="middle" fontSize="16" fontWeight="bold" fill="#e74c3c">34,215</text>
      <rect x="165" y="180" width="120" height="30" fill="rgba(52,152,219,0.2)" rx="8" stroke="#3498db" strokeWidth="1"/>
      <text x="225" y="200" textAnchor="middle" fontSize="16" fontWeight="bold" fill="#3498db">34,251</text>
      {/* VS */}
      <text x="150" y="200" textAnchor="middle" fontSize="14" fontWeight="bold" fill="#f5a623">vs</text>
      {/* Instruction */}
      <text x="150" y="225" textAnchor="middle" fontSize="10" fill="rgba(255,255,255,0.6)">Compare left to right — column by column</text>
    </svg>
  );
}
