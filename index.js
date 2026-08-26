const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const crypto = require('crypto');
const pool = require('./db');
const cors = require('cors');
const path = require('path');

const app = express();
app.use(express.json());
app.use(cors());
app.use(express.static(path.join(__dirname, 'public')));

const JWT_SECRET = process.env.JWT_SECRET || 'super_secret_jwt_key';

// Middleware: Validasi JWT untuk Dashboard User
function verifyJWT(req, res, next) {
  const token = req.headers['authorization']?.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'Akses ditolak: Token JWT tidak ditemukan!' });
  
  jwt.verify(token, JWT_SECRET, (err, decoded) => {
    if (err) return res.status(403).json({ error: 'Token tidak valid atau sudah kadaluarsa' });
    req.user = decoded;
    next();
  });
}

// Middleware: Validasi API Key untuk Konsumsi Data SaaS
async function verifyApiKey(req, res, next) {
  const apiKey = req.headers['x-api-key'];
  if (!apiKey) return res.status(401).json({ error: 'Header x-api-key wajib disertakan!' });

  try {
    const result = await pool.query('SELECT * FROM api_keys WHERE api_key = $1 AND status = $2', [apiKey, 'active']);
    if (result.rows.length === 0) {
      return res.status(403).json({ error: 'API Key tidak valid atau sudah dicabut' });
    }
    req.apiUser = result.rows[0];
    next();
  } catch (err) {
    res.status(500).json({ error: 'Internal server error saat verifikasi API Key' });
  }
}

// --- ENDPOINT OTENTIKASI (JWT) ---
app.post('/api/auth/register', async (req, res) => {
  const { email, password } = req.body;
  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = await pool.query(
      'INSERT INTO users (email, password) VALUES ($1, $2) RETURNING id, email, created_at',
      [email, hashedPassword]
    );
    res.status(201).json({ message: 'Registrasi berhasil', user: newUser.rows[0] });
  } catch (err) {
    res.status(400).json({ error: 'Email sudah terdaftar atau format salah' });
  }
});

app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
    if (user.rows.length === 0) return res.status(404).json({ error: 'User tidak ditemukan' });

    const isValid = await bcrypt.compare(password, user.rows[0].password);
    if (!isValid) return res.status(401).json({ error: 'Password salah' });

    const token = jwt.sign({ id: user.rows[0].id, email: user.rows[0].email }, JWT_SECRET, { expiresIn: '1d' });
    res.json({ message: 'Login sukses', token });
  } catch (err) {
    res.status(500).json({ error: 'Terjadi kesalahan pada server' });
  }
});

// --- ENDPOINT MANAJEMEN API KEY ---
app.post('/api/keys/generate', verifyJWT, async (req, res) => {
  const generatedKey = 'sk-saas-' + crypto.randomBytes(16).toString('hex');
  try {
    const newKey = await pool.query(
      'INSERT INTO api_keys (user_id, api_key, status) VALUES ($1, $2, $3) RETURNING id, api_key, created_at',
      [req.user.id, generatedKey, 'active']
    );
    res.status(201).json({ message: 'API Key berhasil dibuat', data: newKey.rows[0] });
  } catch (err) {
    res.status(500).json({ error: 'Gagal membuat API Key' });
  }
});

app.get('/api/keys', verifyJWT, async (req, res) => {
  try {
    const keys = await pool.query('SELECT id, api_key, status, created_at FROM api_keys WHERE user_id = $1', [req.user.id]);
    res.json({ data: keys.rows });
  } catch (err) {
    res.status(500).json({ error: 'Gagal mengambil data API key' });
  }
});

// --- ENDPOINT UTAMA SAAS (Menyediakan Data Kompleks) ---
app.get('/api/v1/data', verifyApiKey, async (req, res) => {
  const { page = 1, limit = 10, category } = req.query;
  const offset = (page - 1) * limit;

  try {
    let query = 'SELECT * FROM items_data';
    let countQuery = 'SELECT COUNT(*) FROM items_data';
    let queryParams = [];

    if (category) {
      query += ' WHERE category = $1';
      countQuery += ' WHERE category = $1';
      queryParams.push(category);
    }

    query += ' LIMIT $' + (queryParams.length + 1) + ' OFFSET $' + (queryParams.length + 2);
    queryParams.push(limit, offset);

    const data = await pool.query(query, queryParams);
    const count = await pool.query(countQuery, category ? [category] : []);

    res.json({
      status: 'success',
      total_data: parseInt(count.rows[0].count),
      page: parseInt(page),
      limit: parseInt(limit),
      results: data.rows
    });
  } catch (err) {
    res.status(500).json({ error: 'Gagal mengambil data dari database' });
  }
});

if (process.env.NODE_ENV !== 'production') {
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => console.log(`Server berjalan di port ${PORT}`));
}

module.exports = app;