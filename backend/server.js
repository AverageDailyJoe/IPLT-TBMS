import express from "express";
import mongoose from "mongoose";
import { usersRoutes } from "./routes/usersRoutes.js";

import http from "http";
import cors from "cors";
import { reportRoutes } from "./routes/reportRoutes.js";
import { hasilRoutes } from "./routes/hasilRoutes.js";
import { anggotaRoutes } from "./routes/anggotaRoutes.js";
import { ticketRoutes } from "./routes/ticketRoutes.js";
import listEndpoints from "express-list-endpoints";

// Initializing Express app
const app = express();

// Enabling CORS for specific origins
app.use(
  cors({
    origin: [
      "http://localhost:5173", // Vite local
      "https://nama-app-kamu.vercel.app", // Vercel
    ],
    credentials: true,
  })
);

// Middleware to receive JSON
app.use(express.json());

// Adding the API end-points and the route handlers
app.use("/api/users", usersRoutes);
app.use("/api/report", reportRoutes);

app.use("/api/hasil", hasilRoutes);
app.use("/api/anggota", anggotaRoutes);
app.use("/api/tickets", ticketRoutes);
app.use('/uploads', express.static('uploads'));

// Connecting to MongoDB using Mongoose
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("Koneksi Sukes");

    app.listen(4000, "localhost", () => {
      console.log("Listening to port 4000");
      console.log(listEndpoints(app));
    });
  })
  .catch((err) => console.log(err));
