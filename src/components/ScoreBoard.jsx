import { useState } from 'react';
import { C } from '../App';


const LIFELINE_STYLES = {
  callTeammate: {
    available: { bg: '#1E3A4A', border: '#4A8FA3', text: '#9BBFCC' },
    used:      { bg: '#13242E', border: '#2a3a44', text: '#3a4a50' },
  },
  fiftyFifty: {
    available: { bg: '#1E3A4A', border: '#4A8FA3', text: '#9BBFCC' },
    used:      { bg: '#13242E', border: '#2a3a44', text: '#3a4a50' },
  },
};

function TeamPanel({ teamId, teamName, score, lifelines, isActive, onSetActive, onAdjustScore, onEditName, editingName, onStartEdit, onUseLifeline }) {
  const [nameInput, setNameInput] = useState(teamName);

  return (
    <div className="flex-1 rounded-2xl p-5 flex flex-col gap-4 transition-all duration-300"
      style={{
        backgroundColor: C.panel,
        border: isActive ? `2px solid ${C.accent}` : `2px solid #2a3a44`,
        boxShadow: '0 4px 16px rgba(0,0,0,0.3)',
      }}>

      {/* ── Name row ── */}
      <div className="flex items-center justify-between gap-2">
        {editingName === teamId ? (
          <form className="flex-1 flex gap-2" onSubmit={e => { e.preventDefault(); onEditName(teamId, nameInput); }}>
            <input autoFocus value={nameInput} onChange={e => setNameInput(e.target.value)}
              className="flex-1 text-xl font-bold rounded-lg px-3 py-1 outline-none"
              style={{ backgroundColor: '#1a2a3d', color: C.text, border: `2px solid ${C.accent}` }} />
            <button type="submit" className="px-3 py-1 rounded-lg font-bold cursor-pointer"
              style={{ backgroundColor: C.accent, color: '#1a2332' }}>✓</button>
          </form>
        ) : (
          <>
            <div className="flex items-center gap-2 cursor-pointer group"
              onClick={() => { setNameInput(teamName); onStartEdit(teamId); }}
              title="Click to rename">
              <h2
                className="text-2xl transition-colors"
                style={{ color: isActive ? C.accent : C.text, fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 600 }}>
                {teamName}
              </h2>
              <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                className="transition-opacity"
                style={{ color: C.textDim, opacity: 0.4, marginTop: '2px', flexShrink: 0 }}>
                <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
              </svg>
            </div>
            <button onClick={() => onSetActive(teamId)}
              className="text-xs px-3 py-1 rounded-full cursor-pointer transition-all"
              style={isActive
                ? { backgroundColor: C.accent, color: '#1A1A1D', fontFamily: "'DM Sans', sans-serif", fontWeight: 500 }
                : { backgroundColor: C.panel, color: C.textDim, border: `1px solid #2a3a44`, fontFamily: "'DM Sans', sans-serif", fontWeight: 500 }}>
              {isActive ? 'ACTIVE' : 'Set Active'}
            </button>
          </>
        )}
      </div>

      {/* ── Score ── */}
      <div className="text-center py-1">
        <div className="text-6xl" style={{ color: '#B5AFA0', fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 800 }}>
          {score.toLocaleString()} <span className="text-2xl" style={{ color: C.textDim }}>pts</span>
        </div>
      </div>

      {/* ── Score controls ── */}
      <div className="flex gap-2 justify-center">
        {[
          { delta: -100, bg: '#3a1515', border: C.wrongText,   label: '−100' },
          { delta:  100, bg: '#1a3a1a', border: '#2a7a27',     label: '+100' },
          { delta:  200, bg: '#1a3a1a', border: '#2a7a27',     label: '+200' },
          { delta:  500, bg: '#1a3a1a', border: '#2a7a27',     label: '+500' },
        ].map(({ delta, bg, border, label }) => (
          <button key={delta} onClick={() => onAdjustScore(teamId, delta)}
            className="px-3 py-2 rounded-lg text-sm cursor-pointer transition-all"
            style={{ backgroundColor: bg, border: `1px solid ${border}`, color: C.text,
                     fontFamily: "'DM Sans', sans-serif", fontWeight: 500 }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.06)'; }}
            onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1)'; }}>
            {label}
          </button>
        ))}
      </div>

      {/* ── Lifelines ── */}
      <div className="flex gap-2">
        {(['callTeammate', 'fiftyFifty']).map(key => {
          const available = lifelines[key];
          const s = LIFELINE_STYLES[key][available ? 'available' : 'used'];
          const label = key === 'callTeammate' ? '📞 Call Teammate' : '✂️  50/50';
          return (
            <button key={key}
              onClick={() => available && onUseLifeline(teamId, key)}
              disabled={!available}
              className="flex-1 py-2 rounded-xl text-sm transition-all"
              style={{
                backgroundColor: s.bg,
                border: `1.5px solid ${s.border}`,
                color: s.text,
                cursor: available ? 'pointer' : 'not-allowed',
                textDecoration: available ? 'none' : 'line-through',
                opacity: available ? 1 : 0.45,
                fontFamily: "'DM Sans', sans-serif",
                fontWeight: 500,
              }}
              onMouseEnter={e => { if (available) e.currentTarget.style.transform = 'scale(1.04)'; }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1)'; }}>
              {label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default function ScoreBoard({ scores, teamNames, lifelines, activeTeam, onSetActiveTeam, onAdjustScore, onEditName, editingName, onStartEdit, onUseLifeline }) {
  return (
    <div className="flex gap-4 items-stretch">
      <TeamPanel teamId="team1" teamName={teamNames.team1} score={scores.team1} lifelines={lifelines.team1}
        isActive={activeTeam === 'team1'} onSetActive={onSetActiveTeam} onAdjustScore={onAdjustScore}
        onEditName={onEditName} editingName={editingName} onStartEdit={onStartEdit} onUseLifeline={onUseLifeline} />

      <div className="flex items-center justify-center px-3">
        <span className="text-2xl font-black" style={{ color: '#2d4560' }}>VS</span>
      </div>

      <TeamPanel teamId="team2" teamName={teamNames.team2} score={scores.team2} lifelines={lifelines.team2}
        isActive={activeTeam === 'team2'} onSetActive={onSetActiveTeam} onAdjustScore={onAdjustScore}
        onEditName={onEditName} editingName={editingName} onStartEdit={onStartEdit} onUseLifeline={onUseLifeline} />
    </div>
  );
}
