import styles from './Filters.module.css';

export default function Filters({ typeFilter, onTypeChange, statusFilter, onStatusChange }) {
  return (
    <div className={styles.filters}>
      <select
        className={styles.select}
        value={typeFilter}
        onChange={(e) => onTypeChange(e.target.value)}
      >
        <option value="all">כל הסוגים</option>
        <option value="invoice">חשבוניות (invoice)</option>
        <option value="receipt">קבלות (receipt)</option>
      </select>

      <select
        className={styles.select}
        value={statusFilter}
        onChange={(e) => onStatusChange(e.target.value)}
      >
        <option value="all">כל הסטטוסים</option>
        <option value="paid">שולם (paid)</option>
        <option value="pending">ממתין (pending)</option>
        <option value="overdue">באיחור (overdue)</option>
      </select>
    </div>
  );
}