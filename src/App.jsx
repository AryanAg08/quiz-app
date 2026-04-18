import { useState } from 'react';
import { subjects } from './data/subjects';
import SubjectMenu from './components/SubjectMenu';
import ModeMenu from './components/ModeMenu';
import Quiz from './components/Quiz';
import './App.css';

export default function App() {
  const [subject, setSubject] = useState(null);
  const [mode, setMode] = useState(null);
  const [theme, setTheme] = useState(() =>
    window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  );

  const toggleTheme = () => setTheme(t => (t === 'dark' ? 'light' : 'dark'));

  return (
    <div className={`app theme-${theme}`}>
      {!subject && (
        <SubjectMenu
          subjects={subjects}
          onSelect={setSubject}
          theme={theme}
          onToggleTheme={toggleTheme}
        />
      )}
      {subject && !mode && (
        <ModeMenu
          subject={subject}
          onSelect={setMode}
          onBack={() => setSubject(null)}
          theme={theme}
          onToggleTheme={toggleTheme}
        />
      )}
      {subject && mode && (
        <Quiz
          subject={subject}
          mode={mode}
          onBack={() => setMode(null)}
          theme={theme}
          onToggleTheme={toggleTheme}
        />
      )}
    </div>
  );
}
