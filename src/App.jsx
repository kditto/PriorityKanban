import { useState, useEffect, useCallback } from 'react';
import { COLUMNS, loadTasks, saveTasks, uid } from './utils';
import Column from './components/Column';
import TaskModal from './components/TaskModal';
import styles from './App.module.css';

export default function App() {
  const [tasks, setTasks]       = useState(() => loadTasks());
  const [filter, setFilter]     = useState('all');
  const [modal, setModal]       = useState(null); // null | { task?: Task }

  useEffect(() => { saveTasks(tasks); }, [tasks]);

  // keyboard shortcut: N = new task
  useEffect(() => {
    function onKey(e) {
      if (modal) return;
      if (document.activeElement.tagName === 'INPUT') return;
      if (document.activeElement.tagName === 'TEXTAREA') return;
      if (e.key === 'n' || e.key === 'N') setModal({});
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [modal]);

  function openAdd() { setModal({}); }

  function handleSave({ title, desc, column, priority }) {
    if (modal?.task) {
      setTasks(ts => ts.map(t =>
        t.id === modal.task.id ? { ...t, title, desc, column, priority } : t
      ));
    } else {
      setTasks(ts => [...ts, { id: uid(), title, desc, column, priority, created: Date.now() }]);
    }
    setModal(null);
  }

  function handleDelete(id) {
    setTasks(ts => ts.filter(t => t.id !== id));
  }

  function handleDrop(e, targetCol) {
    const id = e.dataTransfer.getData('taskId');
    if (!id) return;
    setTasks(ts => ts.map(t => t.id === id ? { ...t, column: targetCol } : t));
  }

  const filtered = useCallback((colId) =>
    tasks
      .filter(t => t.column === colId)
      .filter(t => filter === 'all' || String(t.priority) === filter)
      .sort((a, b) => a.priority - b.priority),
    [tasks, filter]
  );

  const stats = {
    total:    tasks.length,
    critical: tasks.filter(t => t.priority === 1).length,
    high:     tasks.filter(t => t.priority === 2).length,
  };

  const FILTER_OPTS = [
    { value: 'all', label: 'All' },
    { value: '1',   label: 'Critical' },
    { value: '2',   label: 'High' },
    { value: '3',   label: 'Medium' },
    { value: '4',   label: 'Low' },
  ];

  return (
    <>
      <header className={styles.header}>
        <h1 className={styles.logo}>Priority <span>Kanban</span></h1>
        <div className={styles.stats}>
          <Stat value={stats.total}    label="Total"    />
          <Stat value={stats.critical} label="Critical" color="var(--p1-text)" />
          <Stat value={stats.high}     label="High"     color="var(--p2-text)" />
        </div>
      </header>

      <div className={styles.toolbar}>
        <button className={styles.addBtn} onClick={openAdd}>
          <svg width="13" height="13" viewBox="0 0 14 14" fill="none">
            <path d="M7 1v12M1 7h12" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"/>
          </svg>
          Add Task
        </button>
        <span className={styles.filterLabel}>Filter:</span>
        <div className={styles.pills}>
          {FILTER_OPTS.map(o => (
            <button
              key={o.value}
              className={`${styles.pill} ${filter === o.value ? styles.active : ''}`}
              data-p={o.value}
              onClick={() => setFilter(o.value)}
            >
              {o.label}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.board}>
        {COLUMNS.map(col => (
          <Column
            key={col.id}
            col={col}
            tasks={filtered(col.id)}
            onEdit={task => setModal({ task })}
            onDelete={handleDelete}
            onDrop={handleDrop}
          />
        ))}
      </div>

      {modal && (
        <TaskModal
          task={modal.task}
          defaultColumn="short"
          onSave={handleSave}
          onClose={() => setModal(null)}
        />
      )}
    </>
  );
}

function Stat({ value, label, color }) {
  return (
    <div className={styles.stat}>
      <div className={styles.statValue} style={color ? { color } : {}}>{value}</div>
      <div className={styles.statLabel}>{label}</div>
    </div>
  );
}
