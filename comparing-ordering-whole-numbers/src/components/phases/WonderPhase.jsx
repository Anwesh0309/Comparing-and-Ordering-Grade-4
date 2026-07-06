import React, { useEffect } from 'react';
import Mascot from '../shared/Mascot.jsx';
import { useAudio } from '../../hooks/useAudio.js';
import { wonderNarration } from '../../utils/narration.js';

export default function WonderPhase({ state, onComplete }) {
  const { play, stop } = useAudio(state.audioEnabled);

  useEffect(() => {
    play(wonderNarration());
    return () => stop();
  }, []);

  return (
    <div className="animate-slideInUp" style={{
      maxWidth:600, width:'100%', display:'flex', flexDirection:'column', gap:20, alignItems:'center',
    }}>
      {/* Mascot */}
      <Mascot mood="thinking" message="Hmm... I wonder... 🤔" size={56} />

      {/* Main card */}
      <div className="card" style={{ width:'100%', textAlign:'center' }}>
        {/* Question mark icon */}
        <div style={{
          width:80, height:80, borderRadius:'50%',
          background:'linear-gradient(135deg,#4c1d95,#7c3aed)',
          display:'flex', alignItems:'center', justifyContent:'center',
          fontSize:36, margin:'0 auto 20px',
          boxShadow:'0 0 30px rgba(124,58,237,0.4)',
        }}>
          ?
        </div>

        <h2 style={{
          fontFamily:"'Fredoka One', cursive", fontSize:'clamp(18px,3vw,28px)',
          fontWeight:400, marginBottom:12, lineHeight:1.3,
          color:'#fff',
        }}>
          Riverdale Town has <span style={{ color:'#f5a623', fontWeight:900 }}>45,678</span> people.
          <br />Brookfield Town has <span style={{ color:'#c4b5fd', fontWeight:900 }}>45,687</span> people.
        </h2>
        <p style={{ fontSize:22, fontWeight:900, color:'#fff', marginBottom:18 }}>
          Which town has MORE people? 🏙️
        </p>

        {/* Hint pill */}
        <div style={{
          background:'rgba(124,58,237,0.2)', border:'1.5px solid rgba(124,58,237,0.5)',
          borderRadius:12, padding:'10px 20px', marginBottom:24,
          fontSize:14, fontWeight:700, color:'#c4b5fd',
        }}>
          ✨ We might need to compare digit by digit! ✨
        </div>

        <button className="btn-gold" onClick={onComplete} style={{ fontSize:18, padding:'14px 32px' }}>
          🔍 Let's Investigate!
        </button>
      </div>
    </div>
  );
}
