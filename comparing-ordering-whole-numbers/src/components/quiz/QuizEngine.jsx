import React, { useState, useEffect, useCallback } from 'react';
import { calcXP, calcStars } from '../../utils/scoring.js';
import { useAudio } from '../../hooks/useAudio.js';
import QuestionRenderer from './QuestionRenderer.jsx';
import FeedbackOverlay  from '../shared/FeedbackOverlay.jsx';

const WORLDS = [
  '🍎 Apple Orchard','⭐ Sticker Studio','🧸 Toy Town','🐶 Puppy Park',
  '✏️ Pencil Palace','🚀 Group Galaxy','🧺 Basket Bay',
  '🔢 Number Nest','🌈 Rainbow Groups','🏰 Division Castle',
];

export default function QuizEngine({ state, dispatch, onWorldComplete, onAllComplete }) {
  const worldIdx  = state.currentWorld;
  const qPerWorld = 10;
  const worldStart = worldIdx * qPerWorld;
  const worldQs   = state.questionSet.slice(worldStart, worldStart + qPerWorld);
  const [qIdx, setQIdx]       = useState(0);
  const [hintsUsed, setHintsUsed] = useState(0);
  const [showHint, setShowHint]   = useState(0); // 0=none,1=hint1,2=hint2
  const [feedback, setFeedback]   = useState(null); // { isCorrect, explanation, xpGained }
  const [worldCorrect, setWorldCorrect] = useState(0);
  const [streak, setStreak]   = useState(0);
  const { play, stop } = useAudio(state.audioEnabled);

  const question = worldQs[qIdx];

  // Play question narration
  useEffect(() => {
    if (!question) return;
    stop();
    const seg = [{ text: question.questionText, style:'question' }];
    play(seg);
    return () => stop();
  }, [qIdx, worldIdx, state.audioEnabled]);

  const handleAnswer = useCallback((answer) => {
    if (feedback) return;
    const correct = String(answer) === String(question.correctAnswer) ||
      (Array.isArray(question.correctAnswer) && JSON.stringify(answer) === JSON.stringify(question.correctAnswer));

    const xp = calcXP(1, hintsUsed, streak);

    if (correct) {
      const newStreak = streak + 1;
      setStreak(newStreak);
      setWorldCorrect(c => c+1);
      const exp = question.explanation;
      setFeedback({ isCorrect:true, explanation:exp, xpGained:xp });
      dispatch({ type:'ANSWER_CORRECT' });
      stop();
      play([{ text:'Amazing! You compared it perfectly!', style:'celebration' }]);
    } else {
      setStreak(0);
      setFeedback({ isCorrect:false, explanation: question.explanation, xpGained:0 });
      dispatch({ type:'ANSWER_INCORRECT' });
      stop();
      play([{ text:"Let's look at the place-value chart again!", style:'encouragement' }]);
    }
  }, [question, hintsUsed, streak, feedback, dispatch, play, stop]);

  const handleFeedbackDone = () => {
    setFeedback(null);
    setHintsUsed(0);
    setShowHint(0);

    if (qIdx + 1 >= qPerWorld) {
      // World complete, dispatch final score to save it in worldScores
      dispatch({ type: 'COMPLETE_WORLD', payload: { worldIdx, score: worldCorrect } });
      onWorldComplete();
      return;
    }
    setQIdx(i => i+1);
  };

  if (!question) return <div style={{ color:'#fff', textAlign:'center', padding:40 }}>Loading...</div>;

  const qNum = qIdx + 1;
  const progress = qNum / qPerWorld;

  return (
    <div style={{ maxWidth:680, width:'100%', display:'flex', flexDirection:'column', gap:10 }}>
      {/* World badge */}
      <div style={{ textAlign:'center' }}>
        <span style={{
          background:'rgba(124,58,237,0.3)', border:'1.5px solid rgba(124,58,237,0.5)',
          borderRadius:20, padding:'5px 18px', fontSize:14, fontWeight:800, color:'#c4b5fd',
        }}>{WORLDS[worldIdx]}</span>
      </div>

      {/* Stats row */}
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', padding:'8px 4px' }}>
        <div style={{ fontSize:16, fontWeight:800, color:'#f5a623' }}>
          Score: {worldCorrect} / 10
        </div>
        <div style={{ fontSize:16, fontWeight:800, color:'#ffc107' }}>
          🔥 {streak > 0 ? `${streak}x Streak` : '1x Streak'}
        </div>
      </div>

      {/* Progress bar */}
      <div style={{ background:'rgba(255,255,255,0.1)', borderRadius:8, height:8, overflow:'hidden' }}>
        <div style={{ height:'100%', width:`${progress*100}%`, background:'#f5a623',
          borderRadius:8, transition:'width .4s ease' }} />
      </div>
      <div style={{ display:'flex', justifyContent:'space-between', fontSize:12, color:'rgba(255,255,255,0.5)', fontWeight:700 }}>
        <span>Question {qNum}/{qPerWorld}</span>
        <span>{Math.round(progress*100)}%</span>
      </div>

      {/* Question card */}
      <div className="card" style={{ padding:'20px 24px' }}>
        <QuestionRenderer
          key={question.id}
          question={question}
          showHint={showHint}
          onAnswer={handleAnswer}
          disabled={!!feedback}
        />
        {/* Hints */}
        <div style={{ display:'flex', gap:8, marginTop:14, justifyContent:'center' }}>
          {showHint < 1 && (
            <button className="btn-ghost" style={{ fontSize:13, padding:'7px 16px' }}
              onClick={() => {
                setShowHint(1); setHintsUsed(h=>h+1);
                stop(); play([{ text: question.hint1, style:'encouragement' }]);
              }}>
              💡 Hint 1
            </button>
          )}
          {showHint === 1 && (
            <button className="btn-ghost" style={{ fontSize:13, padding:'7px 16px' }}
              onClick={() => {
                setShowHint(2); setHintsUsed(h=>h+1);
                stop(); play([{ text: question.hint2, style:'thinking' }]);
              }}>
              💡 Hint 2
            </button>
          )}
        </div>
        {showHint >= 1 && (
          <div style={{
            marginTop:10, background:'rgba(245,166,35,0.12)', border:'1.5px solid rgba(245,166,35,0.3)',
            borderRadius:10, padding:'10px 14px', fontSize:13, color:'#f5a623', fontWeight:700,
          }}>
            💡 {showHint===1 ? question.hint1 : question.hint2}
          </div>
        )}
      </div>

      {/* Back to map */}
      <div style={{ textAlign:'center' }}>
        <button className="btn-ghost" style={{ fontSize:13, padding:'7px 16px' }} onClick={onWorldComplete}>
          ← Back to World Map
        </button>
      </div>

      {/* Feedback overlay */}
      {feedback && (
        <FeedbackOverlay
          isCorrect={feedback.isCorrect}
          explanation={feedback.explanation}
          xpGained={feedback.xpGained}
          onDone={handleFeedbackDone}
        />
      )}
    </div>
  );
}
