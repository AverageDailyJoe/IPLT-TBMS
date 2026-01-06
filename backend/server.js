import dotenv from "dotenv";
dotenv.config();

import express from "express";
import mongoose from "mongoose";
import cors from "cors";

import { usersRoutes } from "./routes/usersRoutes.js";
import { reportRoutes } from "./routes/reportRoutes.js";
import { hasilRoutes } from "./routes/hasilRoutes.js";
import { anggotaRoutes } from "./routes/anggotaRoutes.js";
import { ticketRoutes } from "./routes/ticketRoutes.js";

import listEndpoints from "express-list-endpoints";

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

/* Routes */
app.use("/api/users", usersRoutes);
app.use("/api/report", reportRoutes);
app.use("/api/hasil", hasilRoutes);
app.use("/api/anggota", anggotaRoutes);
app.use("/api/tickets", ticketRoutes);

/* MongoDB */
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB Connected");

    app.listen(process.env.PORT || 4000, () => {
      console.log("Server running on port", process.env.PORT || 4000);
      console.log(listEndpoints(app));
    });
  })
  .catch((err) => console.log("Mongo error:", err));
