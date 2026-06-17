const express = require("express");
const router = express.Router();

const { v4: uuidv4 } = require("uuid");
const pool = require("./connection/dbCon");

// ----------------------------------------------------------------
// POST /api/visits/checkin
// QR 1 — General entry. No company.
// Body: { email, name, phone }
// - If attendee exists by email: Return error (Email already registered)
// - If new attendee: create record then log entry visit
// ----------------------------------------------------------------
router.post("/checkin", async (req, res) => {
  const { email, name, phone } = req.body;

  if (!email)
    return res
      .status(400)
      .json({ success: false, message: "email is required" });

  const normalizedEmail = email.toLowerCase().trim();

  const conn = await pool.getConnection();
  try {
    await conn.beginTransaction();

    const [existing] = await conn.query(
      "SELECT id FROM attendees WHERE email = ?",
      [normalizedEmail],
    );

    if (existing.length) {
      await conn.rollback();
      conn.release();
      return res.status(400).json({
        success: false,
        message: "Email already registered. You are already checked in.",
      });
    }

    // New attendee — name and phone are required
    if (!name || !phone) {
      await conn.rollback();
      conn.release();
      return res.status(400).json({
        success: false,
        message: "New attendee requires name and phone",
        newAttendee: true,
      });
    }
    
    const attendeeId = uuidv4();
    await conn.query(
      "INSERT INTO attendees (id, email, name, phone) VALUES (?, ?, ?, ?)",
      [attendeeId, normalizedEmail, name.trim(), phone.trim()],
    );

    // Log visit (no company)
    const visitId = uuidv4();
    await conn.query(
      "INSERT INTO visits (id, attendee_id, company_id) VALUES (?, ?, NULL)",
      [visitId, attendeeId],
    );

    await conn.commit();
    conn.release();

    res.status(201).json({
      success: true,
      message: "Check-in recorded",
      data: { visitId, attendeeId },
    });
  } catch (err) {
    await conn.rollback();
    conn.release();
    res.status(500).json({ success: false, message: err.message });
  }
});

// ----------------------------------------------------------------
// POST /api/visits/company
// QR 2 — Company booth visit. company_id (slug) required.
// Body: { email, company_id }
// Attendee must already exist (checked in at entry via QR 1).
// Updates the visit table with the company name (company_id).
// ----------------------------------------------------------------
router.post("/company", async (req, res) => {
  const { email, company_id } = req.body;

  if (!email)
    return res
      .status(400)
      .json({ success: false, message: "email is required" });
  if (!company_id)
    return res
      .status(400)
      .json({ success: false, message: "company_id is required" });

  const normalizedEmail = email.toLowerCase().trim();

  try {
    // Verify company exists by slug
    const [companies] = await pool.query(
      "SELECT id, name FROM companies WHERE id = ?",
      [company_id],
    );
    if (!companies.length) {
      return res
        .status(404)
        .json({ success: false, message: "Company not found" });
    }

    // Look up attendee by email — must have checked in at entry first
    const [existing] = await pool.query(
      "SELECT id, name FROM attendees WHERE email = ?",
      [normalizedEmail],
    );
    if (!existing.length) {
      return res.status(404).json({
        success: false,
        message: "You haven't registered at the career fair yet. Please check in at the registration desk first.",
        notCheckedIn: true,
      });
    }

    const attendeeId = existing[0].id;

    // Update the visit table for this attendee with the company_id
    const [updateResult] = await pool.query(
      "UPDATE visits SET company_id = ?, visited_at = CURRENT_TIMESTAMP WHERE attendee_id = ?",
      [company_id, attendeeId]
    );

    if (updateResult.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: "No entry visit record found. Please register at the entrance first.",
      });
    }

    res.status(200).json({
      success: true,
      message: "Booth visit recorded",
      data: {
        attendeeId,
        attendeeName: existing[0].name,
        companyName: companies[0].name,
      },
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ----------------------------------------------------------------
// GET /api/visits — list all visits with attendee + company info (admin)
// ----------------------------------------------------------------
router.get("/", async (req, res) => {
  try {
    const [rows] = await pool.query(`
      SELECT
        v.id          AS visit_id,
        v.visited_at,
        a.id          AS attendee_id,
        a.email,
        a.name,
        a.phone,
        c.id          AS company_id,
        c.name        AS company_name
      FROM visits v
      JOIN attendees a ON a.id = v.attendee_id
      LEFT JOIN companies c ON c.id = v.company_id
      ORDER BY v.visited_at DESC
    `);
    res.json({ success: true, data: rows });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
