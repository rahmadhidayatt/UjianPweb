import { useState } from 'react';
import { CATEGORIES, getTodayISO } from '../utils/format';

export default function TransactionForm({ onAdd }) {
  const [type, setType] = useState('expense');
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState(CATEGORIES.expense[0]);
  const [date, setDate] = useState(getTodayISO());
  const [error, setError] = useState('');

  const handleTypeChange = (newType) => {
    setType(newType);
    setCategory(CATEGORIES[newType][0]);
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

    onAdd({
      id: Date.now().toString(),
      title: title.trim(),
      amount: numericAmount,
      type,
      category,
      date: date || getTodayISO(),
    });

    setTitle('');
    setAmount('');
    setError('');
  };

  return (
    <div className="panel">
      <h2 className="panel-title">Tambah Transaksi</h2>
      <p className="panel-subtitle">Catat pemasukan atau pengeluaran baru (Create)</p>

      <form onSubmit={handleSubmit} className="tx-form">
        <div className="type-toggle" role="group" aria-label="Tipe Transaksi">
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
          <label htmlFor="tx-title">Keterangan</label>
          <input
            id="tx-title"
            type="text"
            placeholder={type === 'expense' ? 'Contoh: Makan Siang' : 'Contoh: Gaji Bulanan'}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            maxLength={60}
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="tx-amount">Nominal (Rp)</label>
            <input
              id="tx-amount"
              type="number"
              min="1"
              step="any"
              placeholder="50000"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label htmlFor="tx-date">Tanggal</label>
            <input
              id="tx-date"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="tx-category">Kategori</label>
          <select
            id="tx-category"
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

        <button type="submit" className="btn btn-primary btn-block">
          + Simpan Transaksi
        </button>
      </form>
    </div>
  );
}
