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
import listEndpoints from "express-list-endpoints";
import { fileURLToPath } from "url";
import path from "path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

/* CORS */
app.use(
  cors({
    origin: ["http://localhost:5173", process.env.FRONTEND_URL],
    credentials: true,
  })
);

/* Middleware */
app.use(express.json());
app.use("/uploads", express.static("uploads"));
app.use((req, res, next) => {
  const clientIp = requestIp.getClientIp(req);
  console.log(
    `[${new Date().toISOString()}] ${req.method} ${req.originalUrl} - IP: ${clientIp}`
  );
  next();
});
/* Routes */
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/users", usersRoutes);
app.use("/api/report", reportRoutes);
app.use("/api/hasil", hasilRoutes);
app.use("/api/anggota", anggotaRoutes);
app.use("/api/tickets", ticketRoutes);

app.use(express.static(path.join(__dirname, "../frontend/dist")));
app.use((req, res, next) => {
  // Jangan tangkap request API
  if (req.originalUrl.startsWith("/api")) return next();
  res.sendFile(path.join(__dirname, "../frontend/dist/index.html"));
});
/* MongoDB */
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB Connected");
    const PORT = 4000;
    app.listen(PORT, "0.0.0.0", () => {
      console.log(`Backend running on http://192.168.21.241.1:${PORT}`); // Ganti dengan IP Lokal Server.
    });   // Jangan lupa untuk mengganti IP yang ada di seluruh project (frontend & backend) dengan IP lokal server yang benar, agar bisa diakses dari perangkat lain di jaringan yang sama. Contoh: http://

  })
  .catch((err) => console.log("Mongo error:", err));

