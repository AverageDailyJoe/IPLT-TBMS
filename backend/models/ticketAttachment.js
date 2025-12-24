import mongoose from "mongoose";

const TicketAttachementSchema = new mongoose.Schema(
  {
    fileName: { type: String, required: true },
    filePath: { type: String, required: true }, // Alamat file di server
    fileType: { type: String },
    fileSize: { type: Number },
    uploadedAt: { type: Date, default: Date.now },
  },
  {
    timestamps: true,
  }
);

const Ticket = mongoose.model("TicketAttachement", TicketAttachementSchema);

export default Ticket;
