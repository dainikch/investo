const sql = require('mssql');

const config = {
  user: 'sa',
  password: '123',     // Replace with your sa password
  server: 'localhost\\SQLEXPRESS',
  database: 'INVESTO',
  options: {
    encrypt: false,                   // SSL off for local dev
    trustServerCertificate: true
  }
};

sql.connect(config)
  .then(() => console.log(' MSSQL Connected'))
  .catch(err => console.log(' DB Connection Error:', err));

module.exports = sql;
