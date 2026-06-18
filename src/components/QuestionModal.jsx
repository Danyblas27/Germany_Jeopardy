import { useState, useEffect } from 'react';
import { CATEGORIES } from '../data/questions';
import { C } from '../App';

const LETTERS = ['A', 'B', 'C', 'D'];

export default function QuestionModal({ categoryId, points, question, activeTeam, teamNames, lifelines, onClose, onBack, onUseLifeline, onSwitchTeam, onChangeQuestion, changeQuestionUses }) {
  const category = CATEGORIES.find(c => c.id === categoryId);
  const catColor = category?.color ?? { bg: '#13242E', label: C.catLabelLight, hover: '#1E3A4A' };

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
          backgroundColor: '#13242E',
          border: `1.5px solid #2a3a44`,
          boxShadow: '0 32px 64px rgba(0,0,0,0.65)',
        }}>

        {/* ── Top row ── */}
        <div className="flex items-center justify-between gap-4">
          {/* Category + points */}
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
              style={{ backgroundColor: catColor.bg }}>
              {category?.emoji}
            </div>
            <div>
              <div className="text-xs uppercase tracking-widest" style={{ color: catColor.label, fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 600 }}>
                {category?.name}
              </div>
              <div className="text-3xl" style={{ color: '#FDF8EB', fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 800 }}>{points} pts</div>
            </div>
          </div>

          {/* Phase badge + back button */}
          {phase === 'answering' && (
            <div className="flex items-center gap-3">
              <div className="px-4 py-2 rounded-xl text-sm"
                style={{ backgroundColor: '#1E3A4A', border: `1px solid ${C.accentDim}`, color: C.accent,
                         fontFamily: "'DM Sans', sans-serif", fontWeight: 500 }}>
                {teamNames[firstTeam]}'s Turn
              </div>
              <button onClick={onBack}
                className="px-4 py-2 rounded-xl text-sm cursor-pointer transition-all"
                style={{ backgroundColor: C.panel, border: `1px solid #2a3a44`, color: C.textDim,
                         fontFamily: "'DM Sans', sans-serif", fontWeight: 500 }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.04)'; }}
                onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1)'; }}>
                Back
              </button>
            </div>
          )}
          {phase === 'steal' && (
            <div className="px-4 py-2 rounded-xl text-sm animate-pulse"
              style={{ backgroundColor: C.stealBg, border: `1px solid ${C.stealBorder}`, color: C.stealText,
                       fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 800 }}>
              STEAL — {teamNames[stealTeam]}!
            </div>
          )}
          {phase === 'reveal' && (
            <div className="px-4 py-2 rounded-xl text-sm"
              style={{ backgroundColor: winner ? C.correct : C.wrong,
                border: `1px solid ${winner ? C.correctText : C.wrongText}`,
                color: winner ? C.correctText : C.wrongText,
                fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 800 }}>
              {winner ? `${teamNames[winner]} wins ${points} points!` : 'No points awarded'}
            </div>
          )}
        </div>

        {/* ── Question ── */}
        <div className="rounded-2xl px-8 py-6 text-center text-2xl leading-snug"
          style={{ backgroundColor: catColor.bg, color: C.text, lineHeight: 1.5,
                   fontFamily: "'DM Sans', sans-serif", fontWeight: 400 }}>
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
                className="rounded-2xl p-4 text-left text-lg flex items-start gap-3 transition-all duration-150"
                style={{
                  backgroundColor: s.bg,
                  border: `1.5px solid ${s.border}`,
                  color: s.text,
                  cursor: s.clickable ? 'pointer' : 'default',
                  opacity: s.dim ?? 1,
                  textDecoration: s.strike ? 'line-through' : 'none',
                  fontFamily: "'DM Sans', sans-serif",
                  fontWeight: 400,
                }}
                onMouseEnter={e => { if (s.clickable) e.currentTarget.style.transform = 'scale(1.02)'; }}
                onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1)'; }}>
                <span className="text-xs px-2 py-1 rounded-lg shrink-0 mt-0.5 min-w-[26px] text-center"
                  style={{ backgroundColor: s.badge, color: '#1A1A1D', fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 800 }}>
                  {LETTERS[i]}
                </span>
                <span className="flex-1">{opt}</span>
              </button>
            );
          })}
        </div>

        {/* ── Steal banner ── */}
        {phase === 'steal' && (
          <div className="text-center py-3 rounded-2xl text-base animate-pulse"
            style={{ backgroundColor: C.stealBg, border: `1px solid ${C.stealBorder}`, color: C.stealText,
                     fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 800 }}>
            {teamNames[firstTeam]} answered incorrectly — {teamNames[stealTeam]}, you can steal {points} points!
          </div>
        )}

        {/* ── Insight ── */}
        {phase === 'reveal' && question.insight && (
          <div className="rounded-2xl px-6 py-4 flex gap-3 items-start"
            style={{ backgroundColor: '#1a2a1a', border: `1px solid #2a4a2a` }}>
            <span style={{ color: '#6fcf6a', fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: '0.85rem', whiteSpace: 'nowrap', paddingTop: '2px' }}>
              DID YOU KNOW?
            </span>
            <p className="text-sm leading-relaxed m-0"
              style={{ color: C.text, fontFamily: "'DM Sans', sans-serif", fontWeight: 400 }}>
              {question.insight}
            </p>
          </div>
        )}

        {/* ── Lifelines + Close ── */}
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <div className="flex gap-3 flex-wrap">
            {phase !== 'reveal' && (
              <>
                {/* 50/50 — lavanda pizarra */}
                {/* 50/50 — always active */}
                <button onClick={handle50}
                  disabled={hiddenIdxs.length > 0}
                  className="px-4 py-2 rounded-xl text-sm transition-all"
                  style={{
                    backgroundColor: '#1E3A4A',
                    border: `1.5px solid ${hiddenIdxs.length > 0 ? '#2a3a44' : '#4A8FA3'}`,
                    color: hiddenIdxs.length > 0 ? '#3a4a50' : '#9BBFCC',
                    opacity: hiddenIdxs.length > 0 ? 0.4 : 1,
                    cursor: hiddenIdxs.length > 0 ? 'not-allowed' : 'pointer',
                    fontFamily: "'DM Sans', sans-serif", fontWeight: 500,
                  }}
                  onMouseEnter={e => { if (hiddenIdxs.length === 0) e.currentTarget.style.transform = 'scale(1.04)'; }}
                  onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1)'; }}>
                  ✂️ 50/50 — {teamNames[currentTeam]}
                </button>

                {/* Call Teammate — always active */}
                <button onClick={handleCall}
                  className="px-4 py-2 rounded-xl text-sm transition-all cursor-pointer"
                  style={{
                    backgroundColor: '#1E3A4A',
                    border: '1.5px solid #4A8FA3',
                    color: '#9BBFCC',
                    fontFamily: "'DM Sans', sans-serif", fontWeight: 500,
                  }}
                  onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.04)'; }}
                  onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1)'; }}>
                  📞 Call Teammate — {teamNames[currentTeam]}
                </button>

                {/* Change Question — ≤300 pts, shows remaining uses, never disabled */}
                {points <= 300 && (
                  <button
                    onClick={() => onChangeQuestion(points, currentTeam)}
                    className="px-4 py-2 rounded-xl text-sm transition-all cursor-pointer flex items-center gap-2"
                    style={{
                      backgroundColor: '#1E2A3A',
                      border: '1.5px solid #6A5A9A',
                      color: '#B09ADA',
                      fontFamily: "'DM Sans', sans-serif", fontWeight: 500,
                    }}
                    onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.04)'; e.currentTarget.style.backgroundColor = '#252f42'; }}
                    onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1)'; e.currentTarget.style.backgroundColor = '#1E2A3A'; }}
                  >
                    🔄 Change Question — English
                    <span
                      className="px-2 py-0.5 rounded-full text-xs font-bold"
                      style={{ backgroundColor: '#2e2050', color: changeQuestionUses > 0 ? '#B09ADA' : '#6a5a8a' }}
                    >
                      {Math.max(changeQuestionUses, 0)}/3
                    </span>
                  </button>
                )}

              </>
            )}
          </div>
          {phase === 'reveal' && (
            <button onClick={() => onClose(winner)}
              className="ml-auto px-8 py-3 rounded-2xl text-lg cursor-pointer transition-all"
              style={{ backgroundColor: C.accent, color: '#1A1A1D', fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 800 }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.04)'; }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1)'; }}>
              Continue →
            </button>
          )}
        </div>

      </div>
    </div>
  );
}
