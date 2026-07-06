import React, { useState } from 'react';
import WorldMap   from '../gamification/WorldMap.jsx';
import QuizEngine from '../quiz/QuizEngine.jsx';

export default function PlayPhase({ state, dispatch, onComplete }) {
  const [view, setView] = useState('map'); // 'map' | 'quiz'

  if (view === 'map') {
    return (
      <WorldMap
        worldScores={state.worldScores}
        currentWorld={state.currentWorld}
        onSelectWorld={(w) => {
          dispatch({ type:'SELECT_WORLD', payload:w });
          setView('quiz');
        }}
        onComplete={onComplete}
      />
    );
  }

  return (
    <QuizEngine
      state={state}
      dispatch={dispatch}
      onWorldComplete={() => setView('map')}
      onAllComplete={onComplete}
    />
  );
}
