import { useState, useCallback, useRef } from 'react';
import { CATEGORIES, POINT_VALUES, QUESTIONS } from './data/questions';
import { ENGLISH_QUESTIONS } from './data/englishQuestions';
import QuestionModal from './components/QuestionModal';
import EnglishModal from './components/EnglishModal';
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
  text:         '#FDF8EB',
  textDim:      '#A8B4BC',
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

function InstructionsModal({ onClose }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-6"
      style={{ background: 'rgba(10,18,28,0.92)', backdropFilter: 'blur(6px)' }}
      onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="w-full max-w-2xl rounded-3xl p-8 flex flex-col gap-5 overflow-y-auto max-h-[90vh]"
        style={{ backgroundColor: '#13242E', border: '1.5px solid #2a3a44', boxShadow: '0 32px 64px rgba(0,0,0,0.65)' }}>

        {/* Header */}
        <div className="flex items-center justify-between">
          <h2 className="text-3xl" style={{ color: C.accent, fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 800 }}>
            📋 How to Play
          </h2>
          <button onClick={onClose}
            className="w-9 h-9 rounded-full flex items-center justify-center cursor-pointer transition-all"
            style={{ backgroundColor: '#1E3A4A', border: '1px solid #2a3a44', color: C.textDim }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.1)'; }}
            onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1)'; }}>
            ✕
          </button>
        </div>

        {/* Section */}
        {[
          {
            emoji: '🎯',
            title: 'Taking a Turn',
            body: 'One person per team comes to the front. That person chooses the category and point value they want to attempt.',
          },
          {
            emoji: '🤫',
            title: 'Team Silence',
            body: 'Nobody on the team can tell the player the answer. The person must think it through and choose on their own.',
          },
          {
            emoji: '🔒',
            title: 'Lock In',
            body: 'For the answer to count, the player must say out loud that they confirm their answer ("lock in"). Without that, it doesn\'t count.',
          },
          {
            emoji: '📞',
            title: 'Lifeline — Call a Teammate',
            body: 'The player may consult ONE teammate before locking in. Can only be used once per team.',
          },
          {
            emoji: '✂️',
            title: 'Lifeline — 50/50',
            body: 'Removes two incorrect options, leaving only two possibilities. Can only be used once per team.',
          },
          {
            emoji: '🔄',
            title: 'Lifeline — Change Question (English)',
            body: 'Available only on 100, 200, or 300 pt questions. Swaps the Germany question for an English grammar exercise. Can be used a maximum of 3 times total during the game. No steal on these questions.',
          },
          {
            emoji: '🏆',
            title: 'Scoring & Steal',
            body: 'If the player answers correctly, the team earns the points. If they get it wrong, the other team has a chance to steal by answering correctly.',
          },
        ].map(({ emoji, title, body }) => (
          <div key={title} className="flex gap-4 items-start rounded-2xl px-5 py-4"
            style={{ backgroundColor: '#1a2e3a', border: '1px solid #2a4050' }}>
            <span className="text-2xl mt-0.5 shrink-0">{emoji}</span>
            <div>
              <div className="text-base font-bold mb-1" style={{ color: C.accent, fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700 }}>
                {title}
              </div>
              <p className="text-sm leading-relaxed m-0" style={{ color: C.text, fontFamily: "'DM Sans', sans-serif" }}>
                {body}
              </p>
            </div>
          </div>
        ))}

        <button onClick={onClose}
          className="py-3 rounded-2xl text-lg cursor-pointer transition-all mt-1"
          style={{ backgroundColor: C.accent, color: '#1A1A1D', fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 800 }}
          onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.02)'; }}
          onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1)'; }}>
          Got it!
        </button>
      </div>
    </div>
  );
}

export default function App() {
  const [scores, setScores] = useState({ team1: 0, team2: 0 });
  const [teamNames, setTeamNames] = useState({ team1: 'Team 1', team2: 'Team 2' });
  const [lifelines, setLifelines] = useState({ team1: { ...INITIAL_LIFELINES }, team2: { ...INITIAL_LIFELINES } });
  const [answeredQuestions, setAnsweredQuestions] = useState({});
  const [activeQuestion, setActiveQuestion] = useState(null);
  const [activeEnglish, setActiveEnglish] = useState(null); // { question, points, teamId }
  const [usedEnglishIds, setUsedEnglishIds] = useState([]);
  const [changeQuestionUses, setChangeQuestionUses] = useState(3);
  const [activeTeam, setActiveTeam] = useState('team1');
  const [editingName, setEditingName] = useState(null);
  const [showInstructions, setShowInstructions] = useState(false);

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

  // Called from QuestionModal when the team uses "Change Question"
  const openEnglishQuestion = useCallback((points, teamId) => {
    const available = ENGLISH_QUESTIONS.filter(q => !usedEnglishIds.includes(q.id));
    const pool = available.length > 0 ? available : ENGLISH_QUESTIONS; // recycle if all used
    const picked = pool[Math.floor(Math.random() * pool.length)];
    setActiveEnglish({ question: picked, points, teamId });
    setUsedEnglishIds(prev => [...new Set([...prev, picked.id])]);
    setChangeQuestionUses(prev => prev - 1);
    // Mark the Germany question as answered (abandoned) without closing modal yet
    if (activeQuestion)
      setAnsweredQuestions(prev => ({ ...prev, [activeQuestion.key]: true }));
    setActiveQuestion(null);
  }, [usedEnglishIds, activeQuestion]);

  const closeEnglishQuestion = useCallback((correct) => {
    if (correct && activeEnglish)
      setScores(prev => ({ ...prev, [activeEnglish.teamId]: prev[activeEnglish.teamId] + activeEnglish.points }));
    setActiveEnglish(null);
  }, [activeEnglish]);

  // Lifelines never disable — kept for possible future tracking only
  const useLifeline = useCallback(() => {}, []);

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
      setChangeQuestionUses(3);
      setUsedEnglishIds([]);
    }
  };

  return (
    <div className="min-h-screen p-6 flex flex-col gap-6" style={{ backgroundColor: C.bg, color: C.text }}>

      {/* ── Header ── */}
      <header className="text-center pt-2 pb-1 flex flex-col items-center gap-1 relative">
        <div className="flex items-center gap-4">
          <button
            onClick={() => setShowInstructions(true)}
            className="w-8 h-8 rounded-full flex items-center justify-center cursor-pointer transition-all text-sm font-black"
            style={{ backgroundColor: '#1E3A4A', border: `1.5px solid ${C.accentDim}`, color: C.accent,
                     fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 800 }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.12)'; e.currentTarget.style.backgroundColor = '#253f52'; }}
            onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1)'; e.currentTarget.style.backgroundColor = '#1E3A4A'; }}
            title="Instrucciones">
            i
          </button>
          <h1 className="text-5xl tracking-tight" style={{ color: C.accent, fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 800 }}>
            Das Deutschland-Quiz
          </h1>
        </div>
        <p className="text-sm tracking-[0.2em] uppercase" style={{ color: C.textDim, fontFamily: "'DM Sans', sans-serif", fontWeight: 400 }}>
          Made by the best teacher of the entire universe (obviously me)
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
              <span className="text-2xl leading-snug" style={{ color: cat.color.label, fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 600 }}>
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
                    : { backgroundColor: cat.color.bg, color: '#FDF8EB', cursor: 'pointer',
                        boxShadow: '0 2px 8px rgba(0,0,0,0.35)',
                        fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 800 }
                  }
                  onMouseEnter={e => { if (!done) e.currentTarget.style.backgroundColor = cat.color.hover; }}
                  onMouseLeave={e => { if (!done) e.currentTarget.style.backgroundColor = cat.color.bg; }}
                >
                  {done ? '' : points}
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

      {/* ── Germany question modal ── */}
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
          onChangeQuestion={openEnglishQuestion}
          changeQuestionUses={changeQuestionUses}
        />
      )}

      {/* ── Instructions modal ── */}
      {showInstructions && <InstructionsModal onClose={() => setShowInstructions(false)} />}

      {/* ── English question modal ── */}
      {activeEnglish && (
        <EnglishModal
          question={activeEnglish.question}
          points={activeEnglish.points}
          teamName={teamNames[activeEnglish.teamId]}
          onResult={closeEnglishQuestion}
        />
      )}
    </div>
  );
}
