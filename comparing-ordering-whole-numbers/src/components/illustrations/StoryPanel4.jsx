import React from 'react';
// Panel 4: Four schools ordered on podium
export default function StoryPanel4() {
  const schools = [
    { name:'Mapleton', num:'52,340', rank:1, color:'#f5a623', y:100 },
    { name:'Sunridge', num:'52,043', rank:2, color:'#9b59b6', y:120 },
    { name:'Valley Park', num:'51,999', rank:3, color:'#3498db', y:140 },
    { name:'Cliffview', num:'48,920', rank:4, color:'#2ecc71', y:160 },
  ];
  return (
    <svg viewBox="0 0 300 240" xmlns="http://www.w3.org/2000/svg" style={{width:'100%',height:'100%'}}>
      <rect width="300" height="240" fill="#1a1235"/>
      <text x="150" y="18" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#f5a623">ORDERING: Greatest → Smallest</text>
      {/* Trophy */}
      <text x="150" y="52" textAnchor="middle" fontSize="30">🏆</text>
      {/* Schools list */}
      {schools.map((s,i)=>(
        <g key={i}>
          <rect x="30" y={s.y-14} width="240" height="26" fill={`rgba(255,255,255,0.05)`} rx="8"
            stroke={s.color} strokeWidth={i===0?2:1} opacity={1-i*0.1}/>
          <circle cx="50" cy={s.y} r="9" fill={s.color}/>
          <text x="50" cy={s.y} y={s.y+4} textAnchor="middle" fontSize="10" fontWeight="bold" fill="white">{s.rank}</text>
          <text x="68" y={s.y+4} fontSize="11" fontWeight="bold" fill="white">{s.name}</text>
          <rect x="190" y={s.y-10} width="70" height="20" fill={s.color} rx="10" opacity="0.9"/>
          <text x="225" y={s.y+4} textAnchor="middle" fontSize="10" fontWeight="bold" fill="white">{s.num}</text>
          {i < schools.length-1 && (
            <text x="150" y={s.y+21} textAnchor="middle" fontSize="10" fill="rgba(255,255,255,0.3)">▼</text>
          )}
        </g>
      ))}
      {/* Arrow */}
      <text x="15" y="118" fontSize="8" fill="rgba(255,255,255,0.4)" transform="rotate(-90,15,118)">GREATEST</text>
      <text x="15" y="178" fontSize="8" fill="rgba(255,255,255,0.4)" transform="rotate(-90,15,178)">SMALLEST</text>
      {/* Stars */}
      {[30,150,270].map((x,i)=>(
        <text key={i} x={x} y="228" textAnchor="middle" fontSize="14">⭐</text>
      ))}
    </svg>
  );
}
