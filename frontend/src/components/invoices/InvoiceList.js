import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';

const InvoiceList = () => {
  const [invoices, setInvoices] = useState([]);
  const { user } = useAuth();

  useEffect(() => {
    fetchInvoices();
  }, []);

  const fetchInvoices = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/invoices', {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      });
      const data = await response.json();
      if (response.ok) {
        setInvoices(data);
      } else {
        alert(data.error || 'Failed to fetch invoices');
      }
    } catch (error) {
      console.error('Error fetching invoices:', error);
      alert('An error occurred while fetching invoices');
    }
  };

  const handleDelete = async (id) => {
    if (confirm('Are you sure you want to delete this invoice?')) {
      try {
        await fetch(`http://localhost:5000/api/invoices/${id}`, {
          method: 'DELETE',
          headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
        });
        fetchInvoices();
      } catch (error) {
        console.error('Error deleting invoice:', error);
        alert('An error occurred while deleting the invoice');
      }
    }
  };

  return (
    <div style={{ padding: '2rem' }}>
      <h2 style={{ color: '#1a1a2e', marginBottom: '1.5rem' }}>Invoices Management</h2>
      
      <div style={{ background: '#f8f9fa', padding: '1.5rem', borderRadius: '8px', marginBottom: '2rem' }}>
        <h3 style={{ marginTop: 0, color: '#1a1a2e' }}>Add New Invoice</h3>
        <form 
          onSubmit={(e) => {
            e.preventDefault();
            const formData = new FormData(form);
            const gstRate = parseFloat(formData.get('gstRate') || '0');
            const amount = parseFloat(formData.get('amount') || '0');
            const gstAmount = (amount * gstRate) / 100;
            const totalAmount = amount + gstAmount;
            
            const invoiceData = {
              invoiceNumber: formData.get('invoiceNumber'),
              title: formData.get('title'),
              clientName: formData.get('clientName'),
              clientGST: formData.get('clientGST'),
              amount,
              gstRate,
              gstAmount,
              totalAmount,
              status: formData.get('status') || 'sent'
            };
            
            fetch('http://localhost:5000/api/invoices', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${localStorage.getItem('token')}`
              },
              body: JSON.stringify(invoiceData)
            })
            .then(res => res.json())
            .then(data => {
              if (data.success) fetchInvoices();
              alert(data.message || 'Invoice added successfully');
            })
            .catch(err => console.error('Error:', err));
          }}
        >
          <input type="text" name="invoiceNumber" placeholder="Invoice Number" required style={{ width: '100%', padding: '0.5rem', marginBottom: '0.5rem' }} />
          <input type="text" name="title" placeholder="Invoice Title" required style={{ width: '100%', padding: '0.5rem', marginBottom: '0.5rem' }} />
          <input type="text" name="clientName" placeholder="Client Name" required style={{ width: '100%', padding: '0.5rem', marginBottom: '0.5rem' }} />
          <input type="text" name="clientGST" placeholder="Client GST Number" style={{ width: '100%', padding: '0.5rem', marginBottom: '0.5rem' }} />
          <input type="number" name="amount" placeholder="Amount (before GST)" required style={{ width: '100%', padding: '0.5rem', marginBottom: '0.5rem' }} />
          <input type="number" name="gstRate" placeholder="GST Rate (%)" value="18" style={{ width: '100%', padding: '0.5rem', marginBottom: '0.5rem' }} />
          <input type="text" name="status" placeholder="Status" value="sent" style={{ width: '100%', padding: '0.5rem', marginBottom: '0.5rem' }} />
          <button type="submit" style={{ padding: '0.75rem', background: '#1a1a2e', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
            Add Invoice
          </button>
        </form>
      </div>

      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '1rem' }}>
          <thead>
            <tr style={{ background: '#1a1a2e', color: '#fff' }}>
              <th style={{ padding: '0.75rem', textAlign: 'left' }}>Invoice #</th>
              <th style={{ padding: '0.75rem', textAlign: 'left' }}>Title</th>
              <th style={{ padding: '0.75rem', textAlign: 'left' }}>Client</th>
              <th style={{ padding: '0.75rem', textAlign: 'left' }}>Amount</th>
              <th style={{ padding: '0.75rem', textAlign: 'left' }}>GST</th>
              <th style={{ padding: '0.75rem', textAlign: 'left' }}>Total</th>
              <th style={{ padding: '0.75rem', textAlign: 'left' }}>Status</th>
              <th style={{ padding: '0.75rem', textAlign: 'left' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {invoices.map((invoice) => (
              <tr key={invoice.id} style={{ borderBottom: '1px solid #eee' }}>
                <td style={{ padding: '0.75rem' }}>{invoice.invoiceNumber}</td>
                <td style={{ padding: '0.75rem' }}>{invoice.title}</td>
                <td style={{ padding: '0.75rem' }}>{invoice.clientName}</td>
                <td style={{ padding: '0.75rem' }}>{invoice.amount}</td>
                <td style={{ padding: '0.75rem' }}>{invoice.gstRate}%</td>
                <td style={{ padding: '0.75rem' }}>{invoice.totalAmount}</td>
                <td style={{ padding: '0.75rem' }}>{invoice.status}</td>
                <td style={{ padding: '0.75rem' }}>
                  <Link to={`/invoices/${invoice.id}/edit`} style={{ marginRight: '0.5rem', color: '#1a1a2e', textDecoration: 'none' }}>Edit</Link>
                  <button 
                    onClick={() => handleDelete(invoice.id)}
                    style={{ color: '#dc3545', border: 'none', background: 'transparent', cursor: 'pointer' }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
            {invoices.length === 0 && (
              <tr>
                <td colSpan={8} style={{ textAlign: 'center', padding: '1rem' }}>No invoices found</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default InvoiceList;