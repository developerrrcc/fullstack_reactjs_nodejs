import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    // Borrar token y usuario
    localStorage.removeItem("token");
    localStorage.removeItem("usuario");

    // Redirigir a login
    navigate("/login", { replace: true });

  };

  return (
    <nav className="w3-bar w3-padding-32 w3-blue">
      <Link 
        to="/" 
        className="w3-bar-item w3-button w3-hover-none w3-border-white w3-hover-border-blue w3-hover-text-black"
      >
        Inicio
      </Link>

      <Link 
        to="/lista-productos" 
        className="w3-bar-item w3-button w3-hover-none w3-border-white w3-hover-border-blue w3-hover-text-black">
        Productos
      </Link>

      <Link
        to="/categorias"
        className="w3-bar-item w3-button w3-hover-none w3-border-white w3-hover-border-blue w3-hover-text-black"
      >
        Categorias
      </Link>

      <Link
        to="/clientes"
        className="w3-bar-item w3-button w3-hover-none w3-border-white w3-hover-blue w3-hover-text-black"    
      >
        Clientes
      </Link>

      {/* Botón de logout */}
      <button 
        onClick={handleLogout} 
        className="w3-bar-item w3-button w3-hover-none w3-border-white w3-hover-blue w3-hover-text-black w3-right"
      >
        Cerrar sesión
      </button>
    </nav>
  );
}

export default Navbar;
