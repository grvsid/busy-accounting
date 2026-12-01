import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';

const LedgerList = () => {
  const [ledgers, setLedgers] = useState([]);
  const { user } = useAuth();

  useEffect(() => {
    fetchLedgers();
  }, []);

  const fetchLedgers = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/ledger', {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      });
      const data = await response.json();
      if (response.ok) {
        setLedgers(data);
      } else {
        alert(data.error || 'Failed to fetch ledger entries');
      }
    } catch (error) {
      console.error('Error fetching ledger entries:', error);
      alert('An error occurred while fetching ledger entries');
    }
  };

  const handleDelete = async (id) => {
    if (confirm('Are you sure you want to delete this ledger entry?')) {
      try {
        await fetch(`http://localhost:5000/api/ledger/${id}`, {
          method: 'DELETE',
          headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
        });
        fetchLedgers();
      } catch (error) {
        console.error('Error deleting ledger entry:', error);
        alert('An error occurred while deleting the ledger entry');
      }
    }
  };

  return (
    <div style={{ padding: '2rem' }}>
      <h2 style={{ color: '#1a1a2e', marginBottom: '1.5rem' }}>General Ledger</h2>
      
      <div style={{ background: '#f8f9fa', padding: '1.5rem', borderRadius: '8px', marginBottom: '2rem' }}>
        <h3 style={{ marginTop: 0, color: '#1a1a2e' }}>Add New Ledger Entry</h3>
        <form 
          onSubmit={(e) => {
            e.preventDefault();
            const formData = new FormData(form);
            const ledgerData = {
              title: formData.get('title'),
              type: formData.get('type'),
              amount: parseFloat(formData.get('amount')),
              description: formData.get('description')
            };
            
            fetch('http://localhost:5000/api/ledger', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${localStorage.getItem('token')}`
              },
              body: JSON.stringify(ledgerData)
            })
            .then(res => res.json())
            .then(data => {
              if (data.success) fetchLedgers();
              alert(data.message || 'Ledger entry added successfully');
            })
            .catch(err => console.error('Error:', err));
          }}
        >
          <input type="text" name="title" placeholder="Ledger Title" required style={{ width: '100%', padding: '0.5rem', marginBottom: '0.5rem' }} />
          <select name="type" required style={{ width: '100%', padding: '0.5rem', marginBottom: '0.5rem' }}>
            <option value="" disabled>Select Type</option>
            <option value="debit">Debit</option>
            <option value="credit">Credit</option>
          </select>
          <input type="number" name="amount" placeholder="Amount" required style={{ width: '100%', padding: '0.5rem', marginBottom: '0.5rem' }} />
          <textarea name="description" placeholder="Description" rows={3} style={{ width: '100%', padding: '0.5rem', marginBottom: '1rem', height: '80px' }}></textarea>
          <button type="submit" style={{ padding: '0.75rem', background: '#1a1a2e', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
            Add Ledger Entry
          </button>
        </form>
      </div>

      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '1rem' }}>
          <thead>
            <tr style={{ background: '#1a1a2e', color: '#fff' }}>
              <th style={{ padding: '0.75rem', textAlign: 'left' }}>Title</th>
              <th style={{ padding: '0.75rem', textAlign: 'left' }}>Type</th>
              <th style={{ padding: '0.75rem', textAlign: 'left' }}>Amount</th>
              <th style={{ padding: '0.75rem', textAlign: 'left' }}>Description</th>
              <th style={{ padding: '0.75rem', textAlign: 'left' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {ledgers.map((ledger) => (
              <tr key={ledger.id} style={{ borderBottom: '1px solid #eee' }}>
                <td style={{ padding: '0.75rem' }}>{ledger.title}</td>
                <td style={{ padding: '0.75rem' }}>{ledger.type}</td>
                <td style={{ padding: '0.75rem' }}>{ledger.amount}</td>
                <td style={{ padding: '0.75rem' }}>{ledger.description || '-'}</td>
                <td style={{ padding: '0.75rem' }}>
                  <Link to={`/ledger/${ledger.id}/edit`} style={{ marginRight: '0.5rem', color: '#1a1a2e', textDecoration: 'none' }}>Edit</Link>
                  <button 
                    onClick={() => handleDelete(ledger.id)}
                    style={{ color: '#dc3545', border: 'none', background: 'transparent', cursor: 'pointer' }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
            {ledgers.length === 0 && (
              <tr>
                <td colSpan={5} style={{ textAlign: 'center', padding: '1rem' }}>No ledger entries found</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default LedgerList;