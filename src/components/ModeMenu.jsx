import { useState } from 'react';
import ThemeToggle from './ThemeToggle';

const QUICK_COUNTS = [5, 10, 20];

export default function ModeMenu({ subject, onSelect, onBack, theme, onToggleTheme }) {
  const [practice, setPractice] = useState(false);

  function pick(mode) {
    onSelect({ ...mode, subject: subject.id, practice });
  }

  return (
    <div className="page">
      <header className="top-bar">
        <button className="btn-back" onClick={onBack}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M19 12H5M12 19l-7-7 7-7" />
          </svg>
          Back
        </button>
        <ThemeToggle theme={theme} onToggle={onToggleTheme} />
      </header>

      <main className="mode-main">
        <h1 className="mode-title">{subject.title}</h1>

        <div className="practice-toggle-row">
          <span className="practice-label">Practice mode</span>
          <button
            className={`toggle-pill ${practice ? 'on' : 'off'}`}
            onClick={() => setPractice(p => !p)}
            aria-pressed={practice}
          >
            <span className="toggle-knob" />
          </button>
          <span className="practice-hint">
            {practice ? 'Answer revealed after each pick' : 'Submit when done to see results'}
          </span>
        </div>

        <section className="mode-section">
          <h2 className="mode-section-title">Full Mock Test</h2>
          <p className="mode-section-sub">All {subject.questions.length} questions · all weeks · shuffled</p>
          <button className="mode-card mode-full" onClick={() => pick({ type: 'full' })}>
            <span className="mode-card-title">Start Full Test</span>
            <span className="mode-card-badge">{subject.questions.length} Q</span>
          </button>
        </section>

        <section className="mode-section">
          <h2 className="mode-section-title">Quick Quiz</h2>
          <p className="mode-section-sub">Random questions from the entire bank</p>
          <div className="mode-grid">
            {QUICK_COUNTS.map(n => (
              <button key={n} className="mode-card mode-quick" onClick={() => pick({ type: 'quick', count: n })}>
                <span className="mode-card-title">{n} Questions</span>
                <span className="mode-card-desc">Random · shuffled</span>
              </button>
            ))}
          </div>
        </section>

        <section className="mode-section">
          <h2 className="mode-section-title">Week-wise Test</h2>
          <p className="mode-section-sub">10 questions per week</p>
          <div className="week-grid">
            {Array.from({ length: subject.weekCount }, (_, i) => i + 1).map(w => (
              <button key={w} className="week-card" onClick={() => pick({ type: 'week', week: w })}>
                <span className="week-num">Week {w}</span>
                <span className="week-label">{subject.weekLabels[w]}</span>
              </button>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
