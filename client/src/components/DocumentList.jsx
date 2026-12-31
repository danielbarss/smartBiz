import DocumentCard from './DocumentCard.jsx';
import styles from './DocumentList.module.css';

export default function DocumentList({ documents, onDeleteClick, onToggleFavorite }) {
  if (documents.length === 0) {
    return <p className={styles.empty}>לא נמצאו מסמכים תואמים.</p>;
  }

  return (
    <div className={styles.list}>
      {documents.map((doc) => (
        <DocumentCard
          key={doc.id}
          doc={doc}
          onDeleteClick={onDeleteClick}
          onToggleFavorite={onToggleFavorite}
        />
      ))}
    </div>
  );
}