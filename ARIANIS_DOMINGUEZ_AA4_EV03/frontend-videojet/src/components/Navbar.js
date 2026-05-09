import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <h2>Videojet Machinery</h2>

      <div>
        <Link to="/">Inicio</Link>
        <Link to="/catalogo">Catálogo</Link>
        <Link to="/registro">Registro</Link>
        <Link to="/detalle">Detalle</Link>
      </div>
    </nav>
  );
}

export default Navbar;