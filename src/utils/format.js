export const CATEGORIES = {
  income: ['Gaji', 'Freelance', 'Bonus', 'Investasi', 'Lainnya'],
  expense: ['Makan & Minum', 'Transportasi', 'Belanja', 'Tagihan', 'Hiburan', 'Lainnya'],
};

export function formatRupiah(amount) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatDate(dateString) {
  if (!dateString) return '';
  const date = new Date(dateString + 'T00:00:00');
  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(date);
}

export function getTodayISO() {
  return new Date().toISOString().split('T')[0];
}

export const SAMPLE_TRANSACTIONS = [
  {
    id: 'sample-1',
    title: 'Gaji Bulanan',
    amount: 5000000,
    type: 'income',
    category: 'Gaji',
    date: getTodayISO(),
  },
  {
    id: 'sample-2',
    title: 'Belanja Kebutuhan Harian',
    amount: 350000,
    type: 'expense',
    category: 'Belanja',
    date: getTodayISO(),
  },
  {
    id: 'sample-3',
    title: 'Makan Siang & Kopi',
    amount: 65000,
    type: 'expense',
    category: 'Makan & Minum',
    date: getTodayISO(),
  },
  {
    id: 'sample-4',
    title: 'Project Desain Web',
    amount: 1200000,
    type: 'income',
    category: 'Freelance',
    date: getTodayISO(),
  },
];
