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
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      <div style={{ textAlign: 'center', marginBottom: 2 }}>
        <span style={{ fontFamily: "var(--font-head)", fontSize: 20, fontWeight: 900, color: '#ffd000' }}>
          🔢 Place Value Chart Builder ({solvedCount + 1}/3)
        </span>
        <p style={{ fontSize: 14, color: '#ffffff', fontWeight: 800, marginTop: 4 }}>
          <strong style={{ color: '#00f2fe' }}>INSTRUCTION:</strong> Use the steppers (+) and (−) to build the target number in the chart!
        </p>
      </div>

      {/* Target */}
      <div style={{ textAlign: 'center', marginBottom: 8 }}>
        <div style={{ fontSize: 13, color: '#ffd000', fontWeight: 900, textTransform: 'uppercase', letterSpacing: 1 }}>
          TARGET NUMBER:
        </div>
        <div className="edu-number" style={{
          fontSize: 52, color: '#ffd000',
          textShadow: '0 0 24px rgba(255,208,0,0.5)',
          lineHeight: 1
        }}>
          {target.toLocaleString()}
        </div>
      </div>

      {/* Chart */}
      <div style={{ display: 'flex', gap: 8, justifyContent: 'center', marginBottom: 8 }}>
        {KEYS.map((key, i) => (
          <div key={key} style={{
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4,
            background: cols[key] === digits[i] ? 'rgba(34,197,94,0.22)' : 'rgba(255,255,255,0.07)',
            border: `2.5px solid ${cols[key] === digits[i] ? '#22c55e' : 'rgba(255,255,255,0.2)'}`,
            borderRadius: 14, padding: '8px 10px', minWidth: 72, transition: 'all .3s',
            boxShadow: cols[key] === digits[i] ? '0 0 16px rgba(34,197,94,0.35)' : 'none',
          }}>
            <span style={{ fontSize: 11, fontWeight: 900, color: '#ffd000', textAlign: 'center', textTransform: 'uppercase' }}>
              {LABELS[i]}
            </span>
            <span className="edu-number" style={{
              fontSize: 38, fontWeight: 900,
              color: cols[key] === digits[i] ? '#22c55e' : '#ffffff'
            }}>{cols[key]}</span>
            <div style={{ display: 'flex', gap: 4 }}>
              <button onClick={() => setCols(c => ({ ...c, [key]: Math.min(9, c[key] + 1) }))}
                style={{
                  width: 30, height: 30, borderRadius: 8, border: 'none', background: '#ffd000',
                  color: '#0f0a2e', fontSize: 18, fontWeight: 900, cursor: 'pointer'
                }}>+</button>
              <button onClick={() => setCols(c => ({ ...c, [key]: Math.max(0, c[key] - 1) }))}
                style={{
                  width: 30, height: 30, borderRadius: 8, border: 'none', background: 'rgba(255,255,255,0.18)',
                  color: '#fff', fontSize: 18, fontWeight: 900, cursor: 'pointer'
                }}>−</button>
            </div>
          </div>
        ))}
      </div>

      {/* Live readout */}
      <div style={{ textAlign: 'center', marginBottom: 8 }}>
        <span style={{ fontSize: 15, color: '#ffffff', fontWeight: 800 }}>YOUR NUMBER: </span>
        <span className="edu-number" style={{
          fontSize: 32, fontWeight: 900,
          color: built === target ? '#22c55e' : '#ffd000'
        }}>{built.toLocaleString()}</span>
        {built > 0 && <div style={{ fontSize: 13, color: '#c4b5fd', fontWeight: 800, marginTop: 2 }}>{numToWords(built)}</div>}
      </div>

      {checked && !success && (
        <div style={{ textAlign: 'center', color: '#ef4444', fontSize: 15, fontWeight: 900, marginBottom: 4 }}>
          Not quite! Check each place value column again. 🔍
        </div>
      )}
      {success && (
        <div style={{ textAlign: 'center', color: '#22c55e', fontSize: 17, fontWeight: 900, marginBottom: 4 }}>
          ✅ Perfect! {target.toLocaleString()} is built correctly! 🎉
        </div>
      )}

      <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
        <button className="btn-gold" onClick={handleCheck} disabled={success} style={{ fontWeight: 900, fontSize: 17, padding: '12px 28px' }}>
          ✓ Check My Number
        </button>
        <button className="btn-ghost" onClick={newNumber} style={{ fontWeight: 900, fontSize: 15, padding: '10px 20px' }}>
          🔄 New Number
        </button>
      </div>
    </div>
  );
}
