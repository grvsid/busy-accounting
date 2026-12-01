import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';

const ReportList = () => {
  const [summary, setSummary] = useState(null);
  const { user } = useAuth();

  useEffect(() => {
    fetchSummary();
  }, []);

  const fetchSummary = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/reports/summary', {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      });
      const data = await response.json();
      if (response.ok) {
        setSummary(data);
      } else {
        alert(data.error || 'Failed to fetch reports');
      }
    } catch (error) {
      console.error('Error fetching reports:', error);
      alert('An error occurred while fetching reports');
    }
  };

  if (!summary) {
    return (
      <div style={{ padding: '2rem', textAlign: 'center' }}>
        <h2>Financial Reports</h2>
        <p>Loading summary...</p>
      </div>
    );
  }

  const { totalSales, totalGSTCollected, totalExpenses, netProfit } = summary;

  return (
    <div style={{ padding: '2rem' }}>
      <h2 style={{ color: '#1a1a2e', marginBottom: '1.5rem' }}>Financial Summary</h2>
      
      <div style={{ 
        background: '#f8f9fa', 
        padding: '2rem', 
        borderRadius: '8px', 
        marginBottom: '2rem',
        border: '1px solid #dee2e6'
      }}>
        <h3 style={{ marginTop: 0, color: '#1a1a2e' }}>Business Financial Summary</h3>
        
        <div style={{ display: 'grid', gap: '1rem', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))' }}>
          <div style={{ 
            padding: '1rem', 
            background: '#fff', 
            borderRadius: '6px', 
            textAlign: 'center',
            boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
          }}>
            <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#1a1a2e' }}>{totalSales}</div>
            <div style={{ color: '#6c757d', fontSize: '0.9rem' }}>Total Sales</div>
          </div>
          <div style={{ 
            padding: '1rem', 
            background: '#fff', 
            borderRadius: '6px', 
            textAlign: 'center',
            boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
          }}>
            <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#28a745' }}>{totalGSTCollected}</div>
            <div style={{ color: '#6c757d', fontSize: '0.9rem' }}>GST Collected</div>
          </div>
          <div style={{ 
            padding: '1rem', 
            background: '#fff', 
            borderRadius: '6px', 
            textAlign: 'center',
            boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
          }}>
            <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#dc3545' }}>{totalExpenses}</div>
            <div style={{ color: '#6c757d', fontSize: '0.9rem' }}>Total Expenses</div>
          </div>
          <div style={{ 
            padding: '1rem', 
            background: '#fff', 
            borderRadius: '6px', 
            textAlign: 'center',
            boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
          }}>
            <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#6f42c1' }}>{netProfit}</div>
            <div style={{ color: '#6c757d', fontSize: '0.9rem' }}>Net Profit</div>
          </div>
        </div>
      </div>

      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '1rem' }}>
          <thead>
            <tr style={{ background: '#1a1a2e', color: '#fff' }}>
              <th style={{ padding: '0.75rem', textAlign: 'left' }}></th>
              <th style={{ padding: '0.75rem', textAlign: 'left' }}>Amount</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={{ padding: '0.75rem' }}>Total Sales</td>
              <td style={{ padding: '0.75rem', textAlign: 'right' }}>{totalSales}</td>
            </tr>
            <tr>
              <td style={{ padding: '0.75rem' }}>Total GST Collected</td>
              <td style={{ padding: '0.75rem', textAlign: 'right' }}>{totalGSTCollected}</td>
            </tr>
            <tr>
              <td style={{ padding: '0.75rem' }}>Total Expenses</td>
              <td style={{ padding: '0.75rem', textAlign: 'right' }}>{totalExpenses}</td>
            </tr>
            <tr style={{ fontWeight: 'bold', background: '#e9ecef' }}>
              <td style={{ padding: '0.75rem' }}>Net Profit</td>
              <td style={{ padding: '0.75rem', textAlign: 'right' }}>{netProfit}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ReportList;