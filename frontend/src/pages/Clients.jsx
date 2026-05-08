import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Trash2, Edit2 } from 'lucide-react';
import toast from 'react-hot-toast';

export default function Clients() {
  const [clients, setClients] = useState([]);
  const [form, setForm] = useState({ name: '', phone: '' });
  const [editingId, setEditingId] = useState(null);

  const fetchClients = async () => {
    try {
      const res = await axios.get('/api/clients');
      setClients(res.data);
    } catch (error) {
      toast.error('Failed to load clients');
    }
  };

  useEffect(() => { fetchClients(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await axios.put(`/api/clients/${editingId}`, form);
        toast.success('Client updated!');
      } else {
        await axios.post('/api/clients', form);
        toast.success('Client added!');
      }
      setForm({ name: '', phone: '' });
      setEditingId(null);
      fetchClients();
    } catch (error) {
      toast.error('Failed to save client');
    }
  };

  const startEdit = (client) => {
    setEditingId(client.client_id);
    setForm({ name: client.name, phone: client.phone });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setForm({ name: '', phone: '' });
  };

  const handleDelete = async (id) => {
    if (window.confirm("Delete this client?")) {
      try {
        if (editingId === id) cancelEdit();
        await axios.delete(`/api/clients/${id}`);
        fetchClients();
        toast.success('Client deleted!');
      } catch (error) {
        toast.error('Failed to delete client');
      }
    }
  };

  return (
    <div style={pageStyle}>

      <h1 style={titleStyle}>👥 Client Management</h1>

      {/* FORM */}
      <div style={cardStyle}>
        <h3>{editingId ? "Update Client" : "Add New Client"}</h3>

        <form onSubmit={handleSubmit} style={formGrid}>
          <input
            type="text"
            placeholder="Full Name"
            value={form.name}
            onChange={(e) => setForm({...form, name: e.target.value})}
            required
            style={inputStyle}
          />

          <input
            type="text"
            placeholder="Phone Number"
            value={form.phone}
            onChange={(e) => setForm({...form, phone: e.target.value})}
            required
            style={inputStyle}
          />

          <div style={{gridColumn: 'span 2', display: 'flex', gap: '10px'}}>
            <button type="submit" style={primaryBtn}>
              {editingId ? "Save Changes" : "Register Client"}
            </button>

            {editingId && (
              <button type="button" onClick={cancelEdit} style={secondaryBtn}>
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      {/* TABLE */}
      <div style={{...cardStyle, marginTop: '20px'}}>
        <table style={tableStyle}>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Phone</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {clients.map(c => (
              <tr key={c.client_id}>
                <td>{c.client_id}</td>
                <td>{c.name}</td>
                <td>{c.phone}</td>
                <td>
                  <div style={{display: 'flex', gap: '8px'}}>
                    
                    <button onClick={() => startEdit(c)} style={editBtn}>
                      <Edit2 size={16} />
                    </button>

                    <button onClick={() => handleDelete(c.client_id)} style={deleteBtn}>
                      <Trash2 size={16} />
                    </button>

                  </div>
                </td>
              </tr>
            ))}

            {clients.length === 0 && (
              <tr>
                <td colSpan="4" style={{textAlign: 'center'}}>
                  No clients found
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

const pageStyle = {
  padding: '20px',
  minHeight: '100vh',
  background: 'linear-gradient(135deg, #0f172a, #1e293b)',
  color: '#fff'
};

const titleStyle = {
  marginBottom: '20px'
};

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
  gap: '10px',
  marginTop: '10px'
};

const inputStyle = {
  padding: '10px',
  borderRadius: '8px',
  border: 'none',
  background: '#1e293b',
  color: '#fff'
};

const primaryBtn = {
  padding: '10px',
  borderRadius: '8px',
  border: 'none',
  background: '#6366f1',
  color: '#fff',
  cursor: 'pointer',
  flex: 1
};

const secondaryBtn = {
  padding: '10px',
  borderRadius: '8px',
  border: 'none',
  background: '#475569',
  color: '#fff',
  cursor: 'pointer',
  flex: 1
};

const editBtn = {
  background: '#3b82f6',
  border: 'none',
  padding: '6px',
  borderRadius: '6px',
  cursor: 'pointer',
  color: '#fff'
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