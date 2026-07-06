import React, { useState } from 'react';
import { useAudio } from '../../hooks/useAudio.js';
import { simulateNarrations } from '../../utils/narration.js';

const TARGETS = [68204, 35721, 90050, 47369, 12345, 80001];
const LABELS  = ['Ten Thousands','Thousands','Hundreds','Tens','Ones'];
const KEYS    = ['tenThousands','thousands','hundreds','tens','ones'];

function numToWords(n) {
  if (n === 0) return 'zero';
  const parts = [];
  const tt = Math.floor(n/10000); if(tt) parts.push(`${tt} ten-thousand${tt>1?'s':''}`);
  const th = Math.floor((n%10000)/1000); if(th) parts.push(`${th} thousand${th>1?'s':''}`);
  const h  = Math.floor((n%1000)/100);   if(h)  parts.push(`${h} hundred${h>1?'s':''}`);
  const t  = Math.floor((n%100)/10);     if(t)  parts.push(`${t} ten${t>1?'s':''}`);
  const o  = n%10;                       if(o)  parts.push(`${o}`);
  return parts.join(', ');
}

export default function PlaceValueStation({ state, onComplete }) {
  const [targetIdx, setTargetIdx] = useState(0);
  const [cols, setCols] = useState({ tenThousands:0, thousands:0, hundreds:0, tens:0, ones:0 });
  const [checked, setChecked] = useState(false);
  const [success, setSuccess] = useState(false);
  const [solvedCount, setSolvedCount] = useState(0);
  const { play } = useAudio(state.audioEnabled);

  const target = TARGETS[targetIdx % TARGETS.length];
  const digits = String(target).padStart(5,'0').split('').map(Number);
  const built  = cols.tenThousands*10000 + cols.thousands*1000 + cols.hundreds*100 + cols.tens*10 + cols.ones;

  const handleCheck = () => {
    setChecked(true);
    if (built === target) {
      setSuccess(true);
      const nextCount = solvedCount + 1;
      setSolvedCount(nextCount);
      if (nextCount >= 3) {
        setTimeout(onComplete, 1200);
      } else {
        setTimeout(() => {
          setTargetIdx(i => i+1);
          setCols({ tenThousands:0, thousands:0, hundreds:0, tens:0, ones:0 });
          setChecked(false);
          setSuccess(false);
        }, 1200);
      }
    }
  };

  const newNumber = () => {
    setTargetIdx(i => i+1);
    setCols({ tenThousands:0, thousands:0, hundreds:0, tens:0, ones:0 });
    setChecked(false); setSuccess(false);
  };

  return (
    <div>
      <div style={{ marginBottom:10 }}>
        <span style={{ fontFamily:"'Fredoka One',cursive", fontSize:17, color:'#f5a623' }}>
          🔢 Place Value Chart Builder ({solvedCount + 1}/3)
        </span>
        <p style={{ fontSize:13, color:'rgba(255,255,255,0.65)', marginTop:3 }}>
          Use the steppers to build the target number in the chart!
        </p>
      </div>

      {/* Target */}
      <div style={{ textAlign:'center', marginBottom:16 }}>
        <div style={{ fontSize:13, color:'rgba(255,255,255,0.5)', fontWeight:700 }}>Build this number:</div>
        <div style={{ fontFamily:"'Fredoka One',cursive", fontSize:48, color:'#f5a623',
          textShadow:'0 0 20px rgba(245,166,35,0.4)' }}>
          {target.toLocaleString()}
        </div>
      </div>

      {/* Chart */}
      <div style={{ display:'flex', gap:6, justifyContent:'center', marginBottom:16, flexWrap:'wrap' }}>
        {KEYS.map((key,i) => (
          <div key={key} style={{
            display:'flex', flexDirection:'column', alignItems:'center', gap:6,
            background: cols[key]===digits[i] ? 'rgba(34,197,94,0.12)' : 'rgba(255,255,255,0.05)',
            border: `2px solid ${cols[key]===digits[i] ? '#22c55e' : 'rgba(255,255,255,0.12)'}`,
            borderRadius:12, padding:'10px 12px', minWidth:70, transition:'all .3s',
          }}>
            <span style={{ fontSize:10, fontWeight:800, color:'rgba(255,255,255,0.55)', textAlign:'center' }}>{LABELS[i]}</span>
            <span style={{ fontFamily:"'Fredoka One',cursive", fontSize:36, fontWeight:400,
              color: cols[key]===digits[i] ? '#22c55e' : '#fff' }}>{cols[key]}</span>
            <div style={{ display:'flex', gap:4 }}>
              <button onClick={() => setCols(c=>({...c,[key]:Math.min(9,c[key]+1)}))}
                style={{ width:28,height:28,borderRadius:6,border:'none',background:'rgba(245,166,35,0.3)',
                  color:'#f5a623',fontSize:16,fontWeight:900,cursor:'pointer' }}>+</button>
              <button onClick={() => setCols(c=>({...c,[key]:Math.max(0,c[key]-1)}))}
                style={{ width:28,height:28,borderRadius:6,border:'none',background:'rgba(255,255,255,0.08)',
                  color:'#fff',fontSize:16,fontWeight:900,cursor:'pointer' }}>−</button>
            </div>
          </div>
        ))}
      </div>

      {/* Live readout */}
      <div style={{ textAlign:'center', marginBottom:12 }}>
        <span style={{ fontSize:13, color:'rgba(255,255,255,0.5)' }}>Your number: </span>
        <span style={{ fontFamily:"'Fredoka One',cursive", fontSize:28,
          color: built===target ? '#22c55e' : '#fff' }}>{built.toLocaleString()}</span>
        {built > 0 && <div style={{ fontSize:12, color:'rgba(255,255,255,0.4)', marginTop:4 }}>{numToWords(built)}</div>}
      </div>

      {checked && !success && (
        <div style={{ textAlign:'center', color:'#ef4444', fontSize:14, fontWeight:700, marginBottom:8 }}>
          Not quite! Check each column again. 🔍
        </div>
      )}
      {success && (
        <div style={{ textAlign:'center', color:'#22c55e', fontSize:16, fontWeight:800, marginBottom:8 }}>
          ✅ Perfect! {target.toLocaleString()} is correct! 🎉
        </div>
      )}

      <div style={{ display:'flex', gap:10, justifyContent:'center' }}>
        <button className="btn-gold" onClick={handleCheck} disabled={success}>✓ Check My Number</button>
        <button className="btn-ghost" onClick={newNumber}>🔄 New Number</button>
      </div>
    </div>
  );
}
