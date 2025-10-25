import { Navigate } from "react-router-dom";

const Private = ({ children }) => {
  const token = localStorage.getItem("token");

  // 1️⃣ Si no hay token → redirige al login
  if (!token) return <Navigate to="/login" replace />;

  try {
    // 2️⃣ Decodificar token para leer expiración
    const payload = JSON.parse(atob(token.split(".")[1]));

    // 3️⃣ Revisar expiración real del token
    const now = Date.now() / 1000; // timestamp en segundos
    if (payload.exp < now) {
      localStorage.removeItem("token");
      localStorage.removeItem("usuario");
      return <Navigate to="/login" replace />;
    }

  } catch (err) {
    // 4️⃣ Si hay algún error al decodificar → redirige
    localStorage.removeItem("token");
    localStorage.removeItem("usuario");
    return <Navigate to="/login" replace />;
  }

  // 5️⃣ Todo bien → deja pasar
  return children;
};

export default Private;
