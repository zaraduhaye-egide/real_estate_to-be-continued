import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Building, Users, Activity, DollarSign } from 'lucide-react';

export default function Dashboard({ user }) {
  const [stats, setStats] = useState({
    properties: 0,
    clients: 0,
    sales: 0,
    rentals: 0,
    revenue: 0
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const pRes = await axios.get('/api/properties');
        const cRes = await axios.get('/api/clients');
        const rRes = await axios.get('/api/reports');

        setStats({
          properties: pRes.data.length,
          clients: cRes.data.length,
          sales: rRes.data.sales,
          rentals: rRes.data.rentals,
          revenue: rRes.data.revenue
        });
      } catch (err) {
        console.error(err);
      }
    };
    fetchStats();
  }, []);

  return (
    <div style={{
      padding: '20px',
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #0f172a, #1e293b)'
    }}>
      
      <h1 style={{
        color: '#fff',
        marginBottom: '20px',
        fontSize: '28px',
        fontWeight: '600'
      }}>
        👋 Welcome, {user.username}
      </h1>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '20px'
      }}>

        {/* PROPERTIES */}
        <div style={cardStyle}>
          <div>
            <div style={labelStyle}>Total Properties</div>
            <div style={valueStyle}>{stats.properties}</div>
          </div>
          <div style={{...iconStyle, background: '#6366f1'}}>
            <Building size={22} />
          </div>
        </div>

        {/* CLIENTS */}
        <div style={cardStyle}>
          <div>
            <div style={labelStyle}>Total Clients</div>
            <div style={valueStyle}>{stats.clients}</div>
          </div>
          <div style={{...iconStyle, background: '#10b981'}}>
            <Users size={22} />
          </div>
        </div>

        {/* TRANSACTIONS */}
        <div style={cardStyle}>
          <div>
            <div style={labelStyle}>Transactions</div>
            <div style={valueStyle}>{stats.sales + stats.rentals}</div>
          </div>
          <div style={{...iconStyle, background: '#f59e0b'}}>
            <Activity size={22} />
          </div>
        </div>

        {/* REVENUE */}
        <div style={cardStyle}>
          <div>
            <div style={labelStyle}>Total Revenue</div>
            <div style={valueStyle}>
              ${stats.revenue?.toLocaleString() || 0}
            </div>
          </div>
          <div style={{...iconStyle, background: '#3b82f6'}}>
            <DollarSign size={22} />
          </div>
        </div>

      </div>
    </div>
  );
}

/* ================= STYLES ================= */

const cardStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  padding: '20px',
  borderRadius: '16px',
  background: 'rgba(255,255,255,0.05)',
  backdropFilter: 'blur(10px)',
  border: '1px solid rgba(255,255,255,0.1)',
  color: '#fff',
  transition: '0.3s',
  cursor: 'pointer'
};

const labelStyle = {
  fontSize: '14px',
  color: '#94a3b8',
  marginBottom: '5px'
};

const valueStyle = {
  fontSize: '26px',
  fontWeight: 'bold'
};

const iconStyle = {
  width: '45px',
  height: '45px',
  borderRadius: '12px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  color: '#fff'
};