import axios from "axios";
import { toast } from "react-hot-toast";

const api = axios.create({
  baseURL: "http://localhost:4000/api",
});

// Interceptor untuk handle error response
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      const message = error.response.data.error;
      
      // Panggil langsung, tidak perlu modal custom!
      toast.error(message, { id: 'auth-error' }); 

      sessionStorage.clear();
      // Beri jeda 2 detik agar user sempat baca toast
      setTimeout(() => {
        window.location.href = "/login";
      }, 2000);
    }
    return Promise.reject(error);
  }
);

export default api;
