# Web Based Ticket Management System

# Overview
This project is a web-based ticket management system designed to streamline the process of tracking and managing support
tickets. It provides an intuitive interface for users to create, view, update, and close tickets, as well as for administrators to manage user roles and permissions.

# Features
- User authentication and authorization
- Ticket creation, viewing, updating, and closing
- Role-based access control (Admin, Support Agent, User)
- Search and filter tickets by status, date, and assignee
- Attachment support for tickets

# Technologies Used
- Frontend: HTML, CSS, JavaScript, React, Vite, Tailwind CSS, React Router, Lucide Icons, React Hook Form, React Query, React Toastify, Axios
- Backend: Node.js, Express.js, MongoDB, Mongoose
- Authentication: JWT (JSON Web Tokens), bcrypt

# Installation
## Prerequisites
- Node.js and npm installed
- MongoDB database (local or cloud-based)

## Steps

1. Clone the repository:
   ```bash
   git clone
   
2. Install dependencies:
   ```bash
   npm install

3. Set up environment variables:
    Create a `.env` file in the root directory and add the following:
    ```
    PORT=5000
    MONGODB_URI=your_mongodb_connection_string
    JWT_SECRET=your_jwt_secret
    ```
4. Run the server:
    ```bash
    npm run start

5. Start the frontend:
    ```bash
    npm run dev

# Usage
- Access the application at `http://localhost:YOUR_PORT_NUMBER` in your web browser.
- Register a new account or log in with existing credentials.
- Create, view, update, and manage tickets through the user interface.

