// api.js
const API_BASE_URL = import.meta.env.VITE_API_URL || 
  (import.meta.env.DEV 
    ? "http://localhost:5000"   // dev mode → server.dev.js
    : "");                      // production → relative URL (otomatis ikut host)

export default API_BASE_URL;