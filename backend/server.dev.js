import dotenv from "dotenv";
dotenv.config();
import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import requestIp from "request-ip";
import { usersRoutes } from "./routes/usersRoutes.js";
import { reportRoutes } from "./routes/reportRoutes.js";
import { hasilRoutes } from "./routes/hasilRoutes.js";
import { anggotaRoutes } from "./routes/anggotaRoutes.js";
import { ticketRoutes } from "./routes/ticketRoutes.js";
import { dashboardRoutes } from "./routes/dashboardRoutes.js";

const app = express();

/* CORS — dev mode izinkan localhost:5173 */
app.use(cors({
  origin: ["http://localhost:5173", process.env.FRONTEND_URL],
  credentials: true,
}));

/* Middleware */
app.use(express.json());
app.use("/uploads", express.static("uploads"));
app.use((req, res, next) => {
  const clientIp = requestIp.getClientIp(req);
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.originalUrl} - IP: ${clientIp}`);
  next();
});

/* Routes */
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/users", usersRoutes);
app.use("/api/report", reportRoutes);
app.use("/api/hasil", hasilRoutes);
app.use("/api/anggota", anggotaRoutes);
app.use("/api/tickets", ticketRoutes);

/* MongoDB */
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB Connected (DEVELOPER MODE)");
    const PORT = 5000; // ← port berbeda dari production
    app.listen(PORT, "0.0.0.0", () => {
      console.log(`Backend DEV running on http://localhost:${PORT}`);
      console.log(`Frontend DEV: jalankan "npm run dev" di folder frontend`);
      console.log(`_______PERINGATAN DEVELOPER MODE_______`)
    });
  })
  .catch((err) => console.log("Mongo error:", err));