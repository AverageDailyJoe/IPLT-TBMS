/* eslint-disable react/prop-types */
import { createContext, useState, useEffect } from "react";

// User context to be used in useContext hook
export const UserContext = createContext();

const UserProvider = ({ children }) => {
  // User global state
  const [user, setUser] = useState({
    username: localStorage.getItem("username"),
    dept: localStorage.getItem("dept"),
    phone: localStorage.getItem("phone"),
    location: localStorage.getItem("location"),
    nama: localStorage.getItem("nama"),
    role: localStorage.getItem("role"),
    tickets: [],
  });
useEffect(() => {
  const username = localStorage.getItem("username");
  const nama = localStorage.getItem("nama");
  const location = localStorage.getItem("location");
  const role = localStorage.getItem("role");
  const dept = localStorage.getItem("dept");   // TAMBAHKAN INI
  const phone = localStorage.getItem("phone"); // TAMBAHKAN INI

  // Pastikan semua data masuk ke state
  if (username && nama) {
    setUser({ username, nama, location, role, dept, phone });
  }
}, []);

  // Return a custom component to expose User state to the children components
  return (
    <UserContext.Provider value={{ user, setUser }}>
      {children}
    </UserContext.Provider>
  );
};

export default UserProvider;
