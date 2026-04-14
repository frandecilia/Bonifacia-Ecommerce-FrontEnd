import React from 'react';

const PDP = () => {
  return (
    <div className="pdp-container">
      {/* Absolute background image for Glassmorphism effect context */}
      <div className="pdp-bg-blur" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1603006905393-272cb250bfdd?auto=format&fit=crop&q=80&w=1200)' }}></div>
      
      <div className="container-fluid px-md-5 py-5 position-relative z-1">
        <div className="row pdp-asymmetric-row">
          
          {/* Asymmetric left column - Big Image */}
          <div className="col-12 col-lg-7 mb-4 mb-lg-0">
            <div className="pdp-image-showcase h-100">
              <img 
                src="https://images.unsplash.com/photo-1603006905393-272cb250bfdd?auto=format&fit=crop&q=80&w=800" 
                alt="Vela de Lavanda" 
                className="img-fluid w-100 obj-fit-cover rounded"
                style={{ minHeight: '600px' }}
              />
            </div>
          </div>
          
          {/* Asymmetric right column - Details with Glassmorphism */}
          <div className="col-12 col-lg-4 offset-lg-1 pdp-details-col">
            <div className="glass-card p-4 p-md-5 h-100 d-flex flex-column justify-content-center">
              <span className="text-uppercase tracking-wider text-muted small mb-2">Colección Velas</span>
              <h1 className="brand-title mb-3">Vela de Lavanda Francesa</h1>
              <p className="price-tag fs-3 mb-4 text-dark">$12,500</p>
              
              <p className="description text-muted mb-4">
                Elaborada con cera de soja 100% natural, nuestra vela de Lavanda ofrece una quemada limpia y uniforme. Su esencia profunda induce la calma, ideal para espacios de relajación y descanso.
              </p>
              
              <div className="d-flex align-items-center mb-4">
                <label className="me-3 fw-bold">Cantidad:</label>
                <input type="number" className="form-control w-25 bg-transparent border-dark" defaultValue="1" min="1" />
              </div>
              
              <button className="btn btn-premium w-100 py-3 mb-3">AÑADIR AL CARRITO</button>
              <button className="btn btn-outline-dark btn-glass w-100 py-3">COMPRAR AHORA</button>

              <hr className="my-4" />
              
              <div className="product-meta mt-2">
                <p className="small mb-1"><strong>Fragancia:</strong> Notas florales, madera suave</p>
                <p className="small mb-1"><strong>Duración:</strong> 40 horas aprox.</p>
                <p className="small mb-0"><strong>Envase:</strong> Vidrio reutilizable perlado</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default PDP;
