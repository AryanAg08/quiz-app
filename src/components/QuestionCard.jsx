import { useState } from 'react';
import { checkAnswer } from '../utils';

export default function QuestionCard({ index, question, selected, submitted, isPractice, onAnswer }) {
  const [fillInput, setFillInput] = useState(selected || '');
  const isFill = question.type === 'fill';
  const isMulti = question.type === 'multi';

  const isAnswered = isFill
    ? (selected !== null && selected !== '')
    : isMulti
    ? (Array.isArray(selected) && selected.length > 0)
    : selected !== null;

  const isCorrect = checkAnswer(question, selected);
  const showResult = submitted || (isPractice && isAnswered);

  let cardClass = 'q-card';
  if (showResult) {
    if (!isAnswered) cardClass += ' q-skip';
    else if (isCorrect) cardClass += ' q-correct';
    else cardClass += ' q-wrong';
  }

  const badgeLabel = !isAnswered ? '— Skipped' : isCorrect ? '✓ Correct' : '✗ Wrong';
  const badgeCls = !isAnswered ? 'badge-skip' : isCorrect ? 'badge-correct' : 'badge-wrong';

  function handleFillSubmit() {
    if (fillInput.trim()) onAnswer(fillInput.trim());
  }

  function handleMultiToggle(opt) {
    if (showResult) return;
    const current = Array.isArray(selected) ? selected : [];
    const next = current.includes(opt) ? current.filter(x => x !== opt) : [...current, opt];
    onAnswer(next.length ? next : null);
  }

  return (
    <div className={cardClass}>
      <div className="q-header">
        <span className="q-num">Q{index + 1}</span>
        {isMulti && !showResult && <span className="q-type-hint">Select all that apply</span>}
        {showResult && <span className={`q-badge ${badgeCls}`}>{badgeLabel}</span>}
      </div>

      <p className="q-text">{question.q}</p>

      {isFill && (
        <div className="fill-area">
          <input
            className="fill-input"
            type="text"
            value={fillInput}
            onChange={e => setFillInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleFillSubmit()}
            placeholder="Type your answer…"
            disabled={showResult}
          />
          {!showResult && (
            <button className="fill-confirm" onClick={handleFillSubmit} disabled={!fillInput.trim()}>
              Confirm
            </button>
          )}
          {showResult && !isCorrect && (
            <div className="correct-answer">
              Correct: <strong>{Array.isArray(question.a) ? question.a.join(' or ') : question.a}</strong>
              {question.range && <span className="range-hint"> (accepted: {question.range[0]}–{question.range[1]})</span>}
            </div>
          )}
        </div>
      )}

      {(question.type === 'mcq' || !question.type) && (
        <div className="options">
          {question.o.map((opt, oi) => {
            let cls = 'option';
            if (selected === opt) cls += ' selected';
            if (showResult) {
              if (opt === question.a) cls += ' opt-correct';
              else if (selected === opt) cls += ' opt-wrong';
            }
            return (
              <button
                key={oi}
                className={cls}
                onClick={() => !showResult && onAnswer(opt)}
                disabled={showResult && !isPractice}
              >
                <span className="opt-marker">{String.fromCharCode(65 + oi)}</span>
                <span className="opt-text">{opt}</span>
              </button>
            );
          })}
        </div>
      )}

      {isMulti && (
        <div className="options">
          {question.o.map((opt, oi) => {
            const checked = Array.isArray(selected) && selected.includes(opt);
            const isInAnswer = Array.isArray(question.a) && question.a.includes(opt);
            let cls = 'option option-multi';
            if (checked) cls += ' selected';
            if (showResult) {
              if (isInAnswer) cls += ' opt-correct';
              else if (checked) cls += ' opt-wrong';
            }
            return (
              <button
                key={oi}
                className={cls}
                onClick={() => handleMultiToggle(opt)}
                disabled={showResult && !isPractice}
              >
                <span className="opt-marker opt-checkbox">
                  {checked ? (
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                      <path d="M2 6l3 3 5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  ) : null}
                </span>
                <span className="opt-text">{opt}</span>
              </button>
            );
          })}
          {showResult && !isCorrect && (
            <div className="correct-answer">
              Correct: <strong>{question.a.join(', ')}</strong>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
