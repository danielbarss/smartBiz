import { useState } from 'react';
import FormField from './FormField.jsx';
import Button from './Button.jsx';
import styles from './AddDocumentForm.module.css';

export default function AddDocumentForm({ onAdd }) {
  const [title, setTitle] = useState('');
  const [clientOrVendor, setClientOrVendor] = useState('');
  const [category, setCategory] = useState('');
  const [amount, setAmount] = useState('');
  const [type, setType] = useState('invoice');
  const [dueDate, setDueDate] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !amount) return;

    const numericAmount = Number(amount);
    const today = new Date().toISOString().split('T')[0];

    onAdd({
      id: Date.now(),
      docNumber:
        type === 'invoice'
          ? `INV-${Date.now().toString().slice(-4)}`
          : `REC-${Date.now().toString().slice(-4)}`,
      type,
      title,
      clientOrVendor: clientOrVendor || 'לא צוין',
      category: category || 'כללי',
      amount: numericAmount,
      vat: Number((numericAmount * 0.18).toFixed(2)),
      date: today,
      dueDate: dueDate || today,
      status: 'pending',
    });

    setTitle('');
    setClientOrVendor('');
    setCategory('');
    setAmount('');
    setDueDate('');
  };

  return (
    <form onSubmit={handleSubmit} className={styles.form}>
      <h3 className={styles.heading}>הוספת מסמך חדש</h3>
      <FormField
        label="תיאור"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />
      <FormField
        label="לקוח / ספק"
        value={clientOrVendor}
        onChange={(e) => setClientOrVendor(e.target.value)}
      />
      <FormField
        label="קטגוריה"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      />
      <FormField
        label="סכום (₪)"
        type="number"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        required
      />
      <FormField
        label="תאריך פירעון"
        type="date"
        value={dueDate}
        onChange={(e) => setDueDate(e.target.value)}
      />

      <div className={styles.selectRow}>
        <label className={styles.label}>סוג מסמך</label>
        <select
          className={styles.select}
          value={type}
          onChange={(e) => setType(e.target.value)}
        >
          <option value="invoice">חשבונית (invoice)</option>
          <option value="receipt">קבלה (receipt)</option>
        </select>
      </div>

      <Button type="submit">הוסף מסמך</Button>
    </form>
  );
}