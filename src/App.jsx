import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HeaderTop from './components/layout/HeaderTop';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Home from './pages/Home';
import PDP from './pages/PDP';
import './styles.css';

function App() {
  return (
    <Router>
      <div className="d-flex flex-column min-vh-100">
        <HeaderTop />
        <Navbar />
        
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/producto" element={<PDP />} />
        </Routes>

        <Footer />
      </div>
    </Router>
  );
}

export default App;