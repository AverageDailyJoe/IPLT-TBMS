import express from "express";
import { getDashboardStats, getTotalUsers } from "../controllers/dasboardController.js";
// import auth from "../middlewares/auth.js"; // Uncomment jika rute ini butuh autentikasi token

const router = express.Router();

// GET /api/dashboard/stats
router.get("/stats", getDashboardStats); // Tambahkan 'auth,' di tengah jika pakai middleware

// GET /api/dashboard/total-users
router.get("/total-users", getTotalUsers);

export { router as dashboardRoutes };