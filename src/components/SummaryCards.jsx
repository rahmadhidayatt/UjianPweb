import { formatRupiah } from '../utils/format';

export default function SummaryCards({ totalIncome, totalExpense, balance }) {
  const expenseRatio =
    totalIncome > 0 ? Math.min(Math.round((totalExpense / totalIncome) * 100), 100) : 0;

  return (
    <section className="summary-section" aria-label="Ringkasan Keuangan">
      <div className="summary-grid">
        <div className="summary-card balance-card">
          <div className="card-label">Total Saldo</div>
          <div className={`card-value ${balance < 0 ? 'negative' : ''}`}>
            {formatRupiah(balance)}
          </div>
          <div className="card-hint">Pemasukan dikurangi pengeluaran</div>
        </div>

        <div className="summary-card income-card">
          <div className="card-label">
            <span className="dot dot-income" />
            Total Pemasukan
          </div>
          <div className="card-value income-text">{formatRupiah(totalIncome)}</div>
          <div className="card-hint">Akumulasi dana masuk</div>
        </div>

        <div className="summary-card expense-card">
          <div className="card-label">
            <span className="dot dot-expense" />
            Total Pengeluaran
          </div>
          <div className="card-value expense-text">{formatRupiah(totalExpense)}</div>
          <div className="card-hint">Akumulasi dana keluar</div>
        </div>
      </div>

      {totalIncome > 0 && (
        <div className="ratio-bar-card">
          <div className="ratio-header">
            <span>Rasio Pengeluaran terhadap Pemasukan</span>
            <strong>{expenseRatio}%</strong>
          </div>
          <div className="ratio-track">
            <div
              className={`ratio-fill ${expenseRatio > 80 ? 'ratio-danger' : ''}`}
              style={{ width: `${expenseRatio}%` }}
            />
          </div>
        </div>
      )}
    </section>
  );
}
