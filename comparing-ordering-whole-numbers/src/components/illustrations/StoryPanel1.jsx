import React from 'react';
// Panel 1: Two schools with students at Sports Day
export default function StoryPanel1() {
  return (
    <svg viewBox="0 0 300 240" xmlns="http://www.w3.org/2000/svg" style={{width:'100%',height:'100%'}}>
      {/* Sky */}
      <rect width="300" height="240" fill="#87CEEB"/>
      <rect y="160" width="300" height="80" fill="#4a7c59"/>
      {/* Clouds */}
      <ellipse cx="60" cy="40" rx="30" ry="18" fill="white" opacity="0.9"/>
      <ellipse cx="80" cy="32" rx="22" ry="14" fill="white" opacity="0.9"/>
      <ellipse cx="220" cy="50" rx="28" ry="16" fill="white" opacity="0.9"/>
      <ellipse cx="240" cy="42" rx="20" ry="12" fill="white" opacity="0.9"/>
      {/* School A - left */}
      <rect x="20" y="90" width="100" height="80" fill="#e8d5a3" rx="4"/>
      <rect x="20" y="75" width="100" height="20" fill="#c0392b" rx="4"/>
      <rect x="55" y="130" width="30" height="40" fill="#8B4513"/>
      <rect x="60" y="90" width="20" height="25" fill="#87CEEB" rx="2"/>
      <rect x="85" y="90" width="20" height="25" fill="#87CEEB" rx="2"/>
      <text x="70" y="70" textAnchor="middle" fontSize="8" fontWeight="bold" fill="white">RIVERSIDE</text>
      <text x="70" y="80" textAnchor="middle" fontSize="7" fill="white">ACADEMY</text>
      {/* Flag A */}
      <line x1="70" y1="60" x2="70" y2="35" stroke="#555" strokeWidth="1.5"/>
      <polygon points="70,35 85,42 70,49" fill="#e74c3c"/>
      {/* School B - right */}
      <rect x="180" y="90" width="100" height="80" fill="#d5e8d4" rx="4"/>
      <rect x="180" y="75" width="100" height="20" fill="#2980b9" rx="4"/>
      <rect x="215" y="130" width="30" height="40" fill="#8B4513"/>
      <rect x="220" y="90" width="20" height="25" fill="#87CEEB" rx="2"/>
      <rect x="245" y="90" width="20" height="25" fill="#87CEEB" rx="2"/>
      <text x="230" y="70" textAnchor="middle" fontSize="8" fontWeight="bold" fill="white">BROOKFIELD</text>
      <text x="230" y="80" textAnchor="middle" fontSize="7" fill="white">SCHOOL</text>
      {/* Flag B */}
      <line x1="230" y1="60" x2="230" y2="35" stroke="#555" strokeWidth="1.5"/>
      <polygon points="230,35 215,42 230,49" fill="#3498db"/>
      {/* Score badges */}
      <rect x="25" y="108" width="90" height="22" fill="#e74c3c" rx="10"/>
      <text x="70" y="123" textAnchor="middle" fontSize="10" fontWeight="bold" fill="white">34,215 students</text>
      <rect x="185" y="108" width="90" height="22" fill="#2980b9" rx="10"/>
      <text x="230" y="123" textAnchor="middle" fontSize="10" fontWeight="bold" fill="white">34,251 students</text>
      {/* Students - small figures */}
      {[45,58,71,84,97].map((x,i)=>(
        <g key={i}>
          <circle cx={x} cy="170" r="5" fill="#f5d5b5"/>
          <rect x={x-4} y="175" width="8" height="12" fill={['#e74c3c','#3498db','#2ecc71','#f39c12','#9b59b6'][i]} rx="2"/>
        </g>
      ))}
      {[205,218,231,244,257].map((x,i)=>(
        <g key={i}>
          <circle cx={x} cy="170" r="5" fill="#f5d5b5"/>
          <rect x={x-4} y="175" width="8" height="12" fill={['#3498db','#e74c3c','#f39c12','#2ecc71','#9b59b6'][i]} rx="2"/>
        </g>
      ))}
      {/* VS banner */}
      <rect x="130" y="110" width="40" height="30" fill="#f5a623" rx="8"/>
      <text x="150" y="130" textAnchor="middle" fontSize="14" fontWeight="bold" fill="#1a1235">VS</text>
      {/* Sun */}
      <circle cx="270" cy="25" r="18" fill="#FFD700"/>
      {[0,45,90,135,180,225,270,315].map((a,i)=>(
        <line key={i}
          x1={270+20*Math.cos(a*Math.PI/180)} y1={25+20*Math.sin(a*Math.PI/180)}
          x2={270+26*Math.cos(a*Math.PI/180)} y2={25+26*Math.sin(a*Math.PI/180)}
          stroke="#FFD700" strokeWidth="2.5"/>
      ))}
    </svg>
  );
}
