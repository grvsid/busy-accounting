import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';

const Dashboard = () => {
  const { user } = useAuth();
  const [recentEntries, setRecentEntries] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRecentEntries();
  }, []);

  const fetchRecentEntries = async () => {
    try {
      const [ledgersResp, invoicesResp, expensesResp] = await Promise.all([
        fetch('http://localhost:5000/api/ledger', {
          headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
        }),
        fetch('http://localhost:5000/api/invoices', {
          headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
        )),
        fetch('http://localhost:5000/api/expenses', {
          headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
        })
      ]);

      const [ledgersData, invoicesData, expensesData] = await Promise.all([
        ledgersResp.json(),
        invoicesResp.json(),
        expensesResp.json()
      ]);

      if (ledgersResp.ok && invoicesResp.ok && expensesResp.ok) {
        const allEntries = [
          ...ledgersData.map(l => ({ ...l, type: 'ledger' })),
          ...invoicesData.map(i => ({ ...i, type: 'invoice' })),
          ...expensesData.map(e => ({ ...e, type: 'expense' }))
        ];
        
        const sorted = allEntries.sort((a, b) => new Date(b.date) - new Date(a.date));
        setRecentEntries(sorted.slice(0, 10));
      }
      setLoading(false);
    } catch (error) {
      console.error('Error fetching dashboard entries:', error);
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div style={{ padding: '2rem', textAlign: 'center' }}>
        <h2>Dashboard</h2>
        <p>Loading...</p>
      </div>
    );
  }

  if (!user) {
    return <div style={{ margin: '2rem' }}>Please login to view the dashboard</div>;
  }

  return (
    <div style={{ padding: '2rem' }}>
      <h2 style={{ color: '#1a1a2e', marginBottom: '1.5rem' }}>Dashboard</h2>
      
      <div style={{ 
        background: '#f8f9fa', 
        padding: '1.5rem', 
        borderRadius: '8px', 
        marginBottom: '2rem'
      }}>
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center'
        }}>
          <span style={{ fontSize: '1.2rem', color: '#6c757d' }}>Welcome, {user.name}</span>
          <span style={{ fontSize: '0.8rem', color: '#6c757d' }}>Busy Accounting</span>
        </div>
      </div>

      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '1rem' }}>
          <thead>
            <tr style={{ background: '#1a1a2e', color: '#fff' }}>
              <th style={{ padding: '0.75rem', textAlign: 'left' }}>Type</th>
              <th style={{ padding: '0.75rem', textAlign: 'left' }}>Title/Description</th>
              <th style={{ padding: '0.75rem', textAlign: 'left' }}>Amount</th>
              <th style={{ padding: '0.75rem', textAlign: 'left' }}>Date</th>
            </tr>
          </thead>
          <tbody>
            {recentEntries.map((entry) => (
              <tr key={entry.id} style={{ borderBottom: '1px solid #eee' }}>
                <td style={{ padding: '0.75rem' }}>{entry.type}</td>
                <td style={{ padding: '0.75rem' }}>{entry.title}</td>
                <td style={{ padding: '0.75rem' }}>{entry.amount}</td>
                <td style={{ padding: '0.75rem' }}>{new Date(entry.date).toLocaleDateString()}</td>
              </tr>
            ))}
            {recentEntries.length === 0 && (
              <tr>
                <td colSpan={4} style={{ textAlign: 'center', padding: '1rem' }}>No recent entries found</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Dashboard;