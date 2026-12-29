import Button from './Button.jsx';
import styles from './DocumentCard.module.css';

export default function DocumentCard({ doc, onDeleteClick }) {
  return (
    <div className={styles.card}>
      <div className={styles.top}>
        <span className={styles.docNumber}>{doc.docNumber}</span>
        <span className={styles.status}>{doc.status}</span>
      </div>
      <h3 className={styles.title}>{doc.title}</h3>
      <p className={styles.text}>{doc.clientOrVendor} | {doc.category}</p>
      <p className={styles.text}>
        <strong>סכום:</strong> ₪{doc.amount} (מע"מ: ₪{doc.vat})
      </p>
      <p className={styles.text}>
        <strong>תאריך:</strong> {doc.date} | <strong>פירעון:</strong> {doc.dueDate}
      </p>
      <Button variant="danger" onClick={() => onDeleteClick(doc.id)}>
        מחיקה
      </Button>
    </div>
  );
}