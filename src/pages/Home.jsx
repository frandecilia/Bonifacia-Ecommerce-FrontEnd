import HeroSlider from '../components/home/HeroSlider';
import CategoryBlock from '../components/home/CategoryBlock';
import ProductGrid from '../components/home/ProductGrid';
import BannerAds from '../components/home/BannerAds';

const Home = () => {
  return (
    <main>
      <HeroSlider />
      <CategoryBlock />
      <BannerAds />
      <ProductGrid />
    </main>
  );
};

export default Home;
