import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="navbar navbar-expand-lg sticky-top">
      <div className="container-fluid px-md-5">
        <div className="d-flex flex-column">
          <Link className="navbar-brand brand-title mb-0" to="/">Bonifacia</Link>
          <p className="brand-subtitle d-none d-lg-block">Aromas y fragancias</p>
        </div>

        <button className="navbar-toggler border-0" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse justify-content-center" id="navbarNav">
          <ul className="navbar-nav gap-2 gap-lg-4 mt-3 mt-lg-0">
            <li className="nav-item"><Link className="nav-link" to="/">INICIO</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/producto">VELAS</Link></li>
            <li className="nav-item"><a className="nav-link" href="#!">DIFUSORES</a></li>
            <li className="nav-item"><a className="nav-link" href="#!">HOME SPRAYS</a></li>
            <li className="nav-item"><a className="nav-link" href="#!">REGALOS</a></li>
            <li className="nav-item"><a className="nav-link" href="#!">NOSOTROS</a></li>
          </ul>
        </div>

        <div className="d-flex gap-4 align-items-center header-icons mt-3 mt-lg-0">
          <a href="#!" aria-label="Buscar"><span role="img" aria-label="search">🔍</span></a>
          <a href="#!" aria-label="Cuenta"><span role="img" aria-label="user">👤</span></a>
          <a href="#!" aria-label="Carrito" className="position-relative">
            <span role="img" aria-label="cart">🛍️</span>
            <span className="cart-badge">0</span>
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
