import mongoose from "mongoose";

const TicketSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    nama: {
      type: String,
      required: true,
    },
    phone: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: false,
    },
    location: {
      type: String,
      required: false,
    },
    dept: {
      type: String,
      required: false,
    },
    reportType: {
      type: String,
      enum: ["PC", "Display", "Jaringan", "Printer", "Software", "Lainnya"],
      required: true,
    },
    ticketId: {
      type: String,
      required: true,
    },
    ticketTitle: {
      type: String,
      required: true,
    },
    ticketDescription: {
      type: String,
      required: true,
    },
    ticketStatus: {
      type: String,
      enum: ["Baru", "Batal", "Escalated", "Buka", "Tutup"],
      required: true,
      default: "Baru",
    },
    attachment: {
      type: String,
      required: false,
    },
    priority: {
      type: String,
      enum: ["Rendah", "Sedang", "Tinggi"],
      required: false,
      default: "Rendah",
    },
    onWorkingBy: {
      type: String,
      required: false,
    },
    createdAt: {
      type: Date,
      required: true,
    },
    updatedAt: {
        type: Date,
        required: false,
    },
    openedBy: {
      type: String,
      required: false,
    },
    closedBy: {
      type: String,
      required: false,
    },
    escalatedBy: {
      type: String,
      required: false,
    },
    canceledBy: {
      type: String,
      required: false,
    },
    adminName: {
      type: String,
      required: false,
    },
    
  },
  {
    timestamps: true,
  }
);
const Ticket = mongoose.model("Ticket", TicketSchema);

export default Ticket;

