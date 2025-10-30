import React, { useRef } from 'react';
import Navbar from './components/Navbar';
import Hero from './Home/Hero';
import Products from './Home/Products';
import Philosophy from './Home/Philosophy';
import Newsletter from './Home/Newsletter';
import Shop from './pages/Shop';
import Footer from './components/Footer';

function App() {
  // 🔗 Create refs for scroll targets
  const homeRef = useRef(null);
  const shopRef = useRef(null);
  const philosophyRef = useRef(null);
  const contactRef = useRef(null);

  // 🔥 Smooth scroll handler
  const scrollToSection = (ref) => {
    ref.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <Navbar
        onHomeClick={() => scrollToSection(homeRef)}
        onShopClick={() => scrollToSection(shopRef)}
        onPhilosophyClick={() => scrollToSection(philosophyRef)}
        onContactClick={() => scrollToSection(contactRef)}
      />

      {/* Home Section */}
      <div ref={homeRef}>
        <Hero onShopClick={() => scrollToSection(shopRef)} />
        <Products />
      </div>

      {/* Philosophy Section */}
      <div ref={philosophyRef}>
        <Philosophy />
      </div>

      {/* Shop Section */}
      <div ref={shopRef}>
        <Shop />
      </div>

      {/* Contact Section */}
      <div ref={contactRef}>
        <Newsletter />
        <Footer />
      </div>
    </>
  );
}

export default App;
