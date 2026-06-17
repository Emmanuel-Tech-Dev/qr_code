const express = require("express");
const router = express.Router();
const { v4: uuidv4 } = require("uuid");
const pool = require("./connection/dbCon");

// GET /api/attendees — list all (admin)
router.get("/", async (req, res) => {
  try {
    const [rows] = await pool.query(
      "SELECT id, email, name, phone, created_at FROM attendees ORDER BY created_at DESC",
    );
    res.json({ success: true, data: rows });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET /api/attendees/lookup?email=x — check if attendee exists by email
// Used by the frontend: if found, pre-fill name+phone; if not, show full form
router.get("/lookup", async (req, res) => {
  const { email } = req.query;
  if (!email)
    return res
      .status(400)
      .json({ success: false, message: "email query param required" });

  try {
    const [rows] = await pool.query(
      "SELECT id, email, name, phone FROM attendees WHERE email = ?",
      [email.toLowerCase().trim()],
    );
    if (!rows.length) return res.json({ success: true, found: false });
    res.json({ success: true, found: true, data: rows[0] });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET /api/attendees/:id
router.get("/:id", async (req, res) => {
  try {
    const [rows] = await pool.query(
      "SELECT id, email, name, phone, created_at FROM attendees WHERE id = ?",
      [req.params.id],
    );
    if (!rows.length)
      return res
        .status(404)
        .json({ success: false, message: "Attendee not found" });
    res.json({ success: true, data: rows[0] });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
