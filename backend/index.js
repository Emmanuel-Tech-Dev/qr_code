require("dotenv").config();
const express = require("express");
const cors = require("cors");

const companiesRouter = require("./cRoutes");
const attendeesRouter = require("./aRoutes");
const visitsRouter = require("./vRoutes");
const qrRouter = require("./qrRoute");

const app = express();
const PORT = process.env.PORT || 3000;

// ── Middleware ─────────────────────────────────────────────────
app.use(cors());
app.use(express.json());

// ── API Routes ─────────────────────────────────────────────────
app.use("/api/companies", companiesRouter);
app.use("/api/attendees", attendeesRouter);
app.use("/api/visits", visitsRouter);
app.use("/api/qr", qrRouter);

// ── Health check ───────────────────────────────────────────────
app.get("/health", (req, res) => res.json({ status: "ok" }));

// ── 404 catch-all ──────────────────────────────────────────────
app.use((req, res) =>
  res.status(404).json({ success: false, message: "Route not found" }),
);

// ── Global error handler ───────────────────────────────────────
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ success: false, message: "Internal server error" });
});

app.listen(PORT, () => console.log(`Visitor system running on port ${PORT}`));
