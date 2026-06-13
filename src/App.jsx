import { useState, useCallback } from 'react';
import { CATEGORIES, POINT_VALUES, QUESTIONS } from './data/questions';
import QuestionModal from './components/QuestionModal';
import ScoreBoard from './components/ScoreBoard';

const INITIAL_LIFELINES = { callTeammate: true, fiftyFifty: true };

export const C = {
  bg:           '#1A1A1D',
  panel:        '#13242E',
  header:       '#1E3A4A',
  headerBorder: '#2a3a44',
  accent:       '#F0C040',
  accentDim:    '#C8A030',
  sand:         '#9BBFCC',
  text:         '#E8E0D0',
  textDim:      '#9BA3A8',
  cardBg:       '#1E3A4A',
  cardBorder:   '#2a3a44',
  correct:      '#1a3a1a',
  correctText:  '#6fcf6a',
  wrong:        '#3a1515',
  wrongText:    '#C0392B',
  stealBg:      '#2a1f1e',
  stealBorder:  '#5a2020',
  stealText:    '#C0392B',
  catLabel:     '#4A8FA3',
  catLabelLight:'#9BBFCC',
};

export default function App() {
  const [scores, setScores] = useState({ team1: 0, team2: 0 });
  const [teamNames, setTeamNames] = useState({ team1: 'Team 1', team2: 'Team 2' });
  const [lifelines, setLifelines] = useState({ team1: { ...INITIAL_LIFELINES }, team2: { ...INITIAL_LIFELINES } });
  const [answeredQuestions, setAnsweredQuestions] = useState({});
  const [activeQuestion, setActiveQuestion] = useState(null);
  const [activeTeam, setActiveTeam] = useState('team1');
  const [editingName, setEditingName] = useState(null);

  const openQuestion = useCallback((categoryId, points) => {
    const key = `${categoryId}-${points}`;
    if (answeredQuestions[key]) return;
    setActiveQuestion({ categoryId, points, key });
  }, [answeredQuestions]);

  const closeQuestion = useCallback((winnerId) => {
    if (winnerId && activeQuestion)
      setScores(prev => ({ ...prev, [winnerId]: prev[winnerId] + activeQuestion.points }));
    if (activeQuestion)
      setAnsweredQuestions(prev => ({ ...prev, [activeQuestion.key]: true }));
    setActiveQuestion(null);
  }, [activeQuestion]);

  const useLifeline = useCallback((teamId, type) => {
    setLifelines(prev => ({ ...prev, [teamId]: { ...prev[teamId], [type]: false } }));
  }, []);

  const adjustScore = (teamId, delta) =>
    setScores(prev => ({ ...prev, [teamId]: Math.max(0, prev[teamId] + delta) }));

  const handleNameEdit = (teamId, newName) => {
    if (newName.trim()) setTeamNames(prev => ({ ...prev, [teamId]: newName.trim() }));
    setEditingName(null);
  };

  const resetGame = () => {
    if (window.confirm('Reset the entire game? All scores and progress will be lost.')) {
      setScores({ team1: 0, team2: 0 });
      setLifelines({ team1: { ...INITIAL_LIFELINES }, team2: { ...INITIAL_LIFELINES } });
      setAnsweredQuestions({});
      setActiveQuestion(null);
      setActiveTeam('team1');
    }
  };

  return (
    <div className="min-h-screen p-6 flex flex-col gap-6" style={{ backgroundColor: C.bg, color: C.text }}>

      {/* ── Header ── */}
      <header className="text-center pt-2 pb-1 flex flex-col items-center gap-1">
        <div className="flex items-center gap-4">
          <h1 className="text-5xl tracking-tight" style={{ color: C.accent, fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 800 }}>
            Das Deutschland-Quiz
          </h1>
        </div>
        <p className="text-sm tracking-[0.2em] uppercase" style={{ color: C.textDim, fontFamily: "'DM Sans', sans-serif", fontWeight: 400 }}>
          Germany · Jeopardy-Style Game
        </p>
      </header>

      {/* ── Scoreboard ── */}
      <ScoreBoard
        scores={scores} teamNames={teamNames} lifelines={lifelines}
        activeTeam={activeTeam} onSetActiveTeam={setActiveTeam}
        onAdjustScore={adjustScore} onEditName={handleNameEdit}
        editingName={editingName} onStartEdit={setEditingName}
        onUseLifeline={useLifeline}
      />

      {/* ── Grid ── */}
      <div className="flex-1">
        <div className="grid grid-cols-5 gap-4">

          {/* Category headers */}
          {CATEGORIES.map(cat => (
            <div key={cat.id}
              className="rounded-2xl p-4 flex flex-col items-center justify-center gap-2 min-h-[108px] text-center"
              style={{
                backgroundColor: cat.color.bg,
                boxShadow: '0 4px 16px rgba(0,0,0,0.4)',
              }}
            >
              <span className="text-3xl">{cat.emoji}</span>
              <span className="text-sm leading-snug" style={{ color: cat.color.label, fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 600 }}>
                {cat.name}
              </span>
            </div>
          ))}

          {/* Point cells */}
          {POINT_VALUES.map(points =>
            CATEGORIES.map(cat => {
              const key = `${cat.id}-${points}`;
              const done = answeredQuestions[key];
              return (
                <button key={key}
                  onClick={() => openQuestion(cat.id, points)}
                  disabled={done}
                  className="rounded-2xl text-2xl min-h-[80px] transition-all duration-150"
                  style={done
                    ? { backgroundColor: '#13242E', color: '#2a3a44', cursor: 'not-allowed',
                        fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 800 }
                    : { backgroundColor: cat.color.bg, color: C.accent, cursor: 'pointer',
                        boxShadow: '0 2px 8px rgba(0,0,0,0.35)',
                        fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 800 }
                  }
                  onMouseEnter={e => { if (!done) e.currentTarget.style.backgroundColor = cat.color.hover; }}
                  onMouseLeave={e => { if (!done) e.currentTarget.style.backgroundColor = cat.color.bg; }}
                >
                  {done ? '' : `$${points}`}
                </button>
              );
            })
          )}
        </div>
      </div>

      {/* ── Footer bar ── */}
      <div className="flex items-center justify-between pt-1">
        <div className="flex items-center gap-3">
          <span className="text-sm" style={{ color: C.textDim, fontFamily: "'DM Sans', sans-serif", fontWeight: 400 }}>Active team:</span>
          <button
            onClick={() => setActiveTeam(t => t === 'team1' ? 'team2' : 'team1')}
            className="px-5 py-2 rounded-xl text-sm cursor-pointer transition-all"
            style={{ backgroundColor: C.panel, border: `1px solid ${C.headerBorder}`, color: C.text,
                     fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 600 }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.04)'; }}
            onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1)'; }}
          >
            {teamNames[activeTeam]} — Switch
          </button>
        </div>
        <button
          onClick={resetGame}
          className="px-5 py-2 rounded-xl text-sm cursor-pointer transition-all"
          style={{ backgroundColor: C.panel, border: `1px solid ${C.headerBorder}`, color: C.textDim,
                   fontFamily: "'DM Sans', sans-serif", fontWeight: 400 }}
          onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.04)'; }}
          onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1)'; }}
        >
          Reset Game
        </button>
      </div>

      {/* ── Modal ── */}
      {activeQuestion && (
        <QuestionModal
          categoryId={activeQuestion.categoryId}
          points={activeQuestion.points}
          question={QUESTIONS[activeQuestion.categoryId][activeQuestion.points]}
          activeTeam={activeTeam}
          teamNames={teamNames}
          lifelines={lifelines}
          onClose={closeQuestion}
          onBack={() => setActiveQuestion(null)}
          onUseLifeline={useLifeline}
          onSwitchTeam={setActiveTeam}
        />
      )}
    </div>
  );
}
