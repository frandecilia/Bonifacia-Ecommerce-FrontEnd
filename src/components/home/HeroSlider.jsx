import heroImage from '../../assets/hero.png';

const HeroSlider = () => {
  return (
    <section className="hero-wrapper">
      <img src={heroImage} className="hero-img" alt="Velas encendidas Bonifacia" />
      <div className="hero-overlay">
        <div className="hero-content">
          <h2>Crea tu ambiente ideal con nuestras fragancias de temporada</h2>
          <a href="#!" className="btn btn-premium mt-3">DESCUBRIR COLECCIÓN</a>
        </div>
      </div>
    </section>
  );
};

export default HeroSlider;
