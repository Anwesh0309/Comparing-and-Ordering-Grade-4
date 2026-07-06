import React, { useState } from 'react';
import { shuffleArray } from '../../utils/shuffle.js';

// MCQ button grid (2x2)
function MCQGrid({ options, onSelect, disabled, correctAnswer, revealed }) {
  const [selected, setSelected] = useState(null);
  const handle = (opt) => {
    if (disabled || selected !== null) return;
    setSelected(opt);
    onSelect(opt);
  };
  const colors = ['rgba(255,255,255,0.08)','rgba(255,255,255,0.08)','rgba(255,255,255,0.08)','rgba(255,255,255,0.08)'];
  return (
    <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:12, marginTop:16 }}>
      {options.map((opt, i) => {
        const isSelected = String(selected) === String(opt);
        const isCorrect  = revealed && String(opt) === String(correctAnswer);
        return (
          <button key={i} onClick={() => handle(opt)}
            style={{
              padding:'18px 12px', borderRadius:14, border:'2px solid',
              borderColor: isCorrect ? '#22c55e' : isSelected ? '#ef4444' : 'rgba(255,255,255,0.15)',
              background: isCorrect ? 'rgba(34,197,94,0.15)' : isSelected ? 'rgba(239,68,68,0.1)' : 'rgba(255,255,255,0.06)',
              color:'#fff', fontFamily:"'Fredoka One',cursive", fontSize:'clamp(18px,2.5vw,26px)',
              fontWeight:400, cursor: disabled ? 'not-allowed' : 'pointer',
              transition:'all .15s', minHeight:64,
            }}>
            {Array.isArray(opt) ? opt.map(n => Number(n).toLocaleString()).join(' → ') : (typeof opt === 'number' ? opt.toLocaleString() : opt)}
          </button>
        );
      })}
    </div>
  );
}

// Order drag question — click to reorder
function OrderQuestion({ question, onAnswer, disabled }) {
  const [order, setOrder] = useState(() => shuffleArray([...question.numberSet]));
  const [submitted, setSubmitted] = useState(false);

  const move = (fromIdx, direction) => {
    if (submitted) return;
    const arr = [...order];
    const toIdx = fromIdx + direction;
    if (toIdx < 0 || toIdx >= arr.length) return;
    [arr[fromIdx], arr[toIdx]] = [arr[toIdx], arr[fromIdx]];
    setOrder(arr);
  };

  const submit = () => {
    setSubmitted(true);
    onAnswer(order);
  };

  return (
    <div>
      <p style={{ fontSize:16, fontWeight:800, color:'#fff', textAlign:'center', marginBottom:12 }}>
        {question.questionText}
      </p>
      <div style={{ display:'flex', flexDirection:'column', gap:8, marginBottom:14 }}>
        {order.map((n, i) => (
          <div key={n} style={{ display:'flex', gap:6, alignItems:'center' }}>
            <span style={{ width:20, textAlign:'right', fontSize:12, color:'rgba(255,255,255,0.4)' }}>{i+1}.</span>
            <div style={{ flex:1, background:'rgba(255,255,255,0.07)', border:'1.5px solid rgba(255,255,255,0.15)',
              borderRadius:10, padding:'10px 16px', fontFamily:"'Fredoka One',cursive", fontSize:22, color:'#fff', textAlign:'center' }}>
              {n.toLocaleString()}
            </div>
            <div style={{ display:'flex', gap:3 }}>
              <button onClick={() => move(i,-1)} disabled={i===0||submitted}
                style={{ width:28,height:28,borderRadius:6,border:'none',
                  background:'rgba(245,166,35,0.2)',color:'#f5a623',cursor:'pointer',fontSize:14 }}>↑</button>
              <button onClick={() => move(i,1)} disabled={i===order.length-1||submitted}
                style={{ width:28,height:28,borderRadius:6,border:'none',
                  background:'rgba(245,166,35,0.2)',color:'#f5a623',cursor:'pointer',fontSize:14 }}>↓</button>
            </div>
          </div>
        ))}
      </div>
      {!submitted && (
        <div style={{ textAlign:'center' }}>
          <button className="btn-gold" onClick={submit}>✓ Submit Order</button>
        </div>
      )}
    </div>
  );
}

export default function QuestionRenderer({ question, onAnswer, disabled, showHint }) {
  if (!question) return null;

  const type = question.type;

  // Ordering types
  if (type === 'order_ascending' || type === 'order_descending') {
    return <OrderQuestion question={question} onAnswer={onAnswer} disabled={disabled} />;
  }

  // All other types: MCQ
  const questionText = question.questionText;
  
  let rawOptions = question.options || [];
  if (type === 'spot_error' && question.numberSet) {
    rawOptions = question.numberSet;
  } else if (type === 'compare_symbol') {
    rawOptions = ['>', '<', '=', '≠'];
  } else if (type === 'true_false') {
    rawOptions = ['True', 'False', 'Both', 'Neither'];
  }

  // For number types, format options
  const displayOptions = rawOptions.map(o => {
    if (typeof o === 'number') return o;
    return o;
  });

  return (
    <div>
      <p style={{
        fontSize:'clamp(15px,2vw,20px)', fontWeight:800, color:'#fff',
        textAlign:'center', lineHeight:1.45, marginBottom:8,
      }}>
        {questionText}
      </p>

      {/* Show number set for spot_error */}
      {type === 'spot_error' && question.numberSet && (
        <div style={{ textAlign:'center', marginBottom:8 }}>
          <span style={{ fontSize:14, color:'rgba(255,255,255,0.6)', fontWeight:700 }}>
            {question.order === 'ascending' ? '↑ Ascending' : '↓ Descending'}: &nbsp;
          </span>
          {question.numberSet.map((n,i) => (
            <span key={i} style={{ fontSize:16, fontWeight:800, color:'#f5a623', margin:'0 4px' }}>
              {n.toLocaleString()}{i < question.numberSet.length-1 ? ' →' : ''}
            </span>
          ))}
        </div>
      )}

      {/* Show numbers big for compare_symbol */}
      {type === 'compare_symbol' && (
        <div style={{ display:'flex', gap:16, justifyContent:'center', alignItems:'center', margin:'10px 0' }}>
          <span style={{ fontFamily:"'Fredoka One',cursive", fontSize:40, color:'#f5a623' }}>
            {question.numberA.toLocaleString()}
          </span>
          <span style={{ fontFamily:"'Fredoka One',cursive", fontSize:32, color:'rgba(255,255,255,0.4)' }}>___</span>
          <span style={{ fontFamily:"'Fredoka One',cursive", fontSize:40, color:'#c4b5fd' }}>
            {question.numberB.toLocaleString()}
          </span>
        </div>
      )}

      <MCQGrid options={displayOptions} onSelect={onAnswer} disabled={disabled}
        correctAnswer={question.correctAnswer} revealed={disabled} />
    </div>
  );
}
