import axios from "axios";
import moment from "moment";

export const createTicket = async (formData, attachment, token) => {
  // 1. Validasi awal di sisi client (Fail Fast)
  if (
    !formData.reportType ||
    !formData.ticketTitle ||
    !formData.ticketDescription
  ) {
    throw new Error("Mohon lengkapi semua bidang yang wajib diisi.");
  }

  const dataToSend = new FormData();

  // 2. Masukkan data teks ke FormData
  Object.keys(formData).forEach((key) => {
    dataToSend.append(key, formData[key]);
  });

  // 3. Masukkan file jika ada
  if (attachment) {
    dataToSend.append("attachment", attachment);
  }

  try {
    const res = await fetch("/api/tickets/addTicket", {
      method: "POST",
      headers: {
        // Jangan set Content-Type: multipart/form-data secara manual!
        // Biarkan browser yang menentukannya agar boundary-nya benar.
        Authorization: `Bearer ${token}`,
      },
      body: dataToSend,
    });

    const data = await res.json();

    if (!res.ok) {
      throw new Error(data.error || "Gagal membuat tiket di server.");
    }

    return data;
  } catch (error) {
    console.error("API Error:", error.message);
    throw error;
  }
};

const getAuthHeaders = () => ({
  Authorization: `Bearer ${sessionStorage.getItem("token")}`,
});

// 1. Fungsi untuk SA (Admin) - Dengan dukungan filter nantinya
export const getAllTickets = async (filters = {}) => {
  try {
    const response = await axios.get("/api/tickets/All-Tickets", {
      params: filters, // Memudahkan filtering (misal: ?status=Baru)
      headers: getAuthHeaders(),
    });
    return response.data; // Mengembalikan { tickets: [...] }
  } catch (error) {
    throw error.response?.data?.error || "Gagal mengambil semua tiket";
  }
};

// 2. Fungsi untuk User Biasa
export const getUserTickets = async () => {
  try {
    const response = await axios.get("/api/tickets/User-Tickets", {
      headers: getAuthHeaders(),
    });
    return response.data; // Mengembalikan { tickets: [...], namaUser: "..." }
  } catch (error) {
    throw error.response?.data?.error || "Gagal mengambil tiket Anda";
  }
};

// 3. Fungsi Update Status Tiket
export const updateTicketStatus = async (id, newStatus) => {
  const token = sessionStorage.getItem("token");
  try {
    const response = await axios.patch(
      `/api/tickets/${id}/status`,
      { status: newStatus }, // Kirim status baru dalam body
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    return response.data;
  } catch (error) {
    console.error("API Error:", error.response?.data || error.message);
    throw error.response?.data?.error || "Gagal memperbarui status tiket";
  }
};
