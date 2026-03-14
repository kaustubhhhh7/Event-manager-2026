import { useState } from 'react';
import { LogOut, Users, Image as ImageIcon, Briefcase, MessageSquare, LayoutDashboard } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('Overview');

  const inquiries = [
    { id: 1, name: 'Anjali Sharma', date: 'Oct 15, 2026', type: 'Wedding', status: 'Pending' },
    { id: 2, name: 'Rohan Gupta', date: 'Nov 2, 2026', type: 'Corporate', status: 'Approved' },
    { id: 3, name: 'Sneha Patel', date: 'Dec 12, 2026', type: 'Birthday', status: 'Contacted' },
  ];

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#f5f5f5' }}>
      
      {/* Sidebar */}
      <aside style={{ width: '250px', background: 'var(--color-maroon-dark)', color: 'var(--color-cream)', display: 'flex', flexDirection: 'column' }}>
        <div style={{ padding: '2rem 1rem', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
          <h2 style={{ color: 'var(--color-gold)', margin: 0 }}>EM Admin</h2>
        </div>
        
        <nav style={{ flex: 1, padding: '1rem 0' }}>
          {[
            { name: 'Overview', icon: <LayoutDashboard size={20} /> },
            { name: 'Inquiries', icon: <MessageSquare size={20} /> },
            { name: 'Services', icon: <Briefcase size={20} /> },
            { name: 'Gallery', icon: <ImageIcon size={20} /> },
            { name: 'Customers', icon: <Users size={20} /> },
          ].map(item => (
            <div 
              key={item.name}
              onClick={() => setActiveTab(item.name)}
              style={{
                padding: '1rem 1.5rem',
                display: 'flex',
                alignItems: 'center',
                gap: '1rem',
                cursor: 'pointer',
                background: activeTab === item.name ? 'rgba(212, 175, 55, 0.1)' : 'transparent',
                borderLeft: activeTab === item.name ? '4px solid var(--color-gold)' : '4px solid transparent',
                color: activeTab === item.name ? 'var(--color-gold)' : 'var(--color-cream)'
              }}
            >
              {item.icon}
              {item.name}
            </div>
          ))}
        </nav>

        <div 
          onClick={() => navigate('/')}
          style={{ padding: '1rem 1.5rem', display: 'flex', alignItems: 'center', gap: '1rem', cursor: 'pointer', borderTop: '1px solid rgba(255,255,255,0.1)', color: '#ff6b6b' }}
        >
          <LogOut size={20} />
          Logout & Return
        </div>
      </aside>

      {/* Main Content */}
      <main style={{ flex: 1, padding: '2rem' }}>
        <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
          <h1 style={{ color: 'var(--color-maroon)', margin: 0 }}>{activeTab}</h1>
          <div style={{ background: 'white', padding: '0.5rem 1rem', borderRadius: '20px', boxShadow: '0 2px 5px rgba(0,0,0,0.05)', fontWeight: 600 }}>
            Welcome, Admin
          </div>
        </header>

        {activeTab === 'Overview' && (
          <>
            {/* Stats Cards */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
              {[
                { title: 'Total Inquiries', value: '124', color: '#4facfe' },
                { title: 'Upcoming Events', value: '18', color: '#43e97b' },
                { title: 'Gallery Images', value: '86', color: '#fa709a' },
                { title: 'New Messages', value: '5', color: '#f6d365' },
              ].map(stat => (
                <div key={stat.title} style={{ background: 'white', padding: '1.5rem', borderRadius: '10px', boxShadow: '0 4px 15px rgba(0,0,0,0.05)', borderLeft: `5px solid ${stat.color}` }}>
                  <h4 style={{ color: '#888', margin: '0 0 0.5rem 0', fontWeight: 500 }}>{stat.title}</h4>
                  <p style={{ margin: 0, fontSize: '2rem', fontWeight: 700, color: 'var(--color-maroon-dark)' }}>{stat.value}</p>
                </div>
              ))}
            </div>

            {/* Recent Inquiries Table */}
            <div style={{ background: 'white', borderRadius: '10px', boxShadow: '0 4px 15px rgba(0,0,0,0.05)', overflow: 'hidden' }}>
              <div style={{ padding: '1.5rem', borderBottom: '1px solid #eee', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h3 style={{ margin: 0, color: 'var(--color-maroon)' }}>Recent Inquiries</h3>
                <button style={{ background: 'transparent', border: 'none', color: 'var(--color-gold)', fontWeight: 600, cursor: 'pointer' }}>View All</button>
              </div>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead style={{ background: '#f9f9f9', textAlign: 'left' }}>
                  <tr>
                    <th style={{ padding: '1rem 1.5rem', color: '#666', fontWeight: 600 }}>Name</th>
                    <th style={{ padding: '1rem 1.5rem', color: '#666', fontWeight: 600 }}>Event Type</th>
                    <th style={{ padding: '1rem 1.5rem', color: '#666', fontWeight: 600 }}>Date</th>
                    <th style={{ padding: '1rem 1.5rem', color: '#666', fontWeight: 600 }}>Status</th>
                    <th style={{ padding: '1rem 1.5rem', color: '#666', fontWeight: 600 }}>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {inquiries.map(inq => (
                    <tr key={inq.id} style={{ borderBottom: '1px solid #eee' }}>
                      <td style={{ padding: '1rem 1.5rem', fontWeight: 500 }}>{inq.name}</td>
                      <td style={{ padding: '1rem 1.5rem' }}>{inq.type}</td>
                      <td style={{ padding: '1rem 1.5rem' }}>{inq.date}</td>
                      <td style={{ padding: '1rem 1.5rem' }}>
                        <span style={{ 
                          padding: '0.25rem 0.75rem', 
                          borderRadius: '20px', 
                          fontSize: '0.85rem', 
                          fontWeight: 600,
                          background: inq.status === 'Approved' ? '#e8f5e9' : inq.status === 'Pending' ? '#fff8e1' : '#e3f2fd',
                          color: inq.status === 'Approved' ? '#2e7d32' : inq.status === 'Pending' ? '#f57f17' : '#1565c0'
                        }}>
                          {inq.status}
                        </span>
                      </td>
                      <td style={{ padding: '1rem 1.5rem' }}>
                        <button style={{ padding: '0.4rem 0.8rem', background: 'var(--color-maroon)', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>View</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        {/* Placeholder for other tabs */}
        {activeTab !== 'Overview' && (
          <div style={{ background: 'white', padding: '3rem', borderRadius: '10px', textAlign: 'center', boxShadow: '0 4px 15px rgba(0,0,0,0.05)' }}>
            <h2 style={{ color: '#ccc' }}>{activeTab} Management Module</h2>
            <p style={{ color: '#999' }}>This section is under construction.</p>
          </div>
        )}

      </main>
    </div>
  );
};

export default AdminDashboard;
