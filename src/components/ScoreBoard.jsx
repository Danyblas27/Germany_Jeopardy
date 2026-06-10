import { useState } from 'react';
import { C } from '../App';

/*
  Comodines — nueva paleta semántica:
  📞 Call Teammate → Ámbar cálido  #C8A260  bg #28200E  borde #7A6030
     Transmite calidez humana/social. Contrasta con los azules fríos de la UI.
  ✂️ 50/50         → Lavanda pizarra #9B8AC8  bg #1E1A30  borde #5A4A8A
     Tono intelectual/estratégico. Diferente del acento azul #88B4C8.

  Estado activo → borde doble + glow ámbar apagado para máxima visibilidad en TV
*/

const LIFELINE_STYLES = {
  callTeammate: {
    available: { bg: '#28200E', border: '#7A6030', text: '#C8A260' },
    used:      { bg: '#1a1a1a', border: '#252525', text: '#383838' },
  },
  fiftyFifty: {
    available: { bg: '#1E1A30', border: '#5A4A8A', text: '#9B8AC8' },
    used:      { bg: '#1a1a1a', border: '#252525', text: '#383838' },
  },
};

function TeamPanel({ teamId, teamName, score, lifelines, isActive, onSetActive, onAdjustScore, onEditName, editingName, onStartEdit, onUseLifeline }) {
  const [nameInput, setNameInput] = useState(teamName);

  return (
    <div className="flex-1 rounded-2xl p-5 flex flex-col gap-4 transition-all duration-300"
      style={{
        backgroundColor: C.panel,
        // Estado activo: borde más grueso + glow ámbar suave para buena visibilidad en TV
        border: isActive ? '2px solid #C8A260' : `2px solid #2d4560`,
        boxShadow: isActive
          ? '0 0 0 1px #7A6030, 0 0 28px rgba(200,162,96,0.14), 0 4px 16px rgba(0,0,0,0.3)'
          : '0 4px 16px rgba(0,0,0,0.25)',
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
            <h2
              className="text-2xl font-black cursor-pointer transition-colors"
              style={{ color: isActive ? '#C8A260' : C.text }}
              onClick={() => { setNameInput(teamName); onStartEdit(teamId); }}
              title="Click to rename">
              {teamName} {isActive && '⭐'}
            </h2>
            <button onClick={() => onSetActive(teamId)}
              className="text-xs px-3 py-1 rounded-full font-bold cursor-pointer transition-all"
              style={isActive
                ? { backgroundColor: '#C8A260', color: '#1a1200' }
                : { backgroundColor: '#1e2d40', color: C.textDim, border: '1px solid #2d4560' }}>
              {isActive ? 'ACTIVE' : 'Set Active'}
            </button>
          </>
        )}
      </div>

      {/* ── Score ── */}
      <div className="text-center py-1">
        <div className="text-6xl font-black" style={{ color: C.accent }}>
          ${score.toLocaleString()}
        </div>
      </div>

      {/* ── Score controls ── */}
      <div className="flex gap-2 justify-center">
        {[
          { delta: -100, bg: C.wrong,   border: '#7a4040', label: '−100' },
          { delta:  100, bg: C.correct, border: '#4a7a47', label: '+100' },
          { delta:  200, bg: C.correct, border: '#4a7a47', label: '+200' },
          { delta:  500, bg: C.correct, border: '#4a7a47', label: '+500' },
        ].map(({ delta, bg, border, label }) => (
          <button key={delta} onClick={() => onAdjustScore(teamId, delta)}
            className="px-3 py-2 rounded-lg font-bold text-sm cursor-pointer transition-all"
            style={{ backgroundColor: bg, border: `1px solid ${border}`, color: C.text }}
            onMouseEnter={e => { e.currentTarget.style.filter = 'brightness(1.25)'; }}
            onMouseLeave={e => { e.currentTarget.style.filter = 'none'; }}>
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
              className="flex-1 py-2 rounded-xl font-semibold text-sm transition-all"
              style={{
                backgroundColor: s.bg,
                border: `1.5px solid ${s.border}`,
                color: s.text,
                cursor: available ? 'pointer' : 'not-allowed',
                textDecoration: available ? 'none' : 'line-through',
                opacity: available ? 1 : 0.45,
              }}
              onMouseEnter={e => { if (available) e.currentTarget.style.filter = 'brightness(1.2)'; }}
              onMouseLeave={e => { e.currentTarget.style.filter = 'none'; }}>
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
