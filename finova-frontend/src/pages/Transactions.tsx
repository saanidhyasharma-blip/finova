import { Plus, ArrowDownRight, ArrowUpRight, Search } from 'lucide-react';

const mockTransactions = [
  { id: 1, type: 'expense', amount: 120.50, category: 'Groceries', date: '2026-04-12', description: 'Whole Foods Market' },
  { id: 2, type: 'income', amount: 3200.00, category: 'Salary', date: '2026-04-01', description: 'Tech Corp Inc.' },
  { id: 3, type: 'expense', amount: 45.00, category: 'Entertainment', date: '2026-04-10', description: 'Netflix Subscription' },
  { id: 4, type: 'expense', amount: 80.00, category: 'Transport', date: '2026-04-09', description: 'Uber Rides' },
  { id: 5, type: 'expense', amount: 1200.00, category: 'Housing', date: '2026-04-05', description: 'Monthly Rent' },
];

export default function Transactions() {
  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ marginBottom: '8px' }}>Transactions</h1>
          <p style={{ color: 'var(--text-muted)' }}>Manage your incomes and expenses.</p>
        </div>
        <button className="btn btn-primary">
          <Plus size={20} />
          Add Transaction
        </button>
      </header>

      <div className="glass-panel" style={{ padding: '24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
          <h3 style={{ margin: 0 }}>Recent History</h3>
          <div style={{ position: 'relative' }}>
            <Search size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input 
              type="text" 
              placeholder="Search..." 
              style={{
                background: 'var(--surface-color)',
                border: '1px solid var(--border-color)',
                borderRadius: 'var(--radius-md)',
                color: 'var(--text-main)',
                padding: '10px 12px 10px 36px',
                outline: 'none',
                width: '240px'
              }}
            />
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {mockTransactions.map((tx) => (
            <div 
              key={tx.id} 
              style={{ 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'space-between',
                padding: '16px',
                background: 'var(--surface-hover)',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--border-color)'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <div style={{ 
                  background: tx.type === 'income' ? 'var(--success-bg)' : 'var(--danger-bg)',
                  padding: '12px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  {tx.type === 'income' ? (
                    <ArrowUpRight size={20} color="var(--success-color)" />
                  ) : (
                    <ArrowDownRight size={20} color="var(--danger-color)" />
                  )}
                </div>
                <div>
                  <h4 style={{ margin: '0 0 4px 0', fontSize: '1rem', fontWeight: 500 }}>{tx.description}</h4>
                  <span style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>{tx.category} • {tx.date}</span>
                </div>
              </div>
              <div style={{ 
                fontSize: '1.125rem', 
                fontWeight: 600,
                color: tx.type === 'income' ? 'var(--success-color)' : 'var(--text-main)'
              }}>
                {tx.type === 'income' ? '+' : '-'}${tx.amount.toFixed(2)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
