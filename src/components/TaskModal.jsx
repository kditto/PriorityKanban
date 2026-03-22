import { useState, useEffect } from 'react';
import { PRIORITY_LABELS, COLUMNS } from '../utils';
import styles from './TaskModal.module.css';

const PRIORITIES = [1, 2, 3, 4];

export default function TaskModal({ task, defaultColumn, onSave, onClose }) {
  const [title, setTitle]       = useState('');
  const [desc, setDesc]         = useState('');
  const [column, setColumn]     = useState(defaultColumn || 'short');
  const [priority, setPriority] = useState(1);

  useEffect(() => {
    if (task) {
      setTitle(task.title);
      setDesc(task.desc || '');
      setColumn(task.column);
      setPriority(task.priority);
    } else {
      setTitle(''); setDesc(''); setColumn(defaultColumn || 'short'); setPriority(1);
    }
  }, [task, defaultColumn]);

  function handleSave() {
    if (!title.trim()) return;
    onSave({ title: title.trim(), desc: desc.trim(), column, priority });
  }

  function handleKey(e) {
    if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') handleSave();
    if (e.key === 'Escape') onClose();
  }

  return (
    <div className={styles.overlay} onClick={e => e.target === e.currentTarget && onClose()} onKeyDown={handleKey}>
      <div className={styles.modal}>
        <h2 className={styles.heading}>{task ? 'Edit Task' : 'Add Task'}</h2>

        <div className={styles.group}>
          <label>Task Title *</label>
          <input
            autoFocus
            value={title}
            onChange={e => setTitle(e.target.value)}
            placeholder="e.g. Get auto insurance quotes"
            maxLength={120}
          />
        </div>

        <div className={styles.group}>
          <label>Description (optional)</label>
          <textarea
            value={desc}
            onChange={e => setDesc(e.target.value)}
            placeholder="Add any notes or details..."
          />
        </div>

        <div className={styles.group}>
          <label>Time Horizon</label>
          <select value={column} onChange={e => setColumn(e.target.value)}>
            {COLUMNS.map(c => (
              <option key={c.id} value={c.id}>{c.label} ({c.sub})</option>
            ))}
          </select>
        </div>

        <div className={styles.group}>
          <label>Priority</label>
          <div className={styles.priorityGrid}>
            {PRIORITIES.map(p => (
              <button
                key={p}
                className={`${styles.priorityOption} ${priority === p ? styles.selected : ''}`}
                data-p={p}
                onClick={() => setPriority(p)}
                type="button"
              >
                <span className={styles.dot} />
                {PRIORITY_LABELS[p]}
              </button>
            ))}
          </div>
        </div>

        <div className={styles.actions}>
          <button className={styles.cancel} onClick={onClose}>Cancel</button>
          <button className={styles.save} onClick={handleSave}>Save Task</button>
        </div>
      </div>
    </div>
  );
}
