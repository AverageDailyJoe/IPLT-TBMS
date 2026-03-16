import User from "../models/UserModel.js";
import Ticket from "../models/ticketModel.js";

// ─── Helper: last 30 days split into 4 weeks ──────────────────────────────────

function getLast30DaysByWeek() {
  const now = new Date();
  now.setHours(23, 59, 59, 999); // end of today

  const relativeLabels = ["3 Minggu Lalu", "2 Minggu Lalu", "Minggu Lalu", "Minggu Ini"];

  return [3, 2, 1, 0].map((i, index) => {
    // end = hari ini - (i * 7) hari
    const end = new Date(now);
    end.setDate(now.getDate() - i * 7);
    end.setHours(23, 59, 59, 999);

    // start = end - 6 hari (total 7 hari per periode)
    const start = new Date(end);
    start.setDate(end.getDate() - 6);
    start.setHours(0, 0, 0, 0);

    return { label: relativeLabels[index], start, end };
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

    // ── Stat card values ──────────────────────────────────────────────────────
    const [
      totalUsers,
      buka,
      tutup,
      escalated,
      batal,
      baru,
      totalTickets,
      newTicketsLast30,
    ] = await Promise.all([
      User.countDocuments(),
      Ticket.countDocuments({ ticketStatus: "Buka" }),
      Ticket.countDocuments({ ticketStatus: "Tutup" }),
      Ticket.countDocuments({ ticketStatus: "Escalated" }),
      Ticket.countDocuments({ ticketStatus: "Batal" }),
      Ticket.countDocuments({ ticketStatus: "Baru" }),
      Ticket.countDocuments(),
      Ticket.countDocuments({ createdAt: { $gte: thirtyDaysAgo } }),
    ]);

    // ── Chart 1: Tickets by Status (Doughnut) ────────────────────────────────
    const ticketsByStatusRaw = await Ticket.aggregate([
      { $group: { _id: "$ticketStatus", count: { $sum: 1 } } },
    ]);
    const ticketsByStatus = ticketsByStatusRaw.reduce(
      (acc, { _id, count }) => ({ ...acc, [_id]: count }),
      { Baru: 0, Buka: 0, Tutup: 0, Escalated: 0, Batal: 0 }
    );

    // ── Chart 2: Tiket Dibuat + Selesai + Escalated per Week (Grouped Bar) ───
    // Ketiga dataset digabung dalam satu loop agar efisien (3 query per minggu)
    const weeklyComparison = await Promise.all(
      weeks.map(async ({ label, start, end }) => {
        const [created, resolved, escalatedWeek] = await Promise.all([
          // Dibuat: berdasarkan createdAt
          Ticket.countDocuments({
            createdAt: { $gte: start, $lte: end },
          }),
          // Selesai: status Tutup, berdasarkan updatedAt sebagai proxy closedAt
          Ticket.countDocuments({
            ticketStatus: "Tutup",
            updatedAt: { $gte: start, $lte: end },
          }),
          // Escalated: status Escalated, berdasarkan updatedAt sebagai proxy escalatedAt
          Ticket.countDocuments({
            ticketStatus: "Escalated",
            updatedAt: { $gte: start, $lte: end },
          }),
        ]);
        return { label, created, resolved, escalatedWeek };
      })
    );

    // ── Chart 3: Rata-rata waktu penyelesaian per minggu (Line) ───────────────
    // Hitung selisih updatedAt - createdAt untuk tiket Tutup, per minggu
    // Hasilnya dalam jam (hours)
    const avgResolutionTime = await Promise.all(
      weeks.map(async ({ label, start, end }) => {
        const closedTickets = await Ticket.find({
          ticketStatus: "Tutup",
          updatedAt: { $gte: start, $lte: end },
        }).select("createdAt updatedAt");

        if (closedTickets.length === 0) return { label, avgHours: 0 };

        const totalMs = closedTickets.reduce((sum, t) => {
          return sum + (new Date(t.updatedAt) - new Date(t.createdAt));
        }, 0);

        const avgMs = totalMs / closedTickets.length;
        const avgHours = parseFloat((avgMs / (1000 * 60 * 60)).toFixed(1));

        return { label, avgHours };
      })
    );

    res.json({
      totalUsers,
      totalTickets,
      newTicketsLast30,
      buka,
      tutup,
      escalated,
      batal,
      baru,
      // Charts
      ticketsByStatus,
      weeklyComparison,    // Gabungan: created + resolved + escalatedWeek per minggu
      avgResolutionTime,   // Rata-rata jam penyelesaian per minggu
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