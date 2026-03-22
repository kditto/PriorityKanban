import { PRIORITY_LABELS } from '../utils';
import styles from './TaskCard.module.css';

export default function TaskCard({ task, onEdit, onDelete, onDragStart, onDragEnd }) {
  const d = new Date(task.created);
  const dateStr = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

  return (
    <div
      className={styles.card}
      data-priority={task.priority}
      draggable
      onDragStart={e => onDragStart(e, task.id)}
      onDragEnd={onDragEnd}
    >
      <div className={styles.top}>
        <div className={styles.title}>{task.title}</div>
        <div className={styles.actions}>
          <button className={styles.btn} title="Edit" onClick={() => onEdit(task)}>✎</button>
          <button className={`${styles.btn} ${styles.delete}`} title="Delete" onClick={() => onDelete(task.id)}>✕</button>
        </div>
      </div>
      {task.desc && <div className={styles.desc}>{task.desc}</div>}
      <div className={styles.footer}>
        <span className={styles.badge}>{PRIORITY_LABELS[task.priority]}</span>
        <span className={styles.date}>{dateStr}</span>
      </div>
    </div>
  );
}
