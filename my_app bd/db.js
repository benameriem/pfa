// db.js
require('dotenv').config();

const mysql = require('mysql2/promise');

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: process.env.DB_PORT || 3306, // 👈 ajout du port
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Test de connexion
pool.getConnection()
  .then(connection => {
    console.log("Connecte a MySQL avec pool");
    connection.release();
  })
  .catch(err => {
    console.error("Erreur connexion MySQL:", err.message);
  });

module.exports = pool;