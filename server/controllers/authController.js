const sql = require('mssql');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// REGISTER
exports.register = async (req, res) => {
  const { name, email, phone, password } = req.body;

  try {
    const pool = await sql.connect();

    const existing = await pool.request()
      .input('email', sql.NVarChar, email)
      .input('phone', sql.NVarChar, phone)
      .query('SELECT * FROM users WHERE email = @email OR phone = @phone');

    if (existing.recordset.length > 0) {
      return res.status(400).json({ msg: 'User with this email or phone already exists' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await pool.request()
      .input('name', sql.NVarChar, name)
      .input('email', sql.NVarChar, email)
      .input('phone', sql.NVarChar, phone)
      .input('password', sql.NVarChar, hashedPassword)
      .query('INSERT INTO users (name, email, phone, password) VALUES (@name, @email, @phone, @password)');

    res.status(201).json({ msg: 'User registered successfully' });

  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Server error' });
  }
};

// LOGIN
exports.login = async (req, res) => {
 const { emailOrPhone, password } = req.body;
const identifier = emailOrPhone;


  try {
    const pool = await sql.connect();

    const result = await pool.request()
      .input('identifier', sql.NVarChar, identifier)
      .query('SELECT * FROM users WHERE email = @identifier OR phone = @identifier');

    const user = result.recordset[0];
    if (!user) return res.status(400).json({ msg: 'Invalid email/phone or password' });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ msg: 'Invalid credentials' });

    const token = jwt.sign({ id: user.id }, 'secret123', { expiresIn: '1d' });

    res.json({ token, user: { id: user.id, name: user.name, email: user.email, phone: user.phone } });

  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Server error' });
  }
};
