import CustomCursor from './components/CustomCursor';
import StarfieldBackground from './components/StarfieldBackground';
import Hero from './components/Hero';
import About from './components/About';
import ResourceHub from './components/ResourceHub';
import Footer from './components/Footer';

export default function Page() {
  return (
    <main className="relative w-full min-h-screen selection:bg-blue-500/30">
      <CustomCursor />
      <StarfieldBackground />
      
      {/* Spacer to push content down for parallax effect, but the components hold their own height */}
      <div className="w-full max-w-[1024px] mx-auto px-4 sm:px-6">
        <Hero />
      </div>
      
      <div className="relative z-10 w-full max-w-[1024px] mx-auto bg-gradient-to-b from-transparent via-[#020617]/80 to-transparent pb-32 px-4 sm:px-6">
        <About />
        <ResourceHub />
      </div>

      <div className="w-full max-w-[1024px] mx-auto hidden md:block">
        <Footer />
      </div>
      <div className="w-full block md:hidden">
         <Footer />
       </div>
    </main>
  );
}
