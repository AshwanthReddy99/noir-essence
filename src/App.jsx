
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import SmoothScroll from "./components/SmoothScroll";
import FragranceStory from "./components/FragranceStory";
import FragranceSelector from "./components/FragranceSelector";
import CartDrawer from "./components/CartDrawer";
import CinematicParticles from "./components/CinematicParticles";
import Footer from "./components/Footer";
import Collection from "./pages/Collection";
import { CartProvider } from "./context/CartContext";

function App() {
  return (
    <CartProvider>
      <SmoothScroll />
      <CinematicParticles />
      <Navbar />

      <main>
        <Hero />
        <FragranceStory />
        <FragranceSelector />
        <Collection />
      </main>

      <Footer />
      <CartDrawer />
    </CartProvider>
  );
}

export default App;
