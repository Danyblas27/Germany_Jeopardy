import { useState, useCallback } from 'react';
import { CATEGORIES, POINT_VALUES, QUESTIONS } from './data/questions';
import QuestionModal from './components/QuestionModal';
import ScoreBoard from './components/ScoreBoard';

const INITIAL_LIFELINES = { callTeammate: true, fiftyFifty: true };

/*
  Identidad: "Lofi Dark Ocean" — Pasteles fríos y piedra cálida, sin estridencias
  ─────────────────────────────────────────────────────────
  #1a2332  Azul noche profundo   → fondo principal
  #243347  Azul pizarra          → paneles / scoreboard
  #2e5c6e  Teal apagado          → cabeceras de categoría
  #88b4c8  Azul polvo (pastel)   → puntos, scores, acentos
  #c8bfb0  Arena cálida          → texto secundario / etiquetas
  #dde4ec  Blanco azulado        → texto principal
  #3d5c3a  Verde musgo           → correcto
  #6b3a3a  Terracota apagada     → incorrecto / steal
*/
export const C = {
  bg:           '#1a2332',
  panel:        '#243347',
  header:       '#2e5c6e',
  headerBorder: '#3d7a90',
  accent:       '#88b4c8',
  accentDim:    '#5d8fa8',
  sand:         '#c8bfb0',
  text:         '#dde4ec',
  textDim:      '#6e8399',
  cardBg:       '#1e2d40',
  cardBorder:   '#2d4560',
  correct:      '#3d5c3a',
  correctText:  '#8fcf8a',
  wrong:        '#5c3030',
  wrongText:    '#cf8a8a',
  stealBg:      '#3d2a1a',
  stealBorder:  '#8a6040',
  stealText:    '#d4a070',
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
          <span className="text-4xl">🇩🇪</span>
          <h1 className="text-5xl font-black tracking-tight" style={{ color: C.accent }}>
            Das Deutschland-Quiz
          </h1>
          <span className="text-4xl">🇩🇪</span>
        </div>
        <p className="text-sm font-semibold tracking-[0.2em] uppercase" style={{ color: C.textDim }}>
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
                backgroundColor: C.header,
                border: `1px solid ${C.headerBorder}`,
                boxShadow: '0 4px 16px rgba(0,0,0,0.3)',
              }}
            >
              <span className="text-3xl">{cat.emoji}</span>
              <span className="text-sm font-bold leading-snug" style={{ color: C.text }}>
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
                  className="rounded-2xl font-black text-2xl min-h-[80px] transition-all duration-150"
                  style={done
                    ? { backgroundColor: '#161f2b', border: '1px solid #1e2d3d', color: '#2d4055', cursor: 'not-allowed' }
                    : { backgroundColor: C.cardBg, border: `1px solid ${C.cardBorder}`, color: C.accent, cursor: 'pointer',
                        boxShadow: '0 2px 8px rgba(0,0,0,0.25)' }
                  }
                  onMouseEnter={e => { if (!done) { e.currentTarget.style.backgroundColor = '#253d58'; e.currentTarget.style.borderColor = C.accent; }}}
                  onMouseLeave={e => { if (!done) { e.currentTarget.style.backgroundColor = C.cardBg; e.currentTarget.style.borderColor = C.cardBorder; }}}
                >
                  {done ? '✓' : `$${points}`}
                </button>
              );
            })
          )}
        </div>
      </div>

      {/* ── Footer bar ── */}
      <div className="flex items-center justify-between pt-1">
        <div className="flex items-center gap-3">
          <span className="text-sm font-semibold" style={{ color: C.textDim }}>Active team:</span>
          <button
            onClick={() => setActiveTeam(t => t === 'team1' ? 'team2' : 'team1')}
            className="px-5 py-2 rounded-xl font-bold text-sm cursor-pointer transition-all"
            style={{ backgroundColor: C.header, border: `1px solid ${C.headerBorder}`, color: C.text }}
            onMouseEnter={e => { e.currentTarget.style.backgroundColor = '#3a7080'; }}
            onMouseLeave={e => { e.currentTarget.style.backgroundColor = C.header; }}
          >
            {teamNames[activeTeam]} &nbsp;↔&nbsp; Switch
          </button>
        </div>
        <button
          onClick={resetGame}
          className="px-5 py-2 rounded-xl font-bold text-sm cursor-pointer transition-all"
          style={{ backgroundColor: '#1e2d40', border: '1px solid #2d4560', color: C.textDim }}
          onMouseEnter={e => { e.currentTarget.style.color = C.text; e.currentTarget.style.borderColor = '#456'; }}
          onMouseLeave={e => { e.currentTarget.style.color = C.textDim; e.currentTarget.style.borderColor = '#2d4560'; }}
        >
          🔄 Reset Game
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
          onUseLifeline={useLifeline}
          onSwitchTeam={setActiveTeam}
        />
      )}
    </div>
  );
}
