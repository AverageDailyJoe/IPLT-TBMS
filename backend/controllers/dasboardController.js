import User from "../models/UserModel.js";
import Ticket from "../models/ticketModel.js";

// ─── Helper: last 30 days split into 4 weeks ──────────────────────────────────

function getLast30DaysByWeek() {
  const now = new Date();
  return [3, 2, 1, 0].map((i) => {
    const end = new Date(now);
    end.setDate(now.getDate() - i * 7);
    end.setHours(23, 59, 59, 999);

    const start = new Date(end);
    start.setDate(end.getDate() - 6);
    start.setHours(0, 0, 0, 0);

    return { label: `Week ${4 - i}`, start, end };
  });
}

// ─── Controllers ──────────────────────────────────────────────────────────────

export const getDashboardStats = async (req, res) => {
  try {
    const now = new Date();
    const thirtyDaysAgo = new Date(now);
    thirtyDaysAgo.setDate(now.getDate() - 30);
    thirtyDaysAgo.setHours(0, 0, 0, 0);

    const weeks = getLast30DaysByWeek();

    // ── Stat card values ────────────────────────────────────────────────────
    // Field yang benar adalah "ticketStatus", bukan "status"
    const [
      totalUsers,
      buka,         // was: openTickets
      tutup,        // was: tutupTickets
      escalated,    // was: escalateTickets — enum aslinya "Escalated" bukan "Escalate"
      batal,
      baru,
      totalTickets,
      newTicketsLast30,
    ] = await Promise.all([
      User.countDocuments(),
      Ticket.countDocuments({ ticketStatus: "Buka" }),
      Ticket.countDocuments({ ticketStatus: "Tutup" }),
      Ticket.countDocuments({ ticketStatus: "Escalated" }), // ← fix typo "Escalate" → "Escalated"
      Ticket.countDocuments({ ticketStatus: "Batal" }),
      Ticket.countDocuments({ ticketStatus: "Baru" }),
      Ticket.countDocuments(),
      Ticket.countDocuments({ createdAt: { $gte: thirtyDaysAgo } }),
    ]);

    // ── Chart 1: Tickets by Status (Doughnut) ─────────────────────────────
    // Aggregate pada field "ticketStatus", bukan "status"
    const ticketsByStatusRaw = await Ticket.aggregate([
      { $group: { _id: "$ticketStatus", count: { $sum: 1 } } },
    ]);

    const ticketsByStatus = ticketsByStatusRaw.reduce(
      (acc, { _id, count }) => ({ ...acc, [_id]: count }),
      // Default 0 untuk semua nilai enum yang mungkin
      { Baru: 0, Buka: 0, Tutup: 0, Escalated: 0, Batal: 0 }
    );

    // ── Chart 2: Tickets Created per Week (Bar) ────────────────────────────
    // createdAt ada di model, aman dipakai
    const ticketsPerWeek = await Promise.all(
      weeks.map(async ({ label, start, end }) => ({
        label,
        created: await Ticket.countDocuments({
          createdAt: { $gte: start, $lte: end },
        }),
      }))
    );

    // ── Chart 3: Tickets Resolved (Tutup) per Week (Line) ─────────────────
    // Model tidak punya field "resolvedAt" → pakai "updatedAt" sebagai proxy
    // (updatedAt berubah saat status di-update ke "Tutup")
    const ticketsResolvedPerWeek = await Promise.all(
      weeks.map(async ({ label, start, end }) => ({
        label,
        resolved: await Ticket.countDocuments({
          ticketStatus: "Tutup",          // ← field & value yang benar
          updatedAt: { $gte: start, $lte: end }, // ← pakai updatedAt, bukan resolvedAt
        }),
      }))
    );

    res.json({
      totalUsers,
      totalTickets,
      newTicketsLast30,
      // Stat cards per status
      buka,
      tutup,
      escalated,
      batal,
      baru,
      // Charts
      ticketsByStatus,
      ticketsPerWeek,
      ticketsResolvedPerWeek,
    });
  } catch (err) {
    console.error("Dashboard stats error:", err);
    res.status(500).json({ error: "Failed to fetch dashboard stats" });
  }
};

export const getTotalUsers = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    res.json({ totalUsers });
  } catch {
    res.status(500).json({ error: "Failed" });
  }
};