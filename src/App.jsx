import { useEffect, useState } from 'react';
import EditModal from './components/EditModal';
import SummaryCards from './components/SummaryCards';
import TransactionForm from './components/TransactionForm';
import TransactionList from './components/TransactionList';
import { SAMPLE_TRANSACTIONS } from './utils/format';

const STORAGE_KEY = 'dompetku_transactions';

function loadInitialTransactions() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved !== null) {
      return JSON.parse(saved);
    }
    return SAMPLE_TRANSACTIONS;
  } catch {
    return SAMPLE_TRANSACTIONS;
  }
}

export default function App() {
  const [transactions, setTransactions] = useState(loadInitialTransactions);
  const [editingTx, setEditingTx] = useState(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
  }, [transactions]);

  const totalIncome = transactions
    .filter((tx) => tx.type === 'income')
    .reduce((sum, tx) => sum + tx.amount, 0);

  const totalExpense = transactions
    .filter((tx) => tx.type === 'expense')
    .reduce((sum, tx) => sum + tx.amount, 0);

  const balance = totalIncome - totalExpense;

  // CREATE
  const handleAdd = (newTx) => {
    setTransactions((prev) => [newTx, ...prev]);
  };

  // UPDATE
  const handleUpdate = (updatedTx) => {
    setTransactions((prev) =>
      prev.map((tx) => (tx.id === updatedTx.id ? updatedTx : tx))
    );
    setEditingTx(null);
  };

  // DELETEe
  const handleDelete = (id) => {
    setTransactions((prev) => prev.filter((tx) => tx.id !== id));
  };

  const handleClearAll = () => {
    setTransactions([]);
  };

  const handleLoadSample = () => {
    setTransactions(SAMPLE_TRANSACTIONS);
  };

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="brand">
          <div className="brand-logo" aria-hidden="true">
            Rp
          </div>
          <div>
            <h1 className="brand-title">DompetKu</h1>
            <p className="brand-subtitle">Aplikasi Pencatat Keuangan Pribadi (ReactJS + LocalStorage)</p>
          </div>
        </div>
        <div className="storage-pill" title="Data otomatis tersimpan di browser">
          <span className="storage-dot" />
          LocalStorage Aktif
        </div>
      </header>

      <main className="app-main">
        <SummaryCards
          totalIncome={totalIncome}
          totalExpense={totalExpense}
          balance={balance}
        />

        <div className="workspace-grid">
          <aside className="workspace-sidebar">
            <TransactionForm onAdd={handleAdd} />
          </aside>

          <section className="workspace-content">
            <TransactionList
              transactions={transactions}
              onEdit={setEditingTx}
              onDelete={handleDelete}
              onClearAll={handleClearAll}
              onLoadSample={handleLoadSample}
            />
          </section>
        </div>
      </main>

      <footer className="app-footer">
        <p>Tugas Akhir Pemrograman Web • Implementasi ReactJS, CSS Modern &amp; CRUD LocalStorage</p>
      </footer>

      {editingTx && (
        <EditModal
          transaction={editingTx}
          onSave={handleUpdate}
          onClose={() => setEditingTx(null)}
        />
      )}
    </div>
  );
}
