import React, { useState, useEffect } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';

export default function Transactions() {
  const [transactions, setTransactions] = useState([]);
  const [properties, setProperties] = useState([]);
  const [clients, setClients] = useState([]);
  const [form, setForm] = useState({
    client_id: '',
    property_id: '',
    type: 'Sale',
    date: new Date().toISOString().split('T')[0]
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [tRes, pRes, cRes] = await Promise.all([
        axios.get('/api/transactions'),
        axios.get('/api/properties'),
        axios.get('/api/clients')
      ]);

      setTransactions(tRes.data);
      setProperties(pRes.data.filter(p => p.status === 'available'));
      setClients(cRes.data);
    } catch (error) {
      toast.error('Failed to load transaction data');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.client_id || !form.property_id)
      return toast.error('Select client and property');

    try {
      await axios.post('/api/transactions', form);
      setForm({
        client_id: '',
        property_id: '',
        type: 'Sale',
        date: new Date().toISOString().split('T')[0]
      });
      fetchData();
      toast.success('Transaction recorded successfully!');
    } catch (error) {
      toast.error('Failed to record transaction');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 text-white p-6">

      <h1 className="text-3xl font-bold mb-6 text-blue-300">
        Transactions Dashboard
      </h1>

      {/* FORM CARD */}
      <div className="bg-gray-800/80 backdrop-blur-lg p-6 rounded-2xl shadow-xl border border-gray-700 mb-8">
        <h3 className="text-xl font-semibold text-blue-400 mb-4">
          Record New Transaction
        </h3>

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

            <select
              className="p-3 rounded-lg bg-gray-900 border border-gray-700 focus:border-blue-500 outline-none"
              value={form.client_id}
              onChange={(e) => setForm({ ...form, client_id: e.target.value })}
              required
            >
              <option value="">Select Client...</option>
              {clients.map(c => (
                <option key={c.client_id} value={c.client_id}>
                  {c.name}
                </option>
              ))}
            </select>

            <select
              className="p-3 rounded-lg bg-gray-900 border border-gray-700 focus:border-blue-500 outline-none"
              value={form.property_id}
              onChange={(e) => setForm({ ...form, property_id: e.target.value })}
              required
            >
              <option value="">Select Available Property...</option>
              {properties.map(p => (
                <option key={p.property_id} value={p.property_id}>
                  {p.location} - ${p.price}
                </option>
              ))}
            </select>

            <select
              className="p-3 rounded-lg bg-gray-900 border border-gray-700 focus:border-blue-500 outline-none"
              value={form.type}
              onChange={(e) => setForm({ ...form, type: e.target.value })}
            >
              <option value="Sale">Sale</option>
              <option value="Rental">Rental</option>
            </select>

            <input
              type="date"
              className="p-3 rounded-lg bg-gray-900 border border-gray-700 focus:border-blue-500 outline-none"
              value={form.date}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
            />

            <button
              type="submit"
              className="md:col-span-2 bg-blue-600 hover:bg-blue-500 transition-all py-3 rounded-lg font-semibold shadow-lg"
            >
              Record Transaction
            </button>

          </div>
        </form>
      </div>

      {/* TABLE CARD */}
      <div className="bg-gray-800/80 backdrop-blur-lg p-6 rounded-2xl shadow-xl border border-gray-700 overflow-x-auto">

        <table className="w-full text-left">
          <thead>
            <tr className="text-blue-300 border-b border-gray-700">
              <th className="py-2">ID</th>
              <th>Date</th>
              <th>Type</th>
              <th>Client</th>
              <th>Property</th>
              <th>Value</th>
            </tr>
          </thead>

          <tbody>
            {transactions.map(t => (
              <tr key={t.trans_id} className="border-b border-gray-700 hover:bg-gray-700/40 transition">

                <td className="py-2">{t.trans_id}</td>

                <td>{new Date(t.date).toLocaleDateString()}</td>

                <td>
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-semibold ${
                      t.type === 'Sale'
                        ? 'bg-green-600/30 text-green-400'
                        : 'bg-purple-600/30 text-purple-300'
                    }`}
                  >
                    {t.type}
                  </span>
                </td>

                <td>{t.client_name}</td>
                <td>{t.property_location}</td>

                <td className="text-yellow-300 font-semibold">
                  ${Number(t.price).toLocaleString()}
                </td>

              </tr>
            ))}

            {transactions.length === 0 && (
              <tr>
                <td colSpan="6" className="text-center py-6 text-gray-400">
                  No transactions yet
                </td>
              </tr>
            )}
          </tbody>

        </table>
      </div>
    </div>
  );
}