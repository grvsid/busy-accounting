import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import { useAuth } from './context/AuthContext';
import Dashboard from './components/dashboard/Dashboard';
import Company from './components/company/CompanyList';
import Ledger from './components/ledger/LedgerList';
import Invoices from './components/invoices/InvoiceList';
import Expenses from './components/expenses/ExpenseList';
import Reports from './components/reports/ReportList';
import Login from './components/auth/Login';
import Register from './components/auth/Register';

function App() {
  const { user, token, login, logout } = useAuth();

  useEffect(() => {
    if (token) {
      const decoded = jwtDecode(token);
      if (decoded.exp * 1000 < Date.now()) {
        logout();
        window.location.href = '/login';
      }
    }
  }, [token, login, logout]);

  if (!user) {
    return (
      <Router>
        <div style={{ minHeight: '100vh' }}>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
          </Routes>
        </div>
      </Router>
    );
  }

  return (
    <Router>
      <div style={{ minHeight: '100vh' }}>
        <nav style={{ background: '#1a1a2e', padding: '1rem', color: '#fff' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <Link to="/" style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#e94560' }}>
              Busy Accounting
            </Link>
            <span>Welcome, {user.name}</span>
          </div>
          <div style={{ marginLeft: 'auto', display: 'flex', gap: '1rem' }}>
            <Link to="/companies" style={{ color: '#fff' }}>Companies</Link>
            <Link to="/ledger" style={{ color: '#fff' }}>Ledger</Link>
            <Link to="/invoices" style={{ color: '#fff' }}>Invoices</Link>
            <Link to="/expenses" style={{ color: '#fff' }}>Expenses</Link>
            <Link to="/reports" style={{ color: '#fff' }}>Reports</Link>
            <button onClick={logout} style={{ background: 'transparent', border: 'none', color: '#e94560', cursor: 'pointer' }}>
              Logout
            </button>
          </div>
        </nav>
        <main style={{ padding: '2rem' }}>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/companies" element={<Company />} />
            <Route path="/ledger" element={<Ledger />} />
            <Route path="/invoices" element={<Invoices />} />
            <Route path="/expenses" element={<Expenses />} />
            <Route path="/reports" element={<Reports />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

// JWT decode helper
function jwtDecode(token) {
  try {
    return JSON.parse(atob(token.split('.')[1]));
  } catch (e) {
    return null;
  }
}

export default App;