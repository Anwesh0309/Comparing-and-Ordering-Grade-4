import React, { useReducer, useEffect, useCallback } from 'react';
import { generateSessionQuestions } from './utils/shuffle.js';
import { checkBadges } from './utils/badgeEngine.js';
import { calcXP, calcStars } from './utils/scoring.js';
import { stopNarration } from './utils/audio.js';
import { questionBank } from './data/questionBank.js';

import IntroScreen    from './components/IntroScreen.jsx';
import ProgressMap    from './components/ProgressMap.jsx';
import WonderPhase    from './components/phases/WonderPhase.jsx';
import StoryPhase     from './components/phases/StoryPhase.jsx';
import SimulatePhase  from './components/phases/SimulatePhase.jsx';
import PlayPhase      from './components/phases/PlayPhase.jsx';
import ReflectPhase   from './components/phases/ReflectPhase.jsx';
import GhostNumbers   from './components/shared/GhostNumbers.jsx';

const SESSION_KEY = 'intellia_g4_compare_order_v1';

const initialState = {
  phase: 'intro',
  currentSimStation: 0,
  simStationsComplete: [false, false, false, false],
  questionSet: [],
  currentQuestion: 0,
  currentWorld: 0,
  worldScores: Array(10).fill(null),
  hintsUsed: 0,
  attemptCount: 0,
  hearts: 3,
  xp: 0,
  totalStars: 0,
  streak: 0,
  maxStreak: 0,
  badges: [],
  phaseComplete: { wonder: false, story: false, simulate: false, play: false, reflect: false },
  audioEnabled: true,
  newBadge: null,
};

function reducer(state, action) {
  switch (action.type) {
    case 'SET_PHASE': {
      stopNarration();
      return { ...state, phase: action.payload, newBadge: null };
    }
    case 'LOAD_QUESTIONS':
      return { ...state, questionSet: action.payload, currentQuestion: 0, currentWorld: 0,
               worldScores: Array(10).fill(null), hearts: 3, streak: 0, xp: 0, totalStars: 0, badges: state.badges };
    case 'COMPLETE_SIM_STATION': {
      const updated = [...state.simStationsComplete];
      updated[action.payload] = true;
      return { ...state, simStationsComplete: updated };
    }
    case 'ADVANCE_SIM_STATION':
      return { ...state, currentSimStation: Math.min(3, state.currentSimStation + 1) };
    case 'SET_SIM_STATION':
      return { ...state, currentSimStation: action.payload };
    case 'ANSWER_CORRECT': {
      const xpGained = calcXP(state.attemptCount + 1, state.hintsUsed, state.streak);
      const newStreak = state.streak + 1;
      const newMaxStreak = Math.max(state.maxStreak, newStreak);
      const newXP = state.xp + xpGained;
      const next = state.currentQuestion + 1;
      const nextState = { ...state, xp: newXP, streak: newStreak, maxStreak: newMaxStreak,
        currentQuestion: next, hintsUsed: 0, attemptCount: 0 };
      const newBadges = checkBadges({ ...nextState, phaseComplete: state.phaseComplete });
      return { ...nextState, badges: [...state.badges, ...newBadges], newBadge: newBadges[0] || null };
    }
    case 'ANSWER_INCORRECT': {
      return { ...state, streak: 0, attemptCount: state.attemptCount + 1 };
    }
    case 'COMPLETE_WORLD': {
      const { worldIdx, score } = action.payload;
      const worldScores = [...state.worldScores];
      worldScores[worldIdx] = score;
      const nextState = { ...state, worldScores };
      const newBadges = checkBadges(nextState);
      return { ...nextState, badges: [...state.badges, ...newBadges], newBadge: newBadges[0] || null };
    }
    case 'USE_HINT':
      return { ...state, hintsUsed: state.hintsUsed + 1 };
    case 'NEXT_WORLD': {
      const nextWorld = state.currentWorld + 1;
      return { ...state, currentWorld: nextWorld, hintsUsed: 0, attemptCount: 0 };
    }
    case 'SELECT_WORLD':
      return { ...state, currentWorld: action.payload, hintsUsed: 0, attemptCount: 0 };
    case 'COMPLETE_PHASE': {
      const phaseComplete = { ...state.phaseComplete, [action.payload]: true };
      const nextState = { ...state, phaseComplete };
      const newBadges = checkBadges(nextState);
      return { ...nextState, badges: [...state.badges, ...newBadges], newBadge: newBadges[0] || null };
    }
    case 'TOGGLE_AUDIO':
      return { ...state, audioEnabled: !state.audioEnabled };
    case 'CLEAR_BADGE':
      return { ...state, newBadge: null };
    case 'RESET':
      stopNarration();
      return { ...initialState, audioEnabled: state.audioEnabled,
               questionSet: generateSessionQuestions(questionBank) };
    default: return state;
  }
}

export default function App() {
  const [state, dispatch] = useReducer(reducer, initialState, (s) => {
    return { ...s, questionSet: generateSessionQuestions(questionBank) };
  });

  // No persistence as per requirement to reset progress on enter/refresh
  useEffect(() => {}, [state]);

  const goTo = useCallback((phase) => dispatch({ type: 'SET_PHASE', payload: phase }), []);
  const completePhase = useCallback((phase) => dispatch({ type: 'COMPLETE_PHASE', payload: phase }), []);
  const toggleAudio = useCallback(() => dispatch({ type: 'TOGGLE_AUDIO' }), []);

  const phases = ['wonder','story','simulate','play','reflect'];

  const renderPhase = () => {
    if (state.phase === 'intro') {
      return <IntroScreen onBegin={() => goTo('wonder')} />;
    }
    return (
      <div className="phase-content">
        {state.phase === 'wonder'   && <WonderPhase   state={state} dispatch={dispatch} onComplete={() => { completePhase('wonder'); goTo('story'); }} />}
        {state.phase === 'story'    && <StoryPhase    state={state} dispatch={dispatch} onComplete={() => { completePhase('story');  goTo('simulate'); }} />}
        {state.phase === 'simulate' && <SimulatePhase state={state} dispatch={dispatch} onComplete={() => { completePhase('simulate'); goTo('play'); }} />}
        {state.phase === 'play'     && <PlayPhase     state={state} dispatch={dispatch} onComplete={() => { completePhase('play');    goTo('reflect'); }} />}
        {state.phase === 'reflect'  && <ReflectPhase  state={state} dispatch={dispatch} onPlayAgain={() => { dispatch({ type: 'RESET' }); }} />}
      </div>
    );
  };

  return (
    <div className="app-shell">
      <GhostNumbers />
      {state.phase !== 'intro' && (
        <ProgressMap
          phases={phases}
          currentPhase={state.phase}
          phaseComplete={state.phaseComplete}
          audioEnabled={state.audioEnabled}
          onToggleAudio={toggleAudio}
          onHome={() => dispatch({ type: 'RESET' })}
          onPhaseClick={(p) => {
            const idx = phases.indexOf(p);
            const cur = phases.indexOf(state.phase);
            if (idx <= cur || state.phaseComplete[phases[idx - 1]]) goTo(p);
          }}
        />
      )}
      {renderPhase()}
    </div>
  );
}
