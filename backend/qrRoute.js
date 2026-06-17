const express = require("express");
const router = express.Router();
const QRCode = require("qrcode");
const pool = require("./connection/dbCon");
require("dotenv").config();

const FRONTEND_URL = process.env.FRONTEND_URL || "http://localhost:5173";

// QR options — high error correction so it still scans when printed small
const QR_OPTS = {
  errorCorrectionLevel: "H",
  type: "image/png",
  margin: 2,
  width: 400,
};

// GET /api/qr/entry — QR for general entry (QR 1)
// Returns a PNG image pointing to /checkin
router.get("/entry", async (req, res) => {
  try {
    const url = `${FRONTEND_URL}/entry`;
    const buffer = await QRCode.toBuffer(url, QR_OPTS);
    res.set("Content-Type", "image/png");
    res.send(buffer);
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET /api/qr/company/:id — QR for a specific company (QR 2)
// Returns a PNG image pointing to /visit?company=<id>
router.get("/company/:id", async (req, res) => {
  const { id } = req.params;

  const [companies] = await pool.query(
    "SELECT id, name FROM companies WHERE id = ?",
    [id],
  );
  if (!companies.length) {
    return res
      .status(404)
      .json({ success: false, message: "Company not found" });
  }

  try {
    const url = `${FRONTEND_URL}/company/${id}`;
    const buffer = await QRCode.toBuffer(url, QR_OPTS);
    res.set("Content-Type", "image/png");
    res.send(buffer);
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET /api/qr/all — returns JSON list of all QR data URLs (for the admin UI)
router.get("/all", async (req, res) => {
  try {
    const [companies] = await pool.query(
      "SELECT id, name FROM companies ORDER BY name ASC",
    );

    const entryUrl = `${FRONTEND_URL}/entry`;
    const entryQR = await QRCode.toDataURL(entryUrl, QR_OPTS);

    const companyQRs = await Promise.all(
      companies.map(async (c) => {
        const url = `${FRONTEND_URL}/company/${c.id}`;
        const dataUrl = await QRCode.toDataURL(url, QR_OPTS);
        return { id: c.id, name: c.name, url, qr: dataUrl };
      }),
    );

    res.json({
      success: true,
      data: {
        entry: { url: entryUrl, qr: entryQR },
        companies: companyQRs,
      },
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
