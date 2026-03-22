export const PRIORITY_LABELS = { 1: 'Critical', 2: 'High', 3: 'Medium', 4: 'Low' };
export const COLUMNS = [
  { id: 'short',  label: 'Short Term',  sub: 'days – weeks',    color: '#6c63ff' },
  { id: 'medium', label: 'Medium Term', sub: 'weeks – months',  color: '#00bcd4' },
  { id: 'long',   label: 'Long Term',   sub: 'months – year+',  color: '#ab47bc' },
];

export function uid() {
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}

export function loadTasks() {
  try {
    const raw = localStorage.getItem('pk-tasks');
    if (raw) return JSON.parse(raw);
  } catch {}
  return [
    { id: uid(), title: 'Get auto insurance quotes', desc: 'Compare at least 3 providers', column: 'short',  priority: 2, created: Date.now() },
    { id: uid(), title: 'Organize the garage',       desc: 'Donate unused items, buy shelving', column: 'medium', priority: 3, created: Date.now() - 86400000 },
    { id: uid(), title: 'Open a Roth IRA',           desc: 'Research Fidelity vs Vanguard',     column: 'long',   priority: 1, created: Date.now() - 172800000 },
    { id: uid(), title: 'Schedule annual physical',  desc: '',                                   column: 'short',  priority: 1, created: Date.now() - 259200000 },
    { id: uid(), title: 'Learn basic Spanish',       desc: 'Duolingo 15 min/day',               column: 'long',   priority: 4, created: Date.now() - 345600000 },
  ];
}

export function saveTasks(tasks) {
  localStorage.setItem('pk-tasks', JSON.stringify(tasks));
}
