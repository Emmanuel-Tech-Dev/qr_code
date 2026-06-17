const express = require("express");
const pool = require("./connection/dbCon");
const { slugify } = require("./helpers");
const router = express.Router();

// GET /api/companies — list all companies (used to populate dropdown + QR list)
router.get("/", async (req, res) => {
  try {
    const [rows] = await pool.query(
      "SELECT id, name, created_at FROM companies ORDER BY name ASC",
    );
    res.json({ success: true, data: rows });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET /api/companies/:id — single company
router.get("/:id", async (req, res) => {
  try {
    const [rows] = await pool.query(
      "SELECT id, name, created_at FROM companies WHERE id = ?",
      [req.params.id],
    );
    if (!rows.length)
      return res
        .status(404)
        .json({ success: false, message: "Company not found" });
    res.json({ success: true, data: rows[0] });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// POST /api/companies — create a new company (admin)
router.post("/", async (req, res) => {
  const { name } = req.body;
  if (!name || !name.trim()) {
    return res
      .status(400)
      .json({ success: false, message: "Company name is required" });
  }

  const id = slugify(name);

  try {
    await pool.query("INSERT INTO companies (id, name) VALUES (?, ?)", [
      id,
      name.trim(),
    ]);
    res.status(201).json({ success: true, data: { id, name: name.trim() } });
  } catch (err) {
    if (err.code === "ER_DUP_ENTRY") {
      return res
        .status(409)
        .json({ success: false, message: "Company already exists" });
    }
    res.status(500).json({ success: false, message: err.message });
  }
});

// DELETE /api/companies/:id — remove a company (admin)
router.delete("/:id", async (req, res) => {
  try {
    const [result] = await pool.query("DELETE FROM companies WHERE id = ?", [
      req.params.id,
    ]);
    if (result.affectedRows === 0) {
      return res
        .status(404)
        .json({ success: false, message: "Company not found" });
    }
    res.json({ success: true, message: "Company deleted" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
