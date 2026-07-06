import React from 'react';

const MOOD_EMOJI = { idle:'🐻', happy:'🐻', thinking:'🤔', celebrating:'🎉', curious:'🧐' };

export default function Mascot({ mood = 'idle', message, size = 52 }) {
  return (
    <div className="mascot-wrap">
      <div className="mascot-avatar" style={{ width: size, height: size, fontSize: size * 0.55 }}
           aria-label={`Mascot: ${mood}`}>
        {MOOD_EMOJI[mood] || '🐻'}
      </div>
      {message && <div className="mascot-bubble">{message}</div>}
    </div>
  );
}
