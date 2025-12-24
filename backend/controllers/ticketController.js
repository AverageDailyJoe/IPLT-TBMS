import Ticket from "../models/ticketModel.js";
import User from "../models/UserModel.js";
import mongoose from "mongoose";

const generateNumber = () => {
  // Menghasilkan 4 digit angka (1000 - 9999) agar panjang ID konsisten
  return Math.floor(1000 + Math.random() * 9000);
};

const generateTicketId = () => {
  const date = new Date();
  const prefix = "TMTIC";
  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const year = date.getFullYear();
  const randomNumber = generateNumber();

  // Format: TMTIC202512189421
  return `${prefix}${year}${month}${day}${randomNumber}`;
};

// --- Test Unit for generateTicketId ---
const testGenerateTicketId = () => {
  console.log("--- Running Test Unit for generateTicketId ---");
  const id1 = generateTicketId();
  const id2 = generateTicketId();

  console.log("Generated Ticket ID 1:", id1);
  console.log("Generated Ticket ID 2:", id2);

  // Basic checks
if (id1.startsWith("TMTIC") && id1.length === 17) { // Ubah 20 menjadi 17
  console.log("Test 1 (Format and Length): PASSED");
} else {
  console.error(`Test 1 (Format and Length): FAILED (Length is ${id1.length})`);
}

  if (id1 !== id2) {
    console.log("Test 2 (Uniqueness): PASSED");
  } else {
    console.error("Test 2 (Uniqueness): FAILED - IDs are not unique");
  }

  const date = new Date();
  const expectedYear = date.getFullYear().toString();
  if (id1.includes(expectedYear)) {
    console.log("Test 3 (Year inclusion): PASSED");
  } else {
    console.error("Test 3 (Year inclusion): FAILED - Year not found in ID");
  }
  console.log("--- Finished Test Unit for generateTicketId ---");
};

const addTickets = async (req, res) => {
  try {
    const user = await User.findById(req.user._id); 
    if (!user) return res.status(404).json({ error: "User tidak ditemukan" });

    if (!req.body || Object.keys(req.body).length === 0) {
      return res.status(400).json({ error: "Data tiket tidak boleh kosong" });
    }
    
    const attachmentData = req.file ? {
      fileName: req.file.originalname,
      filePath: req.file.path,
    } : null;

const newTicket = new Ticket({
      ...req.body,               // berisi ticketTitle, ticketDescription, reportType
      ticketId: generateTicketId(),
      user: user._id,
      nama: user.nama,           // Sesuai skema baru
      phone: user.phone,         // Sesuai skema baru
      dept: user.dept,           // Sesuai skema baru
      location: user.location,   // Sesuai skema baru
      attachment: attachmentData ? attachmentData.filePath : null,
      createdAt: new Date(),     // Memenuhi 'required: true' di skema
      ticketStatus: "Baru"       // Default value
    });
    const savedTicket = await newTicket.save();
    res.status(201).json({ success: true, data: savedTicket });
  } catch (error) {
    // Memberikan pesan error yang lebih spesifik jika validasi gagal
    res.status(500).json({ error: error.message });
  }
};

// --- Test Unit for addTickets ---
const testAddTickets = async () => {
  console.log("\n--- Running Test Unit for addTickets ---");

  // Mock User and Request objects
  const mockUser = {
    _id: new mongoose.Types.ObjectId(),
    namaUser: "Test User",
  };

  // Mock Ticket Model (to prevent actual DB interaction during testing)
  const mockTicketModel = {
    insertMany: async (tickets, options) => {
      console.log("Mock Ticket.insertMany called with:", tickets);
      // Simulate successful insertion
      return tickets.map((ticket, index) => ({ ...ticket, _id: new mongoose.Types.ObjectId() }));
    },
  };

  // Mock User Model (to prevent actual DB interaction during testing)
  const mockUserModel = {
    findById: async (id) => {
      console.log("Mock User.findById called with:", id);
      if (id.toString() === mockUser._id.toString()) {
        return mockUser;
      }
      return null;
    },
  };

  // Replace actual models with mocks for testing
  const originalTicket = Ticket;
  const originalUser = User;
  Ticket = mockTicketModel;
  User = mockUserModel;

  // Test Case 1: Single ticket addition
  console.log("\n--- Test Case 1: Single Ticket ---");
  let mockReq1 = {
    body: {
      subject: "Test Subject 1",
      description: "Test Description 1",
      priority: "High",
    },
    user: { _id: mockUser._id },
    file: undefined,
  };
  
let mockRes1 = {
  status: function (s) { this.statusCode = s; return this; },
  json: function (data) {
    console.log("Response 1:", this.statusCode, data);
    // Cek apakah data ada (object), bukan length (array)
    if (this.statusCode === 201 && data.success && data.data.ticketTitle === "Test Subject 1") {
      console.log("Test Case 1: PASSED");
    } else {
      console.error("Test Case 1: FAILED");
    }
  },
  };
  await addTickets(mockReq1, mockRes1);

  // Test Case 2: Empty body
  console.log("\n--- Test Case 2: Empty Body ---");
  let mockReq2 = { body: [], user: { _id: mockUser._id } };
  let mockRes2 = {
    status: function (s) { this.statusCode = s; return this; },
    json: function (data) {
      console.log("Response 2 (Empty Body):", this.statusCode, data);
      if (this.statusCode === 400 && data.error) {
        console.log("Test Case 2: PASSED");
      } else {
        console.error("Test Case 2: FAILED");
      }
    },
  };
  await addTickets(mockReq2, mockRes2);

  // Restore original models
  Ticket = originalTicket;
  User = originalUser;
  console.log("--- Finished Test Unit for addTickets ---");
};

const old_getTickets = async (_req,res) => {try {
    // Grab all the samples from DB
    const tickets = await Ticket.find().sort({ createdAt: "desc" });
    res.status(200).json({ tickets });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getTickets = async (req, res) => {
  try {
    const { status, startDate, endDate, page = 1, limit = 10 } = req.query;
    const query = {};

    // 1. Filter Status
    if (status) query.ticketStatus = status;

    // 2. Filter Tanggal
    if (startDate && endDate) {
      query.createdAt = {
        $gte: new Date(startDate),
        $lte: new Date(endDate + "T23:59:59.999Z"), // Sampai akhir hari
      };
    }

    // 3. Logika Pagination
    const skip = (page - 1) * limit;
    const total = await Ticket.countDocuments(query);
    const tickets = await Ticket.find(query)
      .sort({ createdAt: "desc" })
      .skip(skip)
      .limit(parseInt(limit));

    res.status(200).json({
      tickets,
      totalPages: Math.ceil(total / limit),
      currentPage: parseInt(page),
      totalTickets: total
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getUserTickets = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    const tickets = await Ticket.find({ user: user._id }).sort({
      createdAt: "desc",
      updatedAt: "desc",
    });

    res.status(200).json({
      tickets, // Changed from userSamples to samples
      nama: user.nama,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const openTickets = async (req, res) => {
console.log("TicketId parameter:", req.params.ticketId);
  console.log("req.params:", req.params);

  if (!req.params.ticketId) {
    console.log("ticketId parameter is empty");
    return res.status(400).json({ error: "ticketId tidak valid" });
  }

  // Extract authorizedBy from the request body
  const { openedBy } = req.body;

  if (!openedBy) {
    console.log("openedBy parameter is empty");
    return res.status(400).json({ error: "openedBy tidak valid" });
  }

  try {
    // Check if the ticket exists
    console.log("Searching for Ticket with ticketId:", req.params.ticketId);
    const ticket = await Ticket.findOne({ ticketId: req.params.ticketId });
    console.log(
      "Query:",
      Ticket.findOne({ ticketId: req.params.ticketId })._conditions
    );
    console.log("Ticket found:", ticket);

    if (!ticket) {
      console.log("Ticket not found");
      return res.status(404).json({ error: "Ticket tidak ditemukan" });
    }

    // Open Ticket
    console.log("Opening Ticket");
    ticket.openedBy = openedBy; // Set openedBy to the namaUser value
    ticket.onWorkingBy = openedBy; 
    (ticket.status = "Buka"), await ticket.save();
    console.log("Ticket opened");
  } catch (error) {
    console.log("Error occurred:", error);
    // Handle error
    res.status(500).json({ error: error.message });
  }
};

const cancelTickets = async (req, res) => {
console.log("TicketId parameter:", req.params.ticketId);
  console.log("req.params:", req.params);

  if (!req.params.ticketId) {
    console.log("ticketId parameter is empty");
    return res.status(400).json({ error: "ticketId tidak valid" });
  }

  // Extract canceledBy from the request body
  const { canceledBy } = req.body;

  if (!canceledBy) {
    console.log("openedBy parameter is empty");
    return res.status(400).json({ error: "openedBy tidak valid" });
  }

  try {
    // Check if the ticket exists
    console.log("Searching for Ticket with ticketId:", req.params.ticketId);
    const ticket = await Ticket.findOne({ ticketId: req.params.ticketId });
    console.log(
      "Query:",
      Ticket.findOne({ ticketId: req.params.ticketId })._conditions
    );
    console.log("Ticket found:", ticket);

    if (!ticket) {
      console.log("Ticket not found");
      return res.status(404).json({ error: "Ticket tidak ditemukan" });
    }

    // Open Ticket
    console.log("Canceling Ticket");
    ticket.canceledBy = canceledBy; // Set closedBy to the namaUser value
    (ticket.status = "Batal"), await ticket.save();
    console.log("Ticket Canceled");
  } catch (error) {
    console.log("Error occurred:", error);
    // Handle error
    res.status(500).json({ error: error.message });
  }
};

const closeTickets = async (req, res) => {
console.log("TicketId parameter:", req.params.ticketId);
  console.log("req.params:", req.params);

  if (!req.params.ticketId) {
    console.log("ticketId parameter is empty");
    return res.status(400).json({ error: "ticketId tidak valid" });
  }

  // Extract canceledBy from the request body
  const { closedBy } = req.body;

  if (!closedBy) {
    console.log("openedBy parameter is empty");
    return res.status(400).json({ error: "openedBy tidak valid" });
  }

  try {
    // Check if the ticket exists
    console.log("Searching for Ticket with ticketId:", req.params.ticketId);
    const ticket = await Ticket.findOne({ ticketId: req.params.ticketId });
    console.log(
      "Query:",
      Ticket.findOne({ ticketId: req.params.ticketId })._conditions
    );
    console.log("Ticket found:", ticket);

    if (!ticket) {
      console.log("Ticket not found");
      return res.status(404).json({ error: "Ticket tidak ditemukan" });
    }

    // Open Ticket
    console.log("Closing Ticket");
    ticket.closedBy = closedBy; // Set openedBy to the namaUser value
    (ticket.status = "Tutup"), await ticket.save();
    console.log("Ticket Closed");
  } catch (error) {
    console.log("Error occurred:", error);
    // Handle error
    res.status(500).json({ error: error.message });
  }
};

const escalateTickets = async (req, res) => {
console.log("TicketId parameter:", req.params.ticketId);
  console.log("req.params:", req.params);

  if (!req.params.ticketId) {
    console.log("ticketId parameter is empty");
    return res.status(400).json({ error: "ticketId tidak valid" });
  }

  // Extract canceledBy from the request body
  const { escalatedBy } = req.body;

  if (!escalatedBy) {
    console.log("escalatedBy parameter is empty");
    return res.status(400).json({ error: "openedBy tidak valid" });
  }

  try {
    // Check if the ticket exists
    console.log("Searching for Ticket with ticketId:", req.params.ticketId);
    const ticket = await Ticket.findOne({ ticketId: req.params.ticketId });
    console.log(
      "Query:",
      Ticket.findOne({ ticketId: req.params.ticketId })._conditions
    );
    console.log("Ticket found:", ticket);

    if (!ticket) {
      console.log("Ticket not found");
      return res.status(404).json({ error: "Ticket tidak ditemukan" });
    }

    // Open Ticket
    console.log("Escalating Ticket");
    ticket.escalatedBy = escalatedBy; // Set openedBy to the namaUser value
    (ticket.status = "Escalated"), await ticket.save();
    console.log("Ticket Escalated");
  } catch (error) {
    console.log("Error occurred:", error);
    // Handle error
    res.status(500).json({ error: error.message });
  }
};

export const updateTicketStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    // 1. Ambil data user secara eksplisit (Sama seperti addTickets)
    const user = await User.findById(req.user._id);
    if (!user) {
      return res.status(404).json({ error: "User tidak ditemukan" });
    }

    // 2. Validasi status
    const validStatus = ["Baru", "Batal", "Escalated", "Buka", "Tutup"];
    if (!validStatus.includes(status)) {
      return res.status(400).json({ error: "Status tidak valid" });
    }

    // 3. Siapkan data update
    const updateData = {
      ticketStatus: status,
      updatedAt: new Date()
    };

    // 4. Isi field "By" menggunakan data dari objek 'user' yang baru ditarik
    const adminName = user.nama; // Ambil dari 'user.nama' sesuai dokumen MongoDB Anda
    
    if (status === "Buka") updateData.openedBy = adminName;
    if (status === "Tutup") updateData.closedBy = adminName;
    if (status === "Escalated") updateData.escalatedBy = adminName;
    if (status === "Batal") updateData.canceledBy = adminName;

    // 5. Eksekusi Update
    const updatedTicket = await Ticket.findByIdAndUpdate(
      id,
      { $set: updateData },
      { new: true }
    );

    if (!updatedTicket) {
      return res.status(404).json({ error: "Tiket tidak ditemukan" });
    }

    res.status(200).json({ success: true, data: updatedTicket });
  } catch (error) {
    // Error destructuring tidak akan terjadi lagi karena kita pakai pola findById
    res.status(500).json({ error: error.message });
  }
};

export {
  addTickets,
  getUserTickets,
  openTickets,
  cancelTickets,
  closeTickets,
  escalateTickets,
  testAddTickets
}

// Run the test units
testGenerateTicketId();
// testAddTickets(); // Uncomment to run addTickets test (requires mocking mongoose and user data)