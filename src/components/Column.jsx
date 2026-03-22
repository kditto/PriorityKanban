import { useState } from 'react';
import TaskCard from './TaskCard';
import styles from './Column.module.css';

export default function Column({ col, tasks, onEdit, onDelete, onDrop }) {
  const [dragOver, setDragOver] = useState(false);

  return (
    <div className={styles.column}>
      <div className={styles.header}>
        <div className={styles.dot} style={{ background: col.color }} />
        <div>
          <div className={styles.title}>{col.label}</div>
          <div className={styles.sub}>{col.sub}</div>
        </div>
        <span className={styles.count}>{tasks.length}</span>
      </div>

      <div
        className={`${styles.body} ${dragOver ? styles.dragOver : ''}`}
        onDragOver={e => { e.preventDefault(); setDragOver(true); }}
        onDragLeave={() => setDragOver(false)}
        onDrop={e => { setDragOver(false); onDrop(e, col.id); }}
      >
        {tasks.length === 0 ? (
          <div className={styles.empty}>
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <rect x="3" y="3" width="18" height="18" rx="3"/>
              <path d="M8 12h8M12 8v8"/>
            </svg>
            No tasks here
          </div>
        ) : (
          tasks.map(task => (
            <TaskCard
              key={task.id}
              task={task}
              onEdit={onEdit}
              onDelete={onDelete}
              onDragStart={(e, id) => e.dataTransfer.setData('taskId', id)}
              onDragEnd={() => {}}
            />
          ))
        )}
      </div>
    </div>
  );
}
