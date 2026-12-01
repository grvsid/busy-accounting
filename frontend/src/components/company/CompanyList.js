import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';

const CompanyList = () => {
  const [companies, setCompanies] = useState([]);
  const { user } = useAuth();

  useEffect(() => {
    fetchCompanies();
  }, []);

  const fetchCompanies = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/companies', {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      });
      const data = await response.json();
      if (response.ok) {
        setCompanies(data);
      } else {
        alert(data.error || 'Failed to fetch companies');
      }
    } catch (error) {
      console.error('Error fetching companies:', error);
      alert('An error occurred while fetching companies');
    }
  };

  const handleDelete = async (id) => {
    if (confirm('Are you sure you want to delete this company?')) {
      try {
        await fetch(`http://localhost:5000/api/companies/${id}`, {
          method: 'DELETE',
          headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
        });
        fetchCompanies();
      } catch (error) {
        console.error('Error deleting company:', error);
        alert('An error occurred while deleting the company');
      }
    }
  };

  return (
    <div style={{ padding: '2rem' }}>
      <h2 style={{ color: '#1a1a2e', marginBottom: '1.5rem' }}>Companies Management</h2>
      
      <div style={{ background: '#f8f9fa', padding: '1.5rem', borderRadius: '8px', marginBottom: '2rem' }}>
        <h3 style={{ marginTop: 0, color: '#1a1a2e' }}>Add New Company</h3>
        <form 
          onSubmit={(e) => {
            e.preventDefault();
            const formData = new FormData(form);
            const companyData = {
              name: formData.get('name'),
              gstNumber: formData.get('gstNumber'),
              address: formData.get('address'),
              industry: formData.get('industry')
            };
            
            fetch('http://localhost:5000/api/companies', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${localStorage.getItem('token')}`
              },
              body: JSON.stringify(companyData)
            })
            .then(res => res.json())
            .then(data => {
              if (data.success) fetchCompanies();
              alert(data.message || 'Company added successfully');
            })
            .catch(err => console.error('Error:', err));
          }}
        >
          <input type="text" name="name" placeholder="Company Name" required style={{ width: '100%', padding: '0.5rem', marginBottom: '0.5rem' }} />
          <input type="text" name="gstNumber" placeholder="GST Number" required style={{ width: '100%', padding: '0.5rem', marginBottom: '0.5rem' }} />
          <input type="text" name="address" placeholder="Address" style={{ width: '100%', padding: '0.5rem', marginBottom: '0.5rem' }} />
          <input type="text" name="industry" placeholder="Industry" style={{ width: '100%', padding: '0.5rem', marginBottom: '1rem' }} />
          <button type="submit" style={{ padding: '0.75rem', background: '#1a1a2e', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
            Add Company
          </button>
        </form>
      </div>

      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '1rem' }}>
          <thead>
            <tr style={{ background: '#1a1a2e', color: '#fff' }}>
              <th style={{ padding: '0.75rem', textAlign: 'left' }}>Name</th>
              <th style={{ padding: '0.75rem', textAlign: 'left' }}>GST Number</th>
              <th style={{ padding: '0.75rem', textAlign: 'left' }}>Address</th>
              <th style={{ padding: '0.75rem', textAlign: 'left' }}>Industry</th>
              <th style={{ padding: '0.75rem', textAlign: 'left' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {companies.map((company) => (
              <tr key={company.id} style={{ borderBottom: '1px solid #eee' }}>
                <td style={{ padding: '0.75rem' }}>{company.name}</td>
                <td style={{ padding: '0.75rem' }}>{company.gstNumber}</td>
                <td style={{ padding: '0.75rem' }}>{company.address || '-'}</td>
                <td style={{ padding: '0.75rem' }}>{company.industry || '-'}</td>
                <td style={{ padding: '0.75rem' }}>
                  <Link to={`/companies/${company.id}/edit`} style={{ marginRight: '0.5rem', color: '#1a1a2e', textDecoration: 'none' }}>Edit</Link>
                  <button 
                    onClick={() => handleDelete(company.id)}
                    style={{ color: '#dc3545', border: 'none', background: 'transparent', cursor: 'pointer' }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
            {companies.length === 0 && (
              <tr>
                <td colSpan={5} style={{ textAlign: 'center', padding: '1rem' }}>No companies found</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default CompanyList;