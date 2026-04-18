import ThemeToggle from './ThemeToggle';

export default function SubjectMenu({ subjects, onSelect, theme, onToggleTheme }) {
  return (
    <div className="page">
      <header className="top-bar">
        <span className="site-title">MOOC Quiz</span>
        <ThemeToggle theme={theme} onToggle={onToggleTheme} />
      </header>
      <main className="center-content">
        <h1 className="hero-title">Practice Quizzes</h1>
        <p className="hero-sub">Pick a subject to get started</p>
        <div className="subject-grid">
          {subjects.map(s => (
            <button key={s.id} className="subject-card" onClick={() => onSelect(s)}>
              <span className="subject-name">{s.title}</span>
              <span className="subject-meta">{s.weekCount} weeks · {s.questions.length} questions</span>
            </button>
          ))}
        </div>
      </main>
    </div>
  );
}
