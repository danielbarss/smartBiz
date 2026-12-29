export default function SearchInput({ value, onChange }) {
  return (
    <input
      type="text"
      placeholder="חיפוש לפי שם, לקוח/ספק או מספר מסמך..."
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}