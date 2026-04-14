const CategoryBlock = () => {
  return (
    <section className="category-section">
      <div className="container-fluid px-md-5">
        <div className="row text-center gy-4 justify-content-center">
          <div className="col-10 col-sm-6 col-md-3">
            <div className="category-card">
              <div className="icon-wrapper">🕯️</div>
              <p className="icon-label">Velas</p>
            </div>
          </div>
          <div className="col-10 col-sm-6 col-md-3">
            <div className="category-card">
              <div className="icon-wrapper">🌾</div>
              <p className="icon-label">Difusores</p>
            </div>
          </div>
          <div className="col-10 col-sm-6 col-md-3">
            <div className="category-card">
              <div className="icon-wrapper">🧴</div>
              <p className="icon-label">Home Sprays</p>
            </div>
          </div>
          <div className="col-10 col-sm-6 col-md-3">
            <div className="category-card">
              <div className="icon-wrapper">🎁</div>
              <p className="icon-label">Regalos</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CategoryBlock;
