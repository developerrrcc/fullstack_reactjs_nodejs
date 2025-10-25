import { Navigate } from "react-router-dom";

const PublicRoute = ({ children }) => {
  const token = localStorage.getItem("token");

  // Si ya hay token, redirige a inicio
  if (token) {
    return <Navigate to="/" replace />;
  }

  // Si no hay token, deja ver el login
  return children;
};

export default PublicRoute;
