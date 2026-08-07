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
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginTop: 12 }}>
      {options.map((opt, i) => {
        const isSelected = String(selected) === String(opt);
        const isCorrect  = revealed && String(opt) === String(correctAnswer);
        return (
          <button key={i} onClick={() => handle(opt)}
            style={{
              padding: '14px 10px', borderRadius: 14, border: '2.5px solid',
              borderColor: isCorrect ? '#22c55e' : isSelected ? '#ef4444' : 'rgba(255,255,255,0.25)',
              background: isCorrect ? 'rgba(34,197,94,0.25)' : isSelected ? 'rgba(239,68,68,0.2)' : 'rgba(255,255,255,0.08)',
              color: '#ffffff', fontFamily: "var(--font-head)", fontSize: 'clamp(18px,2.2vw,24px)',
              fontWeight: 900, cursor: disabled ? 'not-allowed' : 'pointer',
              transition: 'all .15s', minHeight: 58, boxShadow: '0 4px 14px rgba(0,0,0,0.35)'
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
      <p style={{ fontSize: 18, fontWeight: 900, color: '#ffffff', textAlign: 'center', marginBottom: 12 }}>
        {question.questionText}
      </p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 12 }}>
        {order.map((n, i) => (
          <div key={n} style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
            <span style={{ width: 24, textAlign: 'right', fontSize: 14, color: '#ffd000', fontWeight: 900 }}>{i+1}.</span>
            <div className="edu-number" style={{ flex: 1, background: 'rgba(255,255,255,0.09)', border: '2px solid rgba(255,255,255,0.2)',
              borderRadius: 10, padding: '8px 14px', fontSize: 22, color: '#ffd000', textAlign: 'center', fontWeight: 900 }}>
              {n.toLocaleString()}
            </div>
            <div style={{ display: 'flex', gap: 4 }}>
              <button onClick={() => move(i,-1)} disabled={i===0||submitted}
                style={{ width: 32, height: 32, borderRadius: 8, border: 'none',
                  background: '#ffd000', color: '#0c0827', cursor: 'pointer', fontSize: 16, fontWeight: 900 }}>↑</button>
              <button onClick={() => move(i,1)} disabled={i===order.length-1||submitted}
                style={{ width: 32, height: 32, borderRadius: 8, border: 'none',
                  background: '#ffd000', color: '#0c0827', cursor: 'pointer', fontSize: 16, fontWeight: 900 }}>↓</button>
            </div>
          </div>
        ))}
      </div>
      {!submitted && (
        <div style={{ textAlign: 'center' }}>
          <button className="btn-gold" onClick={submit} style={{ fontWeight: 900, fontSize: 18, padding: '12px 30px' }}>✓ Submit Order</button>
        </div>
      )}
    </div>
  );
}

export default function QuestionRenderer({ question, onAnswer, disabled, showHint }) {
  if (!question) return null;

  const type = question.type;

  if (type === 'order_ascending' || type === 'order_descending') {
    return <OrderQuestion question={question} onAnswer={onAnswer} disabled={disabled} />;
  }

  const questionText = question.questionText;
  
  let rawOptions = question.options || [];
  if (type === 'spot_error' && question.numberSet) {
    rawOptions = question.numberSet;
  } else if (type === 'compare_symbol') {
    rawOptions = ['>', '<', '=', '≠'];
  } else if (type === 'true_false') {
    rawOptions = ['True', 'False', 'Both', 'Neither'];
  }

  const displayOptions = rawOptions.map(o => {
    if (typeof o === 'number') return o;
    return o;
  });

  return (
    <div>
      <p style={{
        fontSize: 'clamp(17px,2.2vw,22px)', fontWeight: 900, color: '#ffffff',
        textAlign: 'center', lineHeight: 1.4, marginBottom: 8,
      }}>
        {questionText}
      </p>

      {type === 'spot_error' && question.numberSet && (
        <div style={{ textAlign: 'center', marginBottom: 8 }}>
          <span style={{ fontSize: 15, color: '#00f2fe', fontWeight: 900 }}>
            {question.order === 'ascending' ? '↑ ASCENDING ORDER' : '↓ DESCENDING ORDER'}: &nbsp;
          </span>
          {question.numberSet.map((n,i) => (
            <span key={i} className="edu-number" style={{ fontSize: 18, fontWeight: 900, color: '#ffd000', margin: '0 4px' }}>
              {n.toLocaleString()}{i < question.numberSet.length-1 ? ' →' : ''}
            </span>
          ))}
        </div>
      )}

      {type === 'compare_symbol' && (
        <div style={{ display: 'flex', gap: 16, justifyContent: 'center', alignItems: 'center', margin: '8px 0' }}>
          <span className="edu-number" style={{ fontSize: 44, color: '#ffd000', fontWeight: 900 }}>
            {question.numberA.toLocaleString()}
          </span>
          <span className="edu-number" style={{ fontSize: 36, color: 'rgba(255,255,255,0.4)', fontWeight: 900 }}>___</span>
          <span className="edu-number" style={{ fontSize: 44, color: '#00f2fe', fontWeight: 900 }}>
            {question.numberB.toLocaleString()}
          </span>
        </div>
      )}

      <MCQGrid options={displayOptions} onSelect={onAnswer} disabled={disabled}
        correctAnswer={question.correctAnswer} revealed={disabled} />
    </div>
  );
}
