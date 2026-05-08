import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';

export default function Properties() {
  const [properties, setProperties] = useState([]);
  const [form, setForm] = useState({ type: '', price: '', location: '' });

  const fetchProperties = async () => {
    try {
      const res = await axios.get('/api/properties');
      setProperties(res.data);
    } catch (error) {
      toast.error('Failed to load properties');
    }
  };

  useEffect(() => { fetchProperties(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/api/properties', form);
      setForm({ type: '', price: '', location: '' });
      fetchProperties();
      toast.success('Property added successfully!');
    } catch (error) {
      toast.error('Failed to add property');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Delete this property?")) {
      try {
        await axios.delete(`/api/properties/${id}`);
        fetchProperties();
        toast.success('Property deleted successfully!');
      } catch (error) {
        toast.error('Failed to delete property');
      }
    }
  };

  return (
    <div style={{
      padding: '20px',
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #0f172a, #1e293b)',
      color: '#fff'
    }}>

      <h1 style={{ marginBottom: '20px' }}>🏠 Property Listings</h1>

      {/* ADD FORM */}
      <div style={cardStyle}>
        <h3 style={{ marginBottom: '15px' }}>Add New Property</h3>

        <form onSubmit={handleSubmit} style={formGrid}>
          <select
            value={form.type}
            onChange={(e) => setForm({ ...form, type: e.target.value })}
            required
            style={inputStyle}
          >
            <option value="">Select Type...</option>
            <option value="House">House</option>
            <option value="Apartment">Apartment</option>
            <option value="Land">Land</option>
            <option value="Commercial">Commercial</option>
          </select>

          <input
            type="number"
            placeholder="Price ($)"
            value={form.price}
            onChange={(e) => setForm({ ...form, price: e.target.value })}
            required
            style={inputStyle}
          />

          <input
            type="text"
            placeholder="Location"
            value={form.location}
            onChange={(e) => setForm({ ...form, location: e.target.value })}
            required
            style={inputStyle}
          />

          <button type="submit" style={buttonStyle}>
            + Add Property
          </button>
        </form>
      </div>

      {/* TABLE */}
      <div style={{ ...cardStyle, marginTop: '20px' }}>
        <table style={tableStyle}>
          <thead>
            <tr>
              <th>ID</th>
              <th>Type</th>
              <th>Location</th>
              <th>Price</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {properties.map(p => (
              <tr key={p.property_id}>
                <td>{p.property_id}</td>
                <td>{p.type}</td>
                <td>{p.location}</td>
                <td>${Number(p.price).toLocaleString()}</td>

                <td>
                  <span style={{
                    padding: '5px 10px',
                    borderRadius: '8px',
                    fontSize: '12px',
                    background: p.status === 'available' ? '#10b981' : '#ef4444'
                  }}>
                    {p.status}
                  </span>
                </td>

                <td>
                  <button
                    onClick={() => handleDelete(p.property_id)}
                    style={deleteBtn}
                  >
                    <Trash2 size={16} />
                  </button>
                </td>
              </tr>
            ))}

            {properties.length === 0 && (
              <tr>
                <td colSpan="6" style={{ textAlign: 'center', padding: '10px' }}>
                  No properties found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ================= STYLES ================= */

const cardStyle = {
  background: 'rgba(255,255,255,0.05)',
  padding: '20px',
  borderRadius: '16px',
  backdropFilter: 'blur(10px)',
  border: '1px solid rgba(255,255,255,0.1)'
};

const formGrid = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
  gap: '10px'
};

const inputStyle = {
  padding: '10px',
  borderRadius: '8px',
  border: 'none',
  background: '#1e293b',
  color: '#fff'
};

const buttonStyle = {
  padding: '10px',
  borderRadius: '8px',
  border: 'none',
  background: '#6366f1',
  color: '#fff',
  cursor: 'pointer',
  fontWeight: 'bold'
};

const deleteBtn = {
  background: '#ef4444',
  border: 'none',
  padding: '6px',
  borderRadius: '6px',
  cursor: 'pointer',
  color: '#fff'
};

const tableStyle = {
  width: '100%',
  borderCollapse: 'collapse',
  marginTop: '10px'
};