import { PieChart as PieChartIcon, AlertTriangle } from 'lucide-react';
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from 'recharts';

const data = [
  { name: 'Housing', value: 1200, color: '#3b82f6' },
  { name: 'Food & Dining', value: 500, color: '#10b981' },
  { name: 'Transport', value: 300, color: '#f59e0b' },
  { name: 'Entertainment', value: 200, color: '#8b5cf6' },
  { name: 'Shopping', value: 400, color: '#ec4899' },
];

export default function Budgets() {
  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ marginBottom: '8px' }}>Budgets</h1>
          <p style={{ color: 'var(--text-muted)' }}>Track where your money is going.</p>
        </div>
        <button className="btn btn-primary">
          <PieChartIcon size={20} />
          Create Budget
        </button>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(300px, 1fr) 2fr', gap: '24px' }}>
        <div className="glass-panel" style={{ padding: '24px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <h3 style={{ margin: '0 0 24px 0', alignSelf: 'flex-start' }}>Expense Breakdown</h3>
          <div style={{ width: '100%', height: '250px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  innerRadius={70}
                  outerRadius={90}
                  paddingAngle={5}
                  dataKey="value"
                  stroke="none"
                >
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: 'var(--surface-solid)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)' }}
                  itemStyle={{ color: 'var(--text-main)' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div style={{ marginTop: '16px', display: 'flex', flexDirection: 'column', gap: '12px', width: '100%' }}>
            {data.map(item => (
              <div key={item.name} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: item.color }} />
                  <span style={{ fontSize: '0.875rem' }}>{item.name}</span>
                </div>
                <span style={{ fontWeight: 500 }}>${item.value}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-panel" style={{ padding: '24px' }}>
          <h3 style={{ margin: '0 0 24px 0' }}>Progress Warning</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <div style={{ background: 'var(--warning-color)', opacity: 0.1, padding: '16px', borderRadius: 'var(--radius-md)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: 'var(--warning-color)' }}>
                <AlertTriangle size={20} />
                <strong>Entertainment Budget Exceeded</strong>
              </div>
              <p style={{ marginTop: '8px', color: 'var(--text-main)', fontSize: '0.875rem', opacity: 0.8 }}>
                You have spent $200 of your $150 budget for Entertainment.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
