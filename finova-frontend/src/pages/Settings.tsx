import { User, Bell, Lock, Paintbrush, Save } from 'lucide-react';

export default function Settings() {
  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
      <header>
        <h1 style={{ marginBottom: '8px' }}>Settings</h1>
        <p style={{ color: 'var(--text-muted)' }}>Manage your personal preferences.</p>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(250px, 1fr) 3fr', gap: '32px', alignItems: 'start' }}>
        <nav className="glass-panel" style={{ padding: '8px' }}>
          {[
            { icon: User, label: 'Profile', active: true },
            { icon: Bell, label: 'Notifications', active: false },
            { icon: Lock, label: 'Security', active: false },
            { icon: Paintbrush, label: 'Appearance', active: false },
          ].map(item => (
            <button
              key={item.label}
              className="btn"
              style={{
                width: '100%',
                justifyContent: 'flex-start',
                padding: '12px 16px',
                background: item.active ? 'var(--surface-hover)' : 'transparent',
                color: item.active ? 'var(--primary-color)' : 'var(--text-muted)',
                marginBottom: '4px'
              }}
            >
              <item.icon size={18} />
              {item.label}
            </button>
          ))}
        </nav>

        <div className="glass-panel" style={{ padding: '32px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <h3>Profile Details</h3>
          
          <div style={{ display: 'flex', gap: '16px' }}>
            <div style={{ flex: 1 }}>
              <label style={{ display: 'block', marginBottom: '8px', color: 'var(--text-muted)', fontSize: '0.875rem' }}>First Name</label>
              <input type="text" defaultValue="John" style={{ width: '100%', padding: '12px', background: 'var(--surface-color)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', color: 'var(--text-main)', outline: 'none' }} />
            </div>
            <div style={{ flex: 1 }}>
              <label style={{ display: 'block', marginBottom: '8px', color: 'var(--text-muted)', fontSize: '0.875rem' }}>Last Name</label>
              <input type="text" defaultValue="Doe" style={{ width: '100%', padding: '12px', background: 'var(--surface-color)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', color: 'var(--text-main)', outline: 'none' }} />
            </div>
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '8px', color: 'var(--text-muted)', fontSize: '0.875rem' }}>Email Address</label>
            <input type="email" defaultValue="johndoe@example.com" style={{ width: '100%', padding: '12px', background: 'var(--surface-color)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', color: 'var(--text-main)', outline: 'none' }} />
          </div>

          <div style={{ marginTop: '16px', display: 'flex', justifyContent: 'flex-end' }}>
            <button className="btn btn-primary">
              <Save size={18} />
              Save Changes
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
