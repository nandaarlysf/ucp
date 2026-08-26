const pool = require('./db');
const fs = require('fs');
const path = require('path');

async function initDb() {
  try {
    const sqlPath = path.join(__dirname, 'schema.sql');
    const sql = fs.readFileSync(sqlPath, 'utf8');
    
    console.log('Menghubungkan ke database dan membuat tabel...');
    await pool.query(sql);
    console.log('Database berhasil diinisialisasi dengan tabel dan 55 data kompleks!');
    
    await pool.end();
    process.exit(0);
  } catch (err) {
    console.error('Gagal menginisialisasi database:', err);
    process.exit(1);
  }
}

initDb();
