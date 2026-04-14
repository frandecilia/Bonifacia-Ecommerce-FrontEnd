const BannerAds = () => {
  return (
    <section className="py-5" style={{ backgroundColor: 'var(--primary-color)' }}>
      <div className="container-fluid px-md-5">
        <div className="row align-items-center text-center text-md-start">
          <div className="col-12 col-md-8 mb-4 mb-md-0">
            <h3 className="text-white brand-title" style={{ fontSize: '2.5rem' }}>Nuevo Lanzamiento: Colección Noche Polar</h3>
            <p className="text-white mt-3 mb-0" style={{ opacity: 0.8, fontSize: '1.1rem' }}>
              Descubre aromas intensos diseñados específicamente para las tardes de invierno.
            </p>
          </div>
          <div className="col-12 col-md-4 text-md-end">
            <a href="#!" className="btn btn-outline-light px-4 py-2 text-uppercase" style={{ letterSpacing: '2px', borderRadius: '0' }}>Explorar</a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BannerAds;
