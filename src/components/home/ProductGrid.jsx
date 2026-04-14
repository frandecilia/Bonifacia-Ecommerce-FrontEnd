import { Link } from 'react-router-dom';
import { products } from '../../data/products';

const ProductGrid = () => {
  return (
    <section className="py-5" style={{ backgroundColor: 'var(--bg-cream)' }}>
      <div className="container-fluid px-md-5">
        <h3 className="text-center brand-title mb-5">Destacados de la Temporada</h3>
        
        {/* CSS Grid / Bootstrap Grid */}
        <div className="row gy-5">
          {products.map(product => (
            <div className="col-12 col-sm-6 col-lg-3" key={product.id}>
              <div className="product-card text-center position-relative h-100 d-flex flex-column">
                {product.tag && <span className="product-badge">{product.tag}</span>}
                <div className="product-img-wrapper overflow-hidden mb-3">
                  <img src={product.img} alt={product.name} className="img-fluid w-100 obj-fit-cover" style={{ height: '350px' }} />
                  <div className="product-action-overlay">
                    <Link to={`/producto`} className="btn btn-premium w-100">Ver Detalles</Link>
                  </div>
                </div>
                <h5 className="product-title mt-2">{product.name}</h5>
                <p className="product-price text-muted">${product.price.toLocaleString()}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductGrid;
