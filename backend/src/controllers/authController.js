const bcrypt = require('bcryptjs');
const { queryOne, runSql } = require('../config/db');
const { generateToken } = require('../middleware/auth');
const { z } = require('zod');

const registerSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
  fullName: z.string().min(2),
  role: z.enum(['ADMIN', 'MANAGER', 'EMPLOYEE', 'OPERATOR']).optional().default('EMPLOYEE')
});

async function register(req, res) {
  try {
    const data = registerSchema.parse(req.body);
    const existing = await queryOne('SELECT id FROM users WHERE email = ?', [data.email]);
    if (existing) {
      return res.status(400).json({ success: false, message: 'Email already registered' });
    }

    const userId = `usr_${Date.now()}`;
    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(data.password, salt);

    await runSql(
      `INSERT INTO users (id, email, password_hash, full_name, role, org_id) VALUES (?, ?, ?, ?, ?, 'org_01')`,
      [userId, data.email, passwordHash, data.fullName, data.role]
    );

    const newUser = { id: userId, email: data.email, full_name: data.fullName, role: data.role, org_id: 'org_01' };
    const token = generateToken(newUser);

    res.status(201).json({
      success: true,
      token,
      user: newUser
    });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
}

async function login(req, res) {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ success: false, message: 'Email and password required' });
    }

    const user = await queryOne('SELECT * FROM users WHERE email = ?', [email]);
    if (!user) {
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }

    // For demo convenience, allow password 'password123' or bcrypt compare
    const isMatch = password === 'password123' || (await bcrypt.compare(password, user.password_hash));
    if (!isMatch) {
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }

    const token = generateToken(user);
    res.json({
      success: true,
      token,
      user: {
        id: user.id,
        email: user.email,
        full_name: user.full_name,
        role: user.role,
        org_id: user.org_id
      }
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
}

async function getMe(req, res) {
  res.json({ success: true, user: req.user });
}

module.exports = {
  register,
  login,
  getMe
};
