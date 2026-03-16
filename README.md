# 🎫 TBMS IPLT — Ticket & Bug Management System

> A full-stack helpdesk ticket management system built for internal IT support operations at IPLT. Designed to streamline issue reporting, tracking, and resolution across departments and locations.

---

## 🚀 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React.js, React Router, Tailwind CSS, Chart.js |
| Backend | Node.js, Express.js |
| Database | MongoDB (Mongoose ORM) |
| Auth | Session-based with role management |

---

## ✨ Features

- 📊 **Real-time Dashboard** — stat cards + charts for ticket overview (30-day window)
- 🎫 **Ticket Management** — create, update, and track tickets with status flow: `Baru → Buka → Tutup / Escalated / Batal`
- 👥 **User Management** — register and manage users with role-based access
- 📈 **Analytics Charts**
  - Ticket distribution by status (Doughnut)
  - Weekly comparison: created vs resolved vs escalated (Grouped Bar)
  - Average ticket resolution time in hours (Line)
- 🔐 **Role-based Access** — Super Admin, Admin, and User roles
- 🏢 **Multi-location & Multi-department** support

---

## 📁 Project Structure

```
├── client/                  # React frontend
│   ├── src/
│   │   ├── components/      # Reusable UI components
│   │   ├── contexts/        # UserContext (auth state)
│   │   ├── controllers/     # API call functions
│   │   └── pages/           # Route-level pages
│
├── server/                  # Express backend
│   ├── controllers/         # Business logic
│   ├── models/              # Mongoose schemas
│   │   ├── UserModel.js
│   │   └── ticketModel.js
│   ├── routes/              # Express routers
│   └── server.js            # Entry point
```

---

## ⚙️ Getting Started

### Prerequisites
- Node.js v18+
- MongoDB (local or Atlas)

### Installation

```bash
# Clone the repo
git clone https://github.com/your-username/tbms-iplt.git
cd tbms-iplt

# Install server dependencies
cd server
npm install

# Install client dependencies
cd ../client
npm install
```

### Environment Variables

Create a `.env` file in `/server`:

```env
PORT={YOUR_PORT}
MONGO_URI=mongodb://localhost:27017/
```

### Run

```bash
# Start backend
cd server
npm start

# Start frontend (separate terminal)
cd client
npm run dev
```

---

## 📊 Dashboard Preview

The main dashboard provides a real-time overview including:
- Total active, resolved, escalated, and cancelled tickets
- Weekly ticket trend comparison
- Average resolution time per week
- Status distribution across all tickets

---

## 🗂️ Ticket Status Flow

```
Baru (New)
  ├── Buka (Open / In Progress)
  │     ├── Tutup (Closed ✅)
  │     └── Escalated (Escalated ⚠️)
  └── Batal (Cancelled ❌)
```

---

## 📄 License

This project is for internal use at © IPLT 2025. All rights reserved.