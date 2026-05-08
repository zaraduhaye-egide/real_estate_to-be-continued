import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, Link, useLocation } from 'react-router-dom';
import { Home, Building, Users, CreditCard, PieChart, LogOut } from 'lucide-react';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Properties from './pages/Properties';
import Clients from './pages/Clients';
import Transactions from './pages/Transactions';
import Reports from './pages/Reports';
import { Toaster } from 'react-hot-toast';

const SidebarItem = ({ icon: Icon, label, to }) => {
  const location = useLocation();
  const isActive = location.pathname === to;
  return (
    <Link to={to} className={`nav-item ${isActive ? 'active' : ''}`}>
      <Icon size={20} />
      <span>{label}</span>
    </Link>
  );
};

const Layout = ({ children, onLogout }) => (
  <div className="app-container">
    <div className="sidebar">
      <div className="sidebar-header">Gasabo Real Estate</div>
      <SidebarItem icon={Home} label="Dashboard" to="/" />
      <SidebarItem icon={Building} label="Properties" to="/properties" />
      <SidebarItem icon={Users} label="Clients" to="/clients" />
      <SidebarItem icon={CreditCard} label="Transactions" to="/transactions" />
      <SidebarItem icon={PieChart} label="Reports" to="/reports" />
      
      <button className="logout-btn" onClick={onLogout}>
        <LogOut size={18} /> Logout
      </button>
    </div>
    <div className="main-content">
      {children}
    </div>
  </div>
);

export default function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const handleLogin = (userData) => {
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  if (!user) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <BrowserRouter>
      <Toaster position="top-right" />
      <Layout onLogout={handleLogout}>
        <Routes>
          <Route path="/" element={<Dashboard user={user} />} />
          <Route path="/properties" element={<Properties />} />
          <Route path="/clients" element={<Clients />} />
          <Route path="/transactions" element={<Transactions />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
