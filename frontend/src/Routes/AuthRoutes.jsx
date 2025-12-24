import { useContext } from "react";
import { Navigate, Outlet } from "react-router-dom";

import { UserContext } from "../contexts/UserContext";

const AuthRoutes = () => {
  const { user } = useContext(UserContext);
  // Check if User username exists then show the proper routes otherwise redirect to Login page
  return user.username ? <Outlet /> : <Navigate to="/" />;
};

export default AuthRoutes;
