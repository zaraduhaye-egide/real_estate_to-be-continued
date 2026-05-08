const path = require('path');
const express = require('express');
const cors = require('cors');
const { initDB, getPool } = require('./db');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

/* ================= AUTH ================= */

// REGISTER
app.post('/api/register', async (req, res) => {
    const { username, password } = req.body;
    try {
        const [existing] = await getPool().query(
            "SELECT * FROM Users WHERE username = ?", [username]
        );

        if (existing.length > 0) {
            return res.status(400).json({ success: false, message: "Username already exists" });
        }

        const [result] = await getPool().query(
            "INSERT INTO Users (username, password) VALUES (?, ?)",
            [username, password]
        );

        res.json({ success: true, user: { user_id: result.insertId, username } });

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// LOGIN
app.post('/api/login', async (req, res) => {
    const { username, password } = req.body;

    try {
        const [rows] = await getPool().query(
            "SELECT * FROM Users WHERE username = ? AND password = ?",
            [username, password]
        );

        if (rows.length > 0) {
            res.json({
                success: true,
                user: {
                    user_id: rows[0].user_id,
                    username: rows[0].username
                }
            });
        } else {
            res.status(401).json({ success: false, message: "Invalid credentials" });
        }

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


/* ================= PROPERTIES ================= */

// GET ALL
app.get('/api/properties', async (req, res) => {
    try {
        const [rows] = await getPool().query("SELECT * FROM Properties");
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// CREATE
app.post('/api/properties', async (req, res) => {
    const { type, price, location } = req.body;

    try {
        const [result] = await getPool().query(
            "INSERT INTO Properties (type, price, location) VALUES (?, ?, ?)",
            [type, price, location]
        );

        res.json({ success: true, property_id: result.insertId });

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// DELETE
app.delete('/api/properties/:id', async (req, res) => {
    try {
        await getPool().query(
            "DELETE FROM Properties WHERE property_id = ?",
            [req.params.id]
        );
        res.json({ success: true });

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


/* ================= CLIENTS ================= */

// GET
app.get('/api/clients', async (req, res) => {
    try {
        const [rows] = await getPool().query("SELECT * FROM Clients");
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// CREATE
app.post('/api/clients', async (req, res) => {
    const { name, phone } = req.body;

    try {
        const [result] = await getPool().query(
            "INSERT INTO Clients (name, phone) VALUES (?, ?)",
            [name, phone]
        );

        res.json({ success: true, client_id: result.insertId });

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// UPDATE
app.put('/api/clients/:id', async (req, res) => {
    const { name, phone } = req.body;

    try {
        await getPool().query(
            "UPDATE Clients SET name = ?, phone = ? WHERE client_id = ?",
            [name, phone, req.params.id]
        );

        res.json({ success: true });

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// DELETE
app.delete('/api/clients/:id', async (req, res) => {
    try {
        await getPool().query(
            "DELETE FROM Clients WHERE client_id = ?",
            [req.params.id]
        );

        res.json({ success: true });

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


/* ================= TRANSACTIONS ================= */

// GET
app.get('/api/transactions', async (req, res) => {
    try {
        const query = `
            SELECT t.trans_id, t.date, t.type,
                   c.name AS client_name,
                   p.location AS property_location,
                   p.price
            FROM Transactions t
            JOIN Clients c ON t.client_id = c.client_id
            JOIN Properties p ON t.property_id = p.property_id
        `;

        const [rows] = await getPool().query(query);
        res.json(rows);

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// CREATE
app.post('/api/transactions', async (req, res) => {
    const { client_id, property_id, date, type } = req.body;

    try {
        const [result] = await getPool().query(
            "INSERT INTO Transactions (client_id, property_id, date, type) VALUES (?, ?, ?, ?)",
            [client_id, property_id, date, type]
        );

        await getPool().query(
            "UPDATE Properties SET status = ? WHERE property_id = ?",
            ['sold/rented', property_id]
        );

        res.json({ success: true, trans_id: result.insertId });

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


/* ================= REPORTS (🔥 UPDATED) ================= */

app.get('/api/reports', async (req, res) => {
    try {
        const type = req.query.type || 'daily';

        let condition = '';

        if (type === 'daily') {
            condition = "DATE(t.date) = CURDATE()";
        } 
        else if (type === 'monthly') {
            condition = "MONTH(t.date) = MONTH(CURDATE()) AND YEAR(t.date) = YEAR(CURDATE())";
        } 
        else if (type === 'yearly') {
            condition = "YEAR(t.date) = YEAR(CURDATE())";
        }

        // SALES
        const [salesCount] = await getPool().query(`
            SELECT COUNT(*) AS count
            FROM Transactions t
            WHERE t.type='Sale' AND ${condition}
        `);

        // RENTALS
        const [rentalCount] = await getPool().query(`
            SELECT COUNT(*) AS count
            FROM Transactions t
            WHERE t.type='Rental' AND ${condition}
        `);

        // REVENUE
        const [totalRevenue] = await getPool().query(`
            SELECT SUM(p.price) AS revenue
            FROM Transactions t
            JOIN Properties p ON t.property_id = p.property_id
            WHERE t.type='Sale' AND ${condition}
        `);

        res.json({
            sales: salesCount[0].count,
            rentals: rentalCount[0].count,
            revenue: totalRevenue[0].revenue || 0
        });

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


/* ================= STATIC FRONTEND ================= */

const frontendDistPath = path.join(__dirname, '../frontend/dist');
app.use(express.static(frontendDistPath));

/* ================= SERVER ================= */

const PORT = process.env.PORT || 5000;

initDB().then(() => {
    app.listen(PORT, () => {
        console.log(`🚀 Server running on port ${PORT}`);
    });
}).catch(err => {
    console.error("❌ DB Error:", err);
});