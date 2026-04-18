import cryptoData from './crypto.json';
import plasmaData from './plasma.json';

export const subjects = [
  {
    id: 'cryptography',
    title: 'Cryptography',
    weekCount: cryptoData.length,
    weekLabels: Object.fromEntries(
      cryptoData.map((w, i) => [i + 1, Object.values(w.weekLabels)[0]])
    ),
    // crypto has exactly 10 questions per week — uniform sizing
    weekSizes: cryptoData.map(w => w.questions.length),
    questions: cryptoData.flatMap(w => w.questions),
  },
  {
    id: plasmaData.id,
    title: plasmaData.title,
    weekCount: plasmaData.weekCount,
    weekLabels: plasmaData.weekLabels,
    weekSizes: plasmaData.weekSizes,
    questions: plasmaData.questions,
  },
];
