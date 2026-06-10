import { useState, useEffect } from 'react';
import { CATEGORIES } from '../data/questions';
import { C } from '../App';

const LETTERS = ['A', 'B', 'C', 'D'];

export default function QuestionModal({ categoryId, points, question, activeTeam, teamNames, lifelines, onClose, onUseLifeline, onSwitchTeam }) {
  const category = CATEGORIES.find(c => c.id === categoryId);

  const [phase, setPhase] = useState('answering');           // 'answering' | 'steal' | 'reveal'
  const [firstTeam]  = useState(activeTeam);
  const [stealTeam]  = useState(activeTeam === 'team1' ? 'team2' : 'team1');
  const [wrongIdxs,  setWrongIdxs]  = useState([]);
  const [hiddenIdxs, setHiddenIdxs] = useState([]);
  const [winner,     setWinner]     = useState(null);

  const currentTeam = phase === 'steal' ? stealTeam : firstTeam;

  useEffect(() => { if (phase === 'steal') onSwitchTeam(stealTeam); }, [phase]);

  const handle50 = () => {
    if (!lifelines[currentTeam].fiftyFifty) return;
    const toHide = question.options.map((_, i) => i)
      .filter(i => i !== question.correctAnswer && !hiddenIdxs.includes(i)).slice(0, 2);
    setHiddenIdxs(toHide);
    onUseLifeline(currentTeam, 'fiftyFifty');
  };

  const handleCall = () => {
    if (!lifelines[currentTeam].callTeammate) return;
    onUseLifeline(currentTeam, 'callTeammate');
  };

  const handlePick = (i) => {
    if (wrongIdxs.includes(i) || hiddenIdxs.includes(i) || phase === 'reveal') return;
    if (i === question.correctAnswer) { setWinner(currentTeam); setPhase('reveal'); }
    else {
      setWrongIdxs(p => [...p, i]);
      if (phase === 'answering') setPhase('steal');
      else { setWinner(null); setPhase('reveal'); }
    }
  };

  const variant = (i) => {
    if (hiddenIdxs.includes(i))                                   return 'hidden';
    if (phase === 'reveal' && i === question.correctAnswer)        return 'correct';
    if (wrongIdxs.includes(i))                                    return 'wrong';
    if (phase === 'reveal')                                        return 'dimmed';
    return 'normal';
  };

  // per-variant styles
  const VS = {
    normal:  { bg: C.cardBg,   border: C.cardBorder, text: C.text,       badge: C.accent,       clickable: true  },
    correct: { bg: C.correct,  border: C.correctText, text: C.correctText, badge: C.correctText, clickable: false },
    wrong:   { bg: C.wrong,    border: C.wrongText,   text: C.wrongText,   badge: C.wrongText,   clickable: false, strike: true, dim: 0.7 },
    dimmed:  { bg: '#161f2b',  border: '#1e2d3d',     text: '#2d4055',     badge: '#2d4055',     clickable: false },
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-6"
      style={{ background: 'rgba(15,22,32,0.88)', backdropFilter: 'blur(4px)' }}>

      <div className="w-full max-w-4xl rounded-3xl p-8 flex flex-col gap-6"
        style={{
          backgroundColor: '#1c2d42',
          border: `1.5px solid ${C.cardBorder}`,
          boxShadow: '0 32px 64px rgba(0,0,0,0.55)',
        }}>

        {/* ── Top row ── */}
        <div className="flex items-center justify-between gap-4">
          {/* Category + points */}
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
              style={{ backgroundColor: C.header }}>
              {category?.emoji}
            </div>
            <div>
              <div className="text-xs font-bold uppercase tracking-widest" style={{ color: C.textDim }}>
                {category?.name}
              </div>
              <div className="text-3xl font-black" style={{ color: C.accent }}>${points}</div>
            </div>
          </div>

          {/* Phase badge */}
          {phase === 'answering' && (
            <div className="px-4 py-2 rounded-xl font-bold text-sm"
              style={{ backgroundColor: '#1e3050', border: `1px solid ${C.accentDim}`, color: C.accent }}>
              🎯 {teamNames[firstTeam]}'s Turn
            </div>
          )}
          {phase === 'steal' && (
            <div className="px-4 py-2 rounded-xl font-bold text-sm animate-pulse"
              style={{ backgroundColor: C.stealBg, border: `1px solid ${C.stealBorder}`, color: C.stealText }}>
              🔥 STEAL — {teamNames[stealTeam]}!
            </div>
          )}
          {phase === 'reveal' && (
            <div className="px-4 py-2 rounded-xl font-bold text-sm"
              style={{ backgroundColor: winner ? C.correct : C.wrong,
                border: `1px solid ${winner ? C.correctText : C.wrongText}`,
                color: winner ? C.correctText : C.wrongText }}>
              {winner ? `🏆 ${teamNames[winner]} wins $${points}!` : '❌ No points awarded'}
            </div>
          )}
        </div>

        {/* ── Question ── */}
        <div className="rounded-2xl px-8 py-6 text-center text-2xl font-semibold leading-snug"
          style={{ backgroundColor: C.header, border: `1px solid ${C.headerBorder}`, color: C.text, lineHeight: 1.5 }}>
          {question.question}
        </div>

        {/* ── Options ── */}
        <div className="grid grid-cols-2 gap-3">
          {question.options.map((opt, i) => {
            const v = variant(i);
            if (v === 'hidden') return (
              <div key={i} className="rounded-2xl min-h-[72px]"
                style={{ backgroundColor: '#161f2b', border: '1px solid #1a2535' }} />
            );
            const s = VS[v];
            return (
              <button key={i} onClick={() => handlePick(i)}
                className="rounded-2xl p-4 text-left text-lg font-semibold flex items-start gap-3 transition-all duration-150"
                style={{
                  backgroundColor: s.bg,
                  border: `1.5px solid ${s.border}`,
                  color: s.text,
                  cursor: s.clickable ? 'pointer' : 'default',
                  opacity: s.dim ?? 1,
                  textDecoration: s.strike ? 'line-through' : 'none',
                }}
                onMouseEnter={e => { if (s.clickable) e.currentTarget.style.filter = 'brightness(1.18)'; }}
                onMouseLeave={e => { e.currentTarget.style.filter = 'none'; }}>
                <span className="text-xs font-black px-2 py-1 rounded-lg shrink-0 mt-0.5 min-w-[26px] text-center"
                  style={{ backgroundColor: s.badge, color: '#1a2332' }}>
                  {LETTERS[i]}
                </span>
                <span className="flex-1">{opt}</span>
                {v === 'correct' && <span className="ml-auto shrink-0 text-lg">✅</span>}
                {v === 'wrong'   && <span className="ml-auto shrink-0 text-lg">❌</span>}
              </button>
            );
          })}
        </div>

        {/* ── Steal banner ── */}
        {phase === 'steal' && (
          <div className="text-center py-3 rounded-2xl font-semibold text-base animate-pulse"
            style={{ backgroundColor: C.stealBg, border: `1px solid ${C.stealBorder}`, color: C.stealText }}>
            ⚠️&nbsp; {teamNames[firstTeam]} answered incorrectly — {teamNames[stealTeam]}, you can steal&nbsp;${points}!
          </div>
        )}

        {/* ── Lifelines + Close ── */}
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <div className="flex gap-3 flex-wrap">
            {phase !== 'reveal' && (
              <>
                {/* 50/50 — lavanda pizarra */}
                <button onClick={handle50}
                  disabled={!lifelines[currentTeam]?.fiftyFifty || hiddenIdxs.length > 0}
                  className="px-4 py-2 rounded-xl font-semibold text-sm transition-all"
                  style={{
                    backgroundColor: '#1E1A30',
                    border: `1.5px solid ${(!lifelines[currentTeam]?.fiftyFifty || hiddenIdxs.length > 0) ? '#252535' : '#5A4A8A'}`,
                    color: (!lifelines[currentTeam]?.fiftyFifty || hiddenIdxs.length > 0) ? '#383848' : '#9B8AC8',
                    opacity: (!lifelines[currentTeam]?.fiftyFifty || hiddenIdxs.length > 0) ? 0.4 : 1,
                    cursor: (!lifelines[currentTeam]?.fiftyFifty || hiddenIdxs.length > 0) ? 'not-allowed' : 'pointer',
                    textDecoration: (!lifelines[currentTeam]?.fiftyFifty) ? 'line-through' : 'none',
                  }}
                  onMouseEnter={e => { if (lifelines[currentTeam]?.fiftyFifty && hiddenIdxs.length === 0) e.currentTarget.style.filter = 'brightness(1.2)'; }}
                  onMouseLeave={e => { e.currentTarget.style.filter = 'none'; }}>
                  ✂️ 50/50 — {teamNames[currentTeam]}
                </button>

                {/* Call Teammate — ámbar cálido */}
                <button onClick={handleCall}
                  disabled={!lifelines[currentTeam]?.callTeammate}
                  className="px-4 py-2 rounded-xl font-semibold text-sm transition-all"
                  style={{
                    backgroundColor: '#28200E',
                    border: `1.5px solid ${!lifelines[currentTeam]?.callTeammate ? '#252515' : '#7A6030'}`,
                    color: !lifelines[currentTeam]?.callTeammate ? '#383820' : '#C8A260',
                    opacity: !lifelines[currentTeam]?.callTeammate ? 0.4 : 1,
                    cursor: !lifelines[currentTeam]?.callTeammate ? 'not-allowed' : 'pointer',
                    textDecoration: !lifelines[currentTeam]?.callTeammate ? 'line-through' : 'none',
                  }}
                  onMouseEnter={e => { if (lifelines[currentTeam]?.callTeammate) e.currentTarget.style.filter = 'brightness(1.2)'; }}
                  onMouseLeave={e => { e.currentTarget.style.filter = 'none'; }}>
                  📞 Call Teammate — {teamNames[currentTeam]}
                </button>
              </>
            )}
          </div>
          {phase === 'reveal' && (
            <button onClick={() => onClose(winner)}
              className="ml-auto px-8 py-3 rounded-2xl font-black text-lg cursor-pointer transition-all"
              style={{ backgroundColor: C.accent, color: '#1a2332', boxShadow: `0 4px 20px rgba(136,180,200,0.25)` }}
              onMouseEnter={e => { e.currentTarget.style.backgroundColor = C.accentDim; e.currentTarget.style.color = C.text; }}
              onMouseLeave={e => { e.currentTarget.style.backgroundColor = C.accent; e.currentTarget.style.color = '#1a2332'; }}>
              Continue →
            </button>
          )}
        </div>

      </div>
    </div>
  );
}
