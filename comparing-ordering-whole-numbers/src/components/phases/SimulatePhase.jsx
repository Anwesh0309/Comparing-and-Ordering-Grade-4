import React, { useEffect } from 'react';
import PlaceValueStation  from '../simulations/PlaceValueStation.jsx';
import ComparatorStation  from '../simulations/ComparatorStation.jsx';
import NumberLineStation  from '../simulations/NumberLineStation.jsx';
import SpotErrorStation   from '../simulations/SpotErrorStation.jsx';
import { useAudio } from '../../hooks/useAudio.js';
import { simulateNarrations } from '../../utils/narration.js';

const STATIONS = [
  { id:'A', label:'Place Value', icon:'🔢', component: PlaceValueStation, narrationKey: 'stationA' },
  { id:'B', label:'Comparator',  icon:'⚖️', component: ComparatorStation, narrationKey: 'stationB' },
  { id:'C', label:'Number Line', icon:'📏', component: NumberLineStation,  narrationKey: 'stationC' },
  { id:'D', label:'Spot Error',  icon:'🔍', component: SpotErrorStation,   narrationKey: 'stationD' },
];

export default function SimulatePhase({ state, dispatch, onComplete }) {
  const current = state.currentSimStation;
  const Station = STATIONS[current].component;
  const { play, stop } = useAudio(state.audioEnabled);

  // Play station intro narration when station changes
  useEffect(() => {
    stop();
    const key = STATIONS[current].narrationKey;
    play(simulateNarrations[key]);
    return () => stop();
  }, [current, state.audioEnabled]);

  return (
    <div style={{ maxWidth:820, width:'100%', display:'flex', flexDirection:'column', gap:12 }}>
      {/* Header */}
      <div style={{ textAlign:'center' }}>
        <div style={{ fontFamily:"'Fredoka One',cursive", fontSize:22, color:'#f5a623' }}>✏️ Simulate</div>
        <div style={{ fontSize:13, color:'rgba(255,255,255,0.6)', fontWeight:600 }}>Explore and discover — no wrong answers!</div>
      </div>

      {/* Tab bar */}
      <div style={{ display:'flex', gap:8, justifyContent:'center', flexWrap:'wrap' }}>
        {STATIONS.map((s, i) => {
          const done   = state.simStationsComplete[i];
          const active = current === i;
          const unlocked = i === 0 || state.simStationsComplete[i - 1];
          const locked   = !unlocked;

          return (
            <button key={s.id} onClick={() => !locked && dispatch({ type:'SET_SIM_STATION', payload:i })}
              disabled={locked}
              style={{
                padding:'8px 18px', borderRadius:20, fontSize:13, fontWeight:800, 
                cursor: locked ? 'not-allowed' : 'pointer',
                border:'2px solid',
                borderColor: active ? '#f5a623' : done ? '#22c55e' : 'rgba(255,255,255,0.15)',
                background: active ? '#f5a623' : done ? 'rgba(34,197,94,0.15)' : 'rgba(255,255,255,0.06)',
                color: active ? '#1a1235' : done ? '#22c55e' : locked ? 'rgba(255,255,255,0.25)' : 'rgba(255,255,255,0.75)',
                transition:'all .2s',
                opacity: locked ? 0.4 : 1,
              }}>
              {locked ? '🔒' : done && !active ? '✓' : s.icon} {s.id} · {s.label}
            </button>
          );
        })}
      </div>

      {/* Station content */}
      <div className="card" style={{ minHeight:300 }}>
        <Station
          state={state}
          dispatch={dispatch}
          onComplete={() => {
            stop(); // Stop station narration when completing
            dispatch({ type:'COMPLETE_SIM_STATION', payload:current });
            if (current < 3) {
              dispatch({ type:'SET_SIM_STATION', payload:current+1 });
            }
          }}
        />
      </div>

      {/* Navigation */}
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
        <button className="btn-ghost"
          onClick={() => dispatch({ type:'SET_SIM_STATION', payload:Math.max(0,current-1) })}
          disabled={current === 0} style={{ opacity:current===0?0.4:1 }}>
          ← Previous Station
        </button>
        {current === 3 ? (
          <button className="btn-gold" onClick={onComplete} disabled={!state.simStationsComplete[3]}
            style={{
              opacity: state.simStationsComplete[3] ? 1 : 0.5,
              cursor: state.simStationsComplete[3] ? 'pointer' : 'not-allowed',
            }}>
            🎮 Go to Practice Phase!
          </button>
        ) : (
          <button className="btn-purple"
            disabled={!state.simStationsComplete[current]}
            onClick={() => {
              dispatch({ type:'SET_SIM_STATION', payload:current+1 });
            }}
            style={{
              opacity: state.simStationsComplete[current] ? 1 : 0.5,
              cursor: state.simStationsComplete[current] ? 'pointer' : 'not-allowed',
            }}>
            Next Station →
          </button>
        )}
      </div>
    </div>
  );
}
