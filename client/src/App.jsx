import { useState } from 'react';
import { initialDocuments } from './data/documents';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import SearchInput from './components/SearchInput.jsx';
import Filters from './components/Filters.jsx';
import AddDocumentForm from './components/AddDocumentForm.jsx';
import DocumentList from './components/DocumentList.jsx';
import ConfirmBox from './components/ConfirmBox.jsx';
import './App.css';

function App() {
  const [documents, setDocuments] = useState(initialDocuments);
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [dateFilter, setDateFilter] = useState('');
  const [deleteId, setDeleteId] = useState(null);

  // הוספת מסמך חדש (רק דרך setDocuments)
  const handleAddDocument = (newDoc) => {
    setDocuments((prev) => [newDoc, ...prev]);
  };

  // מחיקת מסמך לפי id (רק דרך setDocuments)
  const handleConfirmDelete = () => {
    setDocuments((prev) => prev.filter((doc) => doc.id !== deleteId));
    setDeleteId(null);
  };

  // סינון, חיפוש ומיון של המסמכים (לפי סכום מהגבוה לנמוך)
  const sortedAndFilteredDocuments = documents
    .filter((doc) => {
      const query = searchTerm.toLowerCase();
      const matchesSearch =
        doc.title.toLowerCase().includes(query) ||
        doc.clientOrVendor.toLowerCase().includes(query) ||
        doc.docNumber.toLowerCase().includes(query);

      const matchesType = typeFilter === 'all' || doc.type === typeFilter;
      const matchesStatus = statusFilter === 'all' || doc.status === statusFilter;
      const matchesDate = dateFilter === '' || doc.date === dateFilter;

      return matchesSearch && matchesType && matchesStatus && matchesDate;
    })
    .sort((a, b) => b.amount - a.amount);

  return (
    <div dir="rtl">
      <Header />

      <main className="container">
        <section>
          <h2>Filters</h2>
          <SearchInput value={searchTerm} onChange={setSearchTerm} />
          <Filters
            typeFilter={typeFilter}
            onTypeChange={setTypeFilter}
            statusFilter={statusFilter}
            onStatusChange={setStatusFilter}
            dateFilter={dateFilter}
            onDateChange={setDateFilter}
          />
        </section>

        <section>
          <h2>List</h2>
          <p>סה"כ מסמכים מוצגים: {sortedAndFilteredDocuments.length}</p>
          <DocumentList
            documents={sortedAndFilteredDocuments}
            onDeleteClick={(id) => setDeleteId(id)}
          />
        </section>

        <section>
          <h2>Form</h2>
          <AddDocumentForm onAdd={handleAddDocument} />
        </section>
      </main>

      {deleteId !== null && (
        <ConfirmBox
          message="האם אתה בטוח שברצונך למחוק את המסמך?"
          onConfirm={handleConfirmDelete}
          onCancel={() => setDeleteId(null)}
        />
      )}

      <Footer />
    </div>
  );
}

export default App;