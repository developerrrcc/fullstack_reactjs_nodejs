import { Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Inicio from "./pages/Inicio";
import ListadoProductos from "./pages/ListadoProductos";
import AgregarProducto from "./pages/AgregarProducto";
import EditarProducto from "./pages/EditarProducto";
import Categorias from "./pages/Categorias";
import Footer from "./components/Footer";
import Clientes from "./pages/Clientes";
import AgregarCliente from "./pages/AgregarCliente";
import EditarCliente from "./pages/EditarCliente";
import Private from "./pages/Private";
import Login from "./pages/Login";
import PublicRoute from "./pages/PublicRoute ";

function App() {
  const location = useLocation(); // ruta actual
  const token = localStorage.getItem("token");

  // Mostrar Navbar y Footer solo si hay token
  const mostrarLayout = token && location.pathname !== "/login";

  return (
    <div 
      className="w3-main" 
      style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}
    >
      {mostrarLayout && <Navbar />}
      <div style={{ flex: 1, paddingBottom: mostrarLayout ? "60px" : 0 }}>
        <Routes>
          <Route path="/login" element={<PublicRoute><Login /></PublicRoute>} />
          <Route path="/" element={<Private><Inicio /></Private>} />
          <Route path="/lista-productos" element={<Private><ListadoProductos /></Private>} />
          <Route path="/agregar-producto" element={<Private><AgregarProducto /></Private>} />
          <Route path="/editar-producto/:id" element={<Private><EditarProducto /></Private>} />
          <Route path="/categorias" element={<Private><Categorias /></Private>} />
          <Route path="/clientes" element={<Private><Clientes /></Private>} />
          <Route path="/agregar-cliente" element={<Private><AgregarCliente /></Private>} />
          <Route path="/editar-cliente/:id" element={<Private><EditarCliente /></Private>} />
        </Routes>
      </div>
      {mostrarLayout && <Footer />}
    </div>
  );
}

export default App;
