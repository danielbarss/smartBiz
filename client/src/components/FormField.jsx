import styles from './FormField.module.css';

export default function FormField({ label, type = 'text', value, onChange, required = false }) {
  return (
    <div className={styles.field}>
      <label className={styles.label}>{label}</label>
      <input
        type={type}
        className={styles.input}
        value={value}
        onChange={onChange}
        required={required}
      />
    </div>
  );
}