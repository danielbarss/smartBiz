import Button from './Button.jsx';
import styles from './ConfirmBox.module.css';

export default function ConfirmBox({ message, onConfirm, onCancel }) {
  return (
    <div className={styles.overlay}>
      <div className={styles.box}>
        <p className={styles.message}>{message}</p>
        <div className={styles.actions}>
          <Button variant="danger" onClick={onConfirm}>
            כן, מחק
          </Button>
          <Button onClick={onCancel}>
            ביטול
          </Button>
        </div>
      </div>
    </div>
  );
}