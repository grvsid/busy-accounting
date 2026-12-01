import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';

const ExpenseList = () => {
  const [expenses, setExpenses] = useState([]);
  const { user } = useAuth();

  useEffect(() => {
    fetchExpenses();
  }, []);

  const fetchExpenses = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/expenses', {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      });
      const data = await response.json();
      if (response.ok) {
        setExpenses(data);
      } else {
        alert(data.error || 'Failed to fetch expenses');
      }
    } catch (error) {
      console.error('Error fetching expenses:', error);
      alert('An error occurred while fetching expenses');
    }
  };

  const handleDelete = async (id) => {
    if (confirm('Are you sure you want to delete this expense?')) {
      try {
        await fetch(`http://localhost:5000/api/expenses/${id}`, {
          method: 'DELETE',
          headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
        });
        fetchExpenses();
      } catch (error) {
        console.error('Error deleting expense:', error);
        alert('An error occurred while deleting the expense');
      }
    }
  };

  return (
    <div style={{ padding: '2rem' }}>
      <h2 style={{ color: '#1a1a2e', marginBottom: '1.5rem' }}>Expenses Management</h2>
      
      <div style={{ background: '#f8f9fa', padding: '1.5rem', borderRadius: '8px', marginBottom: '2rem' }}>
        <h3 style={{ marginTop: 0, color: '#1a1a2e' }}>Add New Expense</h3>
        <form 
          onSubmit={(e) => {
            e.preventDefault();
            const formData = new FormData(form);
            const expenseData = {
              title: formData.get('title'),
              amount: parseFloat(formData.get('amount')),
              category: formData.get('category'),
              description: formData.get('description')
            };
            
            fetch('http://localhost:5000/api/expenses', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${localStorage.getItem('token')}`
              },
              body: JSON.stringify(expenseData)
            })
            .then(res => res.json())
            .then(data => {
              if (data.success) fetchExpenses();
              alert(data.message || 'Expense added successfully');
            })
            .catch(err => console.error('Error:', err));
          }}
        >
          <input type="text" name="title" placeholder="Expense Title" required style={{ width: '100%', padding: '0.5rem', marginBottom: '0.5rem' }} />
          <input type="number" name="amount" placeholder="Amount" required style={{ width: '100%', padding: '0.5rem', marginBottom: '0.5rem' }} />
          <input type="text" name="category" placeholder="Category" required style={{ width: '100%', padding: '0.5rem', marginBottom: '0.5rem' }} />
          <textarea name="description" placeholder="Description" rows={3} style={{ width: '100%', padding: '0.5rem', marginBottom: '1rem', height: '80px' }}></textarea>
          <button type="submit" style={{ padding: '0.75rem', background: '#1a1a2e', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
            Add Expense
          </button>
        </form>
      </div>

      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '1rem' }}>
          <thead>
            <tr style={{ background: '#1a1a2e', color: '#fff' }}>
              <th style={{ padding: '0.75rem', textAlign: 'left' }}>Title</th>
              <th style={{ padding: '0.75rem', textAlign: 'left' }}>Amount</th>
              <th style={{ padding: '0.75rem', textAlign: 'left' }}>Category</th>
              <th style={{ padding: '0.75rem', textAlign: 'left' }}>Description</th>
              <th style={{ padding: '0.75rem', textAlign: 'left' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {expenses.map((expense) => (
              <tr key={expense.id} style={{ borderBottom: '1px solid #eee' }}>
                <td style={{ padding: '0.75rem' }}>{expense.title}</td>
                <td style={{ padding: '0.75rem' }}>{expense.amount}</td>
                <td style={{ padding: '0.75rem' }}>{expense.category}</td>
                <td style={{ padding: '0.75rem' }}>{expense.description || '-'}</td>
                <td style={{ padding: '0.75rem' }}>
                  <Link to={`/expenses/${expense.id}/edit`} style={{ marginRight: '0.5rem', color: '#1a1a2e', textDecoration: 'none' }}>Edit</Link>
                  <button 
                    onClick={() => handleDelete(expense.id)}
                    style={{ color: '#dc3545', border: 'none', background: 'transparent', cursor: 'pointer' }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
            {expenses.length === 0 && (
              <tr>
                <td colSpan={5} style={{ textAlign: 'center', padding: '1rem' }}>No expenses found</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ExpenseList;