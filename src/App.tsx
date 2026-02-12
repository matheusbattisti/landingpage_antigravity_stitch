import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Problem from './components/Problem';
import Stack from './components/Stack';
import Curriculum from './components/Curriculum';
import Instructor from './components/Instructor';
import Testimonials from './components/Testimonials';
import Bonus from './components/Bonus';
import Pricing from './components/Pricing';
import Guarantee from './components/Guarantee';
import FAQ from './components/FAQ';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-[#0B0C15] text-white font-sans">
      <Navbar />
      <main>
        <Hero />
        <Problem />
        <Stack />
        <Curriculum />
        <Instructor />
        <Testimonials />
        <Bonus />
        <Pricing />
        <Guarantee />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}

export default App;
