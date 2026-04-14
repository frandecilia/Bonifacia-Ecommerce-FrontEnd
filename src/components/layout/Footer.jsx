const Footer = () => {
  return (
    <footer className="footer-section py-5 mt-auto">
      <div className="container-fluid px-md-5">
        <div className="row gy-5">
          <div className="col-12 col-md-4 text-center text-md-start">
            <h3 className="brand-title text-white mb-2">Bonifacia</h3>
            <p className="text-secondary mt-3 mb-0" style={{ maxWidth: '300px', margin: '0 auto' }}>Elevando cada espacio a través de aromas únicos y diseños memorables.</p>
          </div>
          <div className="col-6 col-md-4 text-center">
            <h5>Navegación</h5>
            <ul className="list-unstyled">
              <li>Colección de Velas</li>
              <li>Home Sprays</li>
              <li>Packs de Regalo</li>
              <li>Nuestra Historia</li>
            </ul>
          </div>
          <div className="col-6 col-md-4 text-center text-md-end">
            <h5>Conectemos</h5>
            <div className="footer-social mt-3 justify-content-center justify-content-md-end d-flex">
              <a href="#!" aria-label="Facebook">f</a>
              <a href="#!" aria-label="Instagram">ig</a>
              <a href="#!" aria-label="TikTok">t</a>
            </div>
          </div>
        </div>
        <div className="row mt-5">
          <div className="col-12 text-center copyright-text border-top pt-4">
            © {new Date().getFullYear()} Bonifacia Aromas y Fragancias. Todos los derechos reservados.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
