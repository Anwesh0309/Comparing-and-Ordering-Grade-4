import React from 'react';

const NUMS = ['54', '91', '66', '90', '64', '30', '98', '23', '75', '47', '82', '16'];
const POSITIONS = [
  { top:'5%',  left:'3%',  fontSize:'80px', animDelay:'0s',   animDur:'20s' },
  { top:'8%',  left:'15%', fontSize:'120px',animDelay:'2s',   animDur:'18s' },
  { top:'2%',  left:'30%', fontSize:'60px', animDelay:'4s',   animDur:'22s' },
  { top:'10%', left:'50%', fontSize:'90px', animDelay:'1s',   animDur:'19s' },
  { top:'5%',  left:'70%', fontSize:'70px', animDelay:'3s',   animDur:'21s' },
  { top:'6%',  left:'85%', fontSize:'100px',animDelay:'5s',   animDur:'17s' },
  { top:'70%', left:'2%',  fontSize:'90px', animDelay:'2.5s', animDur:'20s' },
  { top:'80%', left:'20%', fontSize:'60px', animDelay:'1.5s', animDur:'23s' },
  { top:'75%', left:'40%', fontSize:'110px',animDelay:'3.5s', animDur:'18s' },
  { top:'72%', left:'60%', fontSize:'75px', animDelay:'0.5s', animDur:'22s' },
  { top:'78%', left:'78%', fontSize:'95px', animDelay:'4.5s', animDur:'19s' },
  { top:'68%', left:'92%', fontSize:'65px', animDelay:'2s',   animDur:'21s' },
];

export default function GhostNumbers() {
  return (
    <div className="ghost-numbers" aria-hidden="true">
      {NUMS.map((n, i) => (
        <span key={i} className="ghost-num" style={{
          ...POSITIONS[i],
          animationDelay: POSITIONS[i].animDelay,
          animationDuration: POSITIONS[i].animDur,
        }}>{n}</span>
      ))}
    </div>
  );
}
