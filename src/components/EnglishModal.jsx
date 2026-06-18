import { useState } from 'react';
import { C } from '../App';

export default function EnglishModal({ question, points, teamName, onResult }) {
  const [decision, setDecision] = useState(null); // null | 'correct' | 'incorrect'

  const typeLabel = question.type === 'fill' ? 'Fill in the Blank' : 'Find the Mistake';
  const typeColor = question.type === 'fill' ? '#5A8FA3' : '#8A6FA3';

  const handleDecision = (correct) => {
    setDecision(correct ? 'correct' : 'incorrect');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-6"
      style={{ background: 'rgba(10,18,28,0.92)', backdropFilter: 'blur(6px)' }}
    >
      <div
        className="w-full max-w-3xl rounded-3xl p-8 flex flex-col gap-6"
        style={{
          backgroundColor: '#13242E',
          border: '1.5px solid #2a3a44',
          boxShadow: '0 32px 64px rgba(0,0,0,0.65)',
        }}
      >
        {/* ── Header ── */}
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div
              className="px-3 py-1 rounded-lg text-xs font-bold uppercase tracking-widest"
              style={{ backgroundColor: typeColor + '22', border: `1px solid ${typeColor}`, color: typeColor,
                       fontFamily: "'Barlow Condensed', sans-serif" }}
            >
              {typeLabel}
            </div>
            <div className="text-2xl font-black" style={{ color: '#FDF8EB', fontFamily: "'Barlow Condensed', sans-serif" }}>
              {points} pts
            </div>
          </div>
          <div
            className="px-4 py-2 rounded-xl text-sm"
            style={{ backgroundColor: '#1E3A4A', border: `1px solid ${C.accentDim}`, color: C.accent,
                     fontFamily: "'DM Sans', sans-serif" }}
          >
            🇬🇧 English Question — {teamName}'s Turn
          </div>
        </div>

        {/* ── Question ── */}
        <div
          className="rounded-2xl px-8 py-6 text-center text-2xl leading-relaxed whitespace-pre-line"
          style={{ backgroundColor: '#1a2e3a', border: '1px solid #2a4050', color: C.text,
                   fontFamily: "'DM Sans', sans-serif" }}
        >
          {question.question}
        </div>

        {/* ── Answer reveal — only after decision ── */}
        {decision && (
          <div
            className="rounded-2xl px-6 py-5 flex flex-col gap-2"
            style={{
              backgroundColor: decision === 'correct' ? '#1a2a1a' : '#2a1a1a',
              border: `1px solid ${decision === 'correct' ? '#2a4a2a' : '#4a2a2a'}`,
            }}
          >
            <span
              className="text-xs font-bold uppercase tracking-widest"
              style={{ color: decision === 'correct' ? '#6fcf6a' : '#cf8a8a',
                       fontFamily: "'Barlow Condensed', sans-serif" }}
            >
              {decision === 'correct' ? '✅ Correct Answer' : '❌ Correct Answer (for reference)'}
            </span>
            <p
              className="text-xl font-semibold whitespace-pre-line"
              style={{ color: decision === 'correct' ? '#a8e6a0' : '#e0a8a8',
                       fontFamily: "'DM Sans', sans-serif", margin: 0 }}
            >
              {question.answer}
            </p>
            <p
              className="text-sm leading-relaxed"
              style={{ color: C.textDim, fontFamily: "'DM Sans', sans-serif", margin: 0 }}
            >
              💡 {question.hint}
            </p>
          </div>
        )}

        {/* ── Buttons ── */}
        {!decision ? (
          /* Phase 1 — teacher decides */
          <div className="flex gap-4 pt-1">
            <button
              onClick={() => handleDecision(true)}
              className="flex-1 py-4 rounded-2xl text-xl font-black cursor-pointer transition-all"
              style={{ backgroundColor: '#1a3a1a', border: '2px solid #4a8a47', color: '#6fcf6a',
                       fontFamily: "'Barlow Condensed', sans-serif" }}
              onMouseEnter={e => { e.currentTarget.style.backgroundColor = '#234a23'; e.currentTarget.style.transform = 'scale(1.02)'; }}
              onMouseLeave={e => { e.currentTarget.style.backgroundColor = '#1a3a1a'; e.currentTarget.style.transform = 'scale(1)'; }}
            >
              ✅ Correct
            </button>
            <button
              onClick={() => handleDecision(false)}
              className="flex-1 py-4 rounded-2xl text-xl font-black cursor-pointer transition-all"
              style={{ backgroundColor: '#3a1515', border: '2px solid #7a3030', color: '#cf8a8a',
                       fontFamily: "'Barlow Condensed', sans-serif" }}
              onMouseEnter={e => { e.currentTarget.style.backgroundColor = '#4a1e1e'; e.currentTarget.style.transform = 'scale(1.02)'; }}
              onMouseLeave={e => { e.currentTarget.style.backgroundColor = '#3a1515'; e.currentTarget.style.transform = 'scale(1)'; }}
            >
              ❌ Incorrect
            </button>
          </div>
        ) : (
          /* Phase 2 — show result and close */
          <button
            onClick={() => onResult(decision === 'correct')}
            className="py-4 rounded-2xl text-xl font-black cursor-pointer transition-all"
            style={{ backgroundColor: C.accent, color: '#1A1A1D',
                     fontFamily: "'Barlow Condensed', sans-serif" }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.02)'; }}
            onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1)'; }}
          >
            {decision === 'correct'
              ? `Continue — +${points} pts to ${teamName} →`
              : 'Continue — No points →'}
          </button>
        )}
      </div>
    </div>
  );
}
