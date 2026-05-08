const mysql = require('mysql2/promise');
require('dotenv').config();

let pool;

async function initDB() {
    try {
        const connection = await mysql.createConnection({
            host: process.env.DB_HOST || '127.0.0.1',
            user: process.env.DB_USER || 'root',
            password: process.env.DB_PASSWORD || '',
        });

        await connection.query(`CREATE DATABASE IF NOT EXISTS \`${process.env.DB_NAME || 'realestate_db'}\``);
        await connection.end();

        pool = mysql.createPool({
            host: process.env.DB_HOST || '127.0.0.1',
            user: process.env.DB_USER || 'root',
            password: process.env.DB_PASSWORD || '',
            database: process.env.DB_NAME || 'realestate_db',
            waitForConnections: true,
            connectionLimit: 10,
            queueLimit: 0
        });

        // Initialize schema
        await pool.query(`
            CREATE TABLE IF NOT EXISTS Users (
                user_id INT AUTO_INCREMENT PRIMARY KEY,
                username VARCHAR(50) NOT NULL UNIQUE,
                password VARCHAR(255) NOT NULL
            )
        `);
        // Seed an admin user if it doesn't exist
        await pool.query(`
            INSERT IGNORE INTO Users (username, password)
            VALUES ('admin', 'admin123')
        `);

        await pool.query(`
            CREATE TABLE IF NOT EXISTS Properties (
                property_id INT AUTO_INCREMENT PRIMARY KEY,
                type VARCHAR(50) NOT NULL,
                price DECIMAL(10, 2) NOT NULL,
                location VARCHAR(255) NOT NULL,
                status VARCHAR(20) DEFAULT 'available'
            )
        `);

        await pool.query(`
            CREATE TABLE IF NOT EXISTS Clients (
                client_id INT AUTO_INCREMENT PRIMARY KEY,
                name VARCHAR(100) NOT NULL,
                phone VARCHAR(20) NOT NULL
            )
        `);

        await pool.query(`
            CREATE TABLE IF NOT EXISTS Transactions (
                trans_id INT AUTO_INCREMENT PRIMARY KEY,
                client_id INT,
                property_id INT,
                date DATE NOT NULL,
                type ENUM('Sale', 'Rental') NOT NULL,
                FOREIGN KEY (client_id) REFERENCES Clients(client_id) ON DELETE CASCADE,
                FOREIGN KEY (property_id) REFERENCES Properties(property_id) ON DELETE CASCADE
            )
        `);

        console.log("Database & Data schema initialized successfully.");
    } catch (error) {
        console.error("Database initialization failed:", error);
        throw error;
    }
}

function getPool() {
    return pool;
}

module.exports = { initDB, getPool };
