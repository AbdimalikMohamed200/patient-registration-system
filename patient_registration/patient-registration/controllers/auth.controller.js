const pool = require("../db/pool");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

function signToken(user) {
  // Keep token simple (only what you need)
  return jwt.sign(
    { id: user.id, email: user.email, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );
}

async function register(req, res) {
  const { name, email, password, role } = req.body;

  const [existing] = await pool.query("SELECT id FROM users WHERE email = ?", [email]);
  if (existing.length > 0) {
    return res.status(409).json({ message: "Email already registered" });
  }

  const password_hash = await bcrypt.hash(password, 10);

  const [result] = await pool.query(
    "INSERT INTO users (name, email, password_hash, role) VALUES (?, ?, ?, ?)",
    [name, email, password_hash, role || "staff"]
  );

  const user = { id: result.insertId, email, role: role || "staff" };
  const token = signToken(user);

  return res.status(201).json({ message: "Registered", token });
}

async function login(req, res) {
  const { email, password } = req.body;

  const [rows] = await pool.query(
    "SELECT id, email, password_hash, role FROM users WHERE email = ?",
    [email]
  );

  if (rows.length === 0) {
    return res.status(401).json({ message: "Invalid email or password" });
  }

  const user = rows[0];
  const ok = await bcrypt.compare(password, user.password_hash);
  if (!ok) return res.status(401).json({ message: "Invalid email or password" });

  const token = signToken(user);
  return res.json({ message: "Logged in", token });
}

async function me(req, res) {
  // req.user comes from JWT middleware
  const [rows] = await pool.query(
    "SELECT id, name, email, role, created_at FROM users WHERE id = ?",
    [req.user.id]
  );

  if (rows.length === 0) return res.status(404).json({ message: "User not found" });
  return res.json(rows[0]);
}

module.exports = { register, login, me };
