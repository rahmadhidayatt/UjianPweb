import { useState } from 'react';
import { CATEGORIES } from '../utils/format';

export default function EditModal({ transaction, onSave, onClose }) {
  const [type, setType] = useState(transaction.type);
  const [title, setTitle] = useState(transaction.title);
  const [amount, setAmount] = useState(String(transaction.amount));
  const [category, setCategory] = useState(transaction.category);
  const [date, setDate] = useState(transaction.date);
  const [error, setError] = useState('');

  const handleTypeChange = (newType) => {
    setType(newType);
    if (!CATEGORIES[newType].includes(category)) {
      setCategory(CATEGORIES[newType][0]);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const numericAmount = Number(amount);

    if (!title.trim()) {
      setError('Keterangan transaksi wajib diisi.');
      return;
    }
    if (!numericAmount || numericAmount <= 0) {
      setError('Nominal harus lebih besar dari 0.');
      return;
    }

    onSave({
      ...transaction,
      type,
      title: title.trim(),
      amount: numericAmount,
      category,
      date,
    });
  };

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>Edit Transaksi</h3>
          <button type="button" className="modal-close" onClick={onClose} aria-label="Tutup">
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit} className="tx-form">
          <div className="type-toggle">
            <button
              type="button"
              className={`toggle-btn ${type === 'expense' ? 'active-expense' : ''}`}
              onClick={() => handleTypeChange('expense')}
            >
              Pengeluaran
            </button>
            <button
              type="button"
              className={`toggle-btn ${type === 'income' ? 'active-income' : ''}`}
              onClick={() => handleTypeChange('income')}
            >
              Pemasukan
            </button>
          </div>

          <div className="form-group">
            <label htmlFor="edit-title">Keterangan</label>
            <input
              id="edit-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              maxLength={60}
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="edit-amount">Nominal (Rp)</label>
              <input
                id="edit-amount"
                type="number"
                min="1"
                step="any"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label htmlFor="edit-date">Tanggal</label>
              <input
                id="edit-date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="edit-category">Kategori</label>
            <select
              id="edit-category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              {CATEGORIES[type].map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          {error && <div className="form-error">{error}</div>}

          <div className="modal-actions">
            <button type="button" className="btn btn-ghost" onClick={onClose}>
              Batal
            </button>
            <button type="submit" className="btn btn-primary">
              Simpan Perubahan
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
