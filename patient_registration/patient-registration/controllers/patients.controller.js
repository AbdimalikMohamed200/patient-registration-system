const pool = require("../db/pool");

async function createPatient(req, res) {
  const { full_name, gender, age, phone, address, diagnosis } = req.body;

  const [result] = await pool.query(
    `INSERT INTO patients (full_name, gender, age, phone, address, diagnosis)
     VALUES (?, ?, ?, ?, ?, ?)`,
    [full_name, gender, age, phone || null, address || null, diagnosis || null]
  );

  const [rows] = await pool.query("SELECT * FROM patients WHERE id = ?", [result.insertId]);
  return res.status(201).json(rows[0]);
}

async function listPatients(req, res) {
  const [rows] = await pool.query("SELECT * FROM patients ORDER BY id DESC");
  return res.json(rows);
}

async function getPatient(req, res) {
  const id = Number(req.params.id);
  const [rows] = await pool.query("SELECT * FROM patients WHERE id = ?", [id]);
  if (rows.length === 0) return res.status(404).json({ message: "Patient not found" });
  return res.json(rows[0]);
}

async function updatePatient(req, res) {
  const id = Number(req.params.id);

  // Build updates dynamically (simple logic)
  const allowed = ["full_name", "gender", "age", "phone", "address", "diagnosis"];
  const updates = [];
  const values = [];

  for (const key of allowed) {
    if (req.body[key] !== undefined) {
      updates.push(`${key} = ?`);
      values.push(req.body[key]);
    }
  }

  if (updates.length === 0) {
    return res.status(400).json({ message: "No fields to update" });
  }

  values.push(id);

  const [result] = await pool.query(
    `UPDATE patients SET ${updates.join(", ")} WHERE id = ?`,
    values
  );

  if (result.affectedRows === 0) return res.status(404).json({ message: "Patient not found" });

  const [rows] = await pool.query("SELECT * FROM patients WHERE id = ?", [id]);
  return res.json(rows[0]);
}

async function deletePatient(req, res) {
  const id = Number(req.params.id);
  const [result] = await pool.query("DELETE FROM patients WHERE id = ?", [id]);
  if (result.affectedRows === 0) return res.status(404).json({ message: "Patient not found" });
  return res.json({ message: "Deleted" });
}

module.exports = {
  createPatient,
  listPatients,
  getPatient,
  updatePatient,
  deletePatient,
};
