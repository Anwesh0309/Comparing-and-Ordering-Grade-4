import React, { useEffect } from 'react';

export default function FeedbackOverlay({ isCorrect, explanation, onDone }) {
  // Auto-dismiss after 1 second as requested
  useEffect(() => {
    const t = setTimeout(onDone, 1000);
    return () => clearTimeout(t);
  }, [onDone]);

  return (
    <div style={{
      position:'fixed', inset:0, zIndex:200,
      display:'flex', alignItems:'center', justifyContent:'center',
      background:'rgba(10, 8, 30, 0.65)', backdropFilter:'blur(8px)',
      pointerEvents:'none',
    }}>
      <div className="animate-bounceIn" style={{
        background: isCorrect ? '#4caf50' : '#d32f2f',
        borderRadius: 24, padding: '36px 32px', textAlign: 'center', 
        maxWidth: 380, width: '90%',
        boxShadow: '0 16px 48px rgba(0,0,0,0.4)',
        border: 'none',
      }}>
        {/* Emoji Icon */}
        <div style={{ fontSize: 64, marginBottom: 16, display: 'flex', justifyContent: 'center' }}>
          {isCorrect ? '🎉' : '😢'}
        </div>

        {/* Title */}
        <div style={{ 
          fontSize: 26, fontWeight: 800, color: '#ffffff', marginBottom: 12,
          fontFamily: "'Fredoka One', cursive" 
        }}>
          {isCorrect ? 'Correct! 🎉' : 'Not quite!'}
        </div>

        {/* Explanation / Detail */}
        {explanation && (
          <div style={{ 
            fontSize: 15, color: '#ffffff', lineHeight: 1.6, 
            fontWeight: 600, padding: '0 8px' 
          }}>
            {explanation}
          </div>
        )}
      </div>
    </div>
  );
}
