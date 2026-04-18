export function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function getWeekSlice(subject, week) {
  // Support variable-size weeks via weekSizes; fallback to fixed 10
  const sizes = subject.weekSizes;
  if (sizes) {
    const start = sizes.slice(0, week - 1).reduce((a, b) => a + b, 0);
    return subject.questions.slice(start, start + sizes[week - 1]);
  }
  const start = (week - 1) * 10;
  return subject.questions.slice(start, start + 10);
}

export function getQuestions(subject, mode) {
  if (mode.type === 'full') return shuffle(subject.questions);
  if (mode.type === 'quick') return shuffle(subject.questions).slice(0, mode.count);
  return shuffle(getWeekSlice(subject, mode.week));
}

export function checkAnswer(question, userAnswer) {
  if (userAnswer === null || userAnswer === undefined) return false;

  if (question.type === 'fill') {
    const norm = s => String(s).trim().toLowerCase();
    // Range check for numeric answers
    if (question.range) {
      const num = parseFloat(userAnswer);
      if (!isNaN(num)) return num >= question.range[0] && num <= question.range[1];
    }
    const correct = question.a;
    if (Array.isArray(correct)) return correct.some(c => norm(c) === norm(userAnswer));
    return norm(correct) === norm(userAnswer);
  }

  if (question.type === 'multi') {
    if (!Array.isArray(userAnswer) || !Array.isArray(question.a)) return false;
    const a = [...userAnswer].sort();
    const b = [...question.a].sort();
    return a.length === b.length && a.every((v, i) => v === b[i]);
  }

  // mcq (default)
  return userAnswer === question.a;
}

export function storageKey(subjectId, mode) {
  if (mode.type === 'full') return `${subjectId}_full`;
  if (mode.type === 'quick') return `${subjectId}_quick_${mode.count}`;
  return `${subjectId}_week_${mode.week}`;
}

export function saveSession(key, data) {
  try { localStorage.setItem(key, JSON.stringify(data)); } catch {}
}

export function loadSession(key) {
  try {
    const s = localStorage.getItem(key);
    return s ? JSON.parse(s) : null;
  } catch { return null; }
}
