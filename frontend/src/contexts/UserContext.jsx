/* eslint-disable react/prop-types */
import { createContext, useState, useEffect } from "react";

// User context to be used in useContext hook
export const UserContext = createContext();

const UserProvider = ({ children }) => {
  // User global state
  const [user, setUser] = useState({
    username: sessionStorage.getItem("username"),
    dept: sessionStorage.getItem("dept"),
    phone: sessionStorage.getItem("phone"),
    location: sessionStorage.getItem("location"),
    nama: sessionStorage.getItem("nama"),
    role: sessionStorage.getItem("role"),
    tickets: [],
  });
useEffect(() => {
  const username = sessionStorage.getItem("username");
  const nama = sessionStorage.getItem("nama");
  const location = sessionStorage.getItem("location");
  const role = sessionStorage.getItem("role");
  const dept = sessionStorage.getItem("dept");   // TAMBAHKAN INI
  const phone = sessionStorage.getItem("phone"); // TAMBAHKAN INI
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
