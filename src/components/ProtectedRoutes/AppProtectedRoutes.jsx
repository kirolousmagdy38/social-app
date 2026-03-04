import { useContext } from "react";
import { Navigate } from "react-router-dom";
import { authContext } from "../../Contexts/AuthContext";

export default function AppProtectedRoutes({ children }) {
  const { userToken } = useContext(authContext);

  if (!userToken) {
    return <Navigate to="/login" replace />;
  }

  return children;
}