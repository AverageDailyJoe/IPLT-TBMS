import express from "express";
import auth from "../middlewares/auth.js";
import { openTickets, cancelTickets, closeTickets, escalateTickets, addTickets, getTickets, getUserTickets, updateTicketStatus } from "../controllers/ticketController.js";
import upload from "../multers/multerApi.js";
const router = express.Router();

// Rute PUT untuk otorisasi sampel
router.put('/:ticketId/openTicket', auth, openTickets);

router.get('/All-Tickets', auth, getTickets);

router.get('/User-Tickets', auth, getUserTickets);

router.put('/:ticketId/cancelTicket', auth, cancelTickets);

router.put('/:ticketId/closeTicket', auth, closeTickets);

router.put('/:ticketId/escalateTicket', auth, escalateTickets);

router.post('/addTicket', auth, upload.single('attachment'), addTickets);

router.patch('/:id/status', auth, updateTicketStatus);

export { router as ticketRoutes };
