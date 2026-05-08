import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { PieChart as PieChartIcon } from 'lucide-react';

export default function Reports() {
  const [reportData, setReportData] = useState({ sales: 0, rentals: 0, revenue: 0 });
  const [type, setType] = useState('daily'); // daily | monthly | yearly

  useEffect(() => {
    const fetchReports = async () => {
      const res = await axios.get(`/api/reports?type=${type}`);
      setReportData(res.data);
    };
    fetchReports();
  }, [type]); // 🔥 re-fetch when type changes

  return (
    <div>
      <h1 className="page-title">Sales & Rental Reports</h1>

      {/* ✅ FILTER BUTTONS */}
      <div style={{marginBottom: '1rem'}}>
        <button onClick={() => setType('daily')}>Daily</button>
        <button onClick={() => setType('monthly')}>Monthly</button>
        <button onClick={() => setType('yearly')}>Yearly</button>
      </div>

      <div className="card">
        <div style={{display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem'}}>
          <div style={{background: 'rgba(79, 70, 229, 0.1)', padding: '1rem', borderRadius: '50%'}}>
            <PieChartIcon size={32} color="#818cf8"/>
          </div>
          <div>
            <h2 style={{margin: 0, fontSize: '1.5rem'}}>Performance Overview</h2>
            <p style={{color: 'var(--text-muted)', margin: 0}}>
              {type.charAt(0).toUpperCase() + type.slice(1)} Report
            </p>
          </div>
        </div>

        <div className="stats-grid">
          <div className="stat-card" style={{borderLeft: '4px solid #10b981'}}>
            <div>
              <div className="stat-label">Total Completed Sales</div>
              <div className="stat-value">{reportData.sales}</div>
            </div>
          </div>

          <div className="stat-card" style={{borderLeft: '4px solid #fbbf24'}}>
            <div>
              <div className="stat-label">Total Active Rentals</div>
              <div className="stat-value">{reportData.rentals}</div>
            </div>
          </div>

          <div className="stat-card" style={{borderLeft: '4px solid #3b82f6', gridColumn: 'span 2'}}>
            <div>
              <div className="stat-label">Gross Revenue (Sales)</div>
              <div className="stat-value" style={{color: '#60a5fa'}}>
                ${Number(reportData.revenue).toLocaleString()}
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}