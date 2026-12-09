import { useState } from 'react';
import { formatDate, formatRupiah } from '../utils/format';

export default function TransactionList({
  transactions,
  onEdit,
  onDelete,
  onClearAll,
  onLoadSample,
}) {
  const [search, setSearch] = useState('');
  const [filterType, setFilterType] = useState('all');

  const filtered = transactions.filter((tx) => {
    const matchesType = filterType === 'all' || tx.type === filterType;
    const matchesSearch =
      tx.title.toLowerCase().includes(search.toLowerCase()) ||
      tx.category.toLowerCase().includes(search.toLowerCase());
    return matchesType && matchesSearch;
  });

  const handleDeleteClick = (tx) => {
    if (window.confirm(`Hapus transaksi "${tx.title}"?`)) {
      onDelete(tx.id);
    }
  };

  const handleClearClick = () => {
    if (window.confirm('Hapus semua data transaksi dari LocalStorage?')) {
      onClearAll();
    }
  };

  return (
    <div className="panel">
      <div className="list-header">
        <div>
          <h2 className="panel-title">Riwayat Transaksi</h2>
          <p className="panel-subtitle">
            Menampilkan {filtered.length} dari {transactions.length} transaksi (Read, Update, Delete)
          </p>
        </div>

        <div className="list-actions">
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={onLoadSample}
            title="Muat ulang data contoh untuk demo"
          >
            Muat Contoh
          </button>
          {transactions.length > 0 && (
            <button
              type="button"
              className="btn btn-danger-ghost btn-sm"
              onClick={handleClearClick}
            >
              Hapus Semua
            </button>
          )}
        </div>
      </div>

      <div className="filter-bar">
        <input
          type="search"
          className="search-input"
          placeholder="Cari keterangan atau kategori..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="filter-pills" role="group" aria-label="Filter Tipe">
          <button
            type="button"
            className={`pill-btn ${filterType === 'all' ? 'active' : ''}`}
            onClick={() => setFilterType('all')}
          >
            Semua
          </button>
          <button
            type="button"
            className={`pill-btn ${filterType === 'income' ? 'active' : ''}`}
            onClick={() => setFilterType('income')}
          >
            Pemasukan
          </button>
          <button
            type="button"
            className={`pill-btn ${filterType === 'expense' ? 'active' : ''}`}
            onClick={() => setFilterType('expense')}
          >
            Pengeluaran
          </button>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="empty-state">
          <p className="empty-title">Belum ada transaksi yang sesuai</p>
          <p className="empty-desc">
            Tambahkan transaksi baru lewat form di samping atau klik &ldquo;Muat Contoh&rdquo;.
          </p>
        </div>
      ) : (
        <ul className="tx-list">
          {filtered.map((tx) => (
            <li key={tx.id} className="tx-item">
              <div className="tx-main">
                <span className={`tx-badge ${tx.type === 'income' ? 'badge-income' : 'badge-expense'}`}>
                  {tx.category}
                </span>
                <div className="tx-info">
                  <div className="tx-title">{tx.title}</div>
                  <div className="tx-date">{formatDate(tx.date)}</div>
                </div>
              </div>

              <div className="tx-right">
                <div className={`tx-amount ${tx.type === 'income' ? 'income-text' : 'expense-text'}`}>
                  {tx.type === 'income' ? '+' : '-'} {formatRupiah(tx.amount)}
                </div>
                <div className="tx-buttons">
                  <button
                    type="button"
                    className="btn-icon"
                    onClick={() => onEdit(tx)}
                    aria-label={`Edit ${tx.title}`}
                    title="Edit transaksi"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    className="btn-icon btn-icon-danger"
                    onClick={() => handleDeleteClick(tx)}
                    aria-label={`Hapus ${tx.title}`}
                    title="Hapus transaksi"
                  >
                    Hapus
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
