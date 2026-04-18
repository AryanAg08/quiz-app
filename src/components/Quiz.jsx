import { useState, useEffect } from 'react';
import { subjects } from '../data/subjects';
import { getQuestions, checkAnswer, storageKey, saveSession, loadSession } from '../utils';
import QuestionCard from './QuestionCard';
import ThemeToggle from './ThemeToggle';

export default function Quiz({ subject, mode, onBack, theme, onToggleTheme }) {
  const key = storageKey(subject.id, mode);
  const [qs, setQs] = useState([]);
  const [answers, setAnswers] = useState([]);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const saved = loadSession(key);
    if (saved) {
      setQs(saved.questions);
      setAnswers(saved.answers);
      setSubmitted(saved.submitted);
    } else {
      const q = getQuestions(subject, mode);
      const a = Array(q.length).fill(null);
      setQs(q);
      setAnswers(a);
      setSubmitted(false);
      saveSession(key, { questions: q, answers: a, submitted: false });
    }
  }, [key]);

  function handleAnswer(idx, val) {
    if (submitted && !mode.practice) return;
    const next = [...answers];
    next[idx] = val;
    setAnswers(next);
    if (mode.practice) {
      saveSession(key, { questions: qs, answers: next, submitted });
    }
  }

  function handleSubmit() {
    setSubmitted(true);
    saveSession(key, { questions: qs, answers, submitted: true });
  }

  function handleReset() {
    const q = getQuestions(subject, mode);
    const a = Array(q.length).fill(null);
    setQs(q);
    setAnswers(a);
    setSubmitted(false);
    saveSession(key, { questions: q, answers: a, submitted: false });
  }

  const score = qs.reduce((acc, q, i) => acc + (checkAnswer(q, answers[i]) ? 1 : 0), 0);

  const answered = answers.filter(a => a !== null && !(Array.isArray(a) && a.length === 0)).length;
  const progress = qs.length ? (answered / qs.length) * 100 : 0;

  const modeLabel =
    mode.type === 'full' ? 'Full Mock Test' :
    mode.type === 'quick' ? `Quick Quiz (${mode.count}Q)` :
    `Week ${mode.week}: ${subject.weekLabels[mode.week]}`;

  if (!qs.length) return <div className="page"><div className="loading">Loading…</div></div>;

  return (
    <div className="page">
      <header className="quiz-header">
        <div className="quiz-header-left">
          <button className="btn-back" onClick={onBack}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
          </button>
          <div>
            <div className="quiz-title">{subject.title}</div>
            <div className="quiz-sub">{modeLabel}{submitted ? ` · Score: ${score}/${qs.length} (${Math.round(score/qs.length*100)}%)` : ` · ${answered}/${qs.length} answered`}</div>
          </div>
        </div>
        <div className="quiz-header-right">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
        </div>
        <div className="progress-bar">
          <div
            className={`progress-fill ${submitted ? (score/qs.length >= 0.6 ? 'pass' : 'fail') : ''}`}
            style={{ width: submitted ? `${score/qs.length*100}%` : `${progress}%` }}
          />
        </div>
      </header>

      <main className="quiz-main">
        {submitted && (
          <div className={`score-banner ${score/qs.length >= 0.6 ? 'score-pass' : 'score-fail'}`}>
            <span className="score-emoji">{score/qs.length >= 0.6 ? '🎉' : '📖'}</span>
            <span className="score-text">{score}/{qs.length} — {Math.round(score/qs.length*100)}%</span>
            <button className="btn-retry" onClick={handleReset}>Try Again</button>
          </div>
        )}

        <div className="questions-list">
          {qs.map((q, i) => (
            <QuestionCard
              key={i}
              index={i}
              question={q}
              selected={answers[i]}
              submitted={submitted}
              isPractice={mode.practice}
              onAnswer={val => handleAnswer(i, val)}
            />
          ))}
        </div>

        {!submitted && (
          <div className="submit-row">
            {answered < qs.length && (
              <span className="unanswered-hint">{qs.length - answered} question{qs.length - answered !== 1 ? 's' : ''} unanswered</span>
            )}
            <button className="btn-submit" onClick={handleSubmit}>
              Submit Quiz
            </button>
          </div>
        )}
      </main>
    </div>
  );
}
