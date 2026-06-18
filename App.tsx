import React, { useEffect, useState } from 'react';
import { MENU_DATA } from './data/menu';
import { Garland } from './components/Garland';
import { MenuSection } from './components/MenuSection';
import { Ornament } from './components/Ornament';

const App: React.FC = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="relative min-h-screen bg-royal-yellow overflow-x-hidden font-eczar selection:bg-royal-maroon selection:text-royal-yellow">
      
      {/* Static Noise Overlay for Grunge Effect */}
      <div className="fixed inset-0 pointer-events-none z-0 grunge-overlay opacity-20"></div>
      
      {/* Paper Texture Overlay */}
      <div className="fixed inset-0 pointer-events-none z-0 bg-paper-texture opacity-40 mix-blend-multiply"></div>

      {/* MANDALA WATERMARK BACKGROUND */}
      <div className="fixed inset-0 pointer-events-none z-0 flex items-center justify-center overflow-hidden">
        <div className="w-[150vw] h-[150vw] md:w-[80vw] md:h-[80vw] opacity-[0.08] text-royal-maroon animate-spin-slow mix-blend-multiply">
           <Ornament type="mandala" className="w-full h-full" />
        </div>
      </div>

      {/* Hanging Decorations (Toran) */}
      <Garland />

      {/* Main Container */}
      <div className="relative z-10 max-w-7xl mx-auto border-x-4 border-royal-maroon bg-royal-yellow/85 min-h-screen shadow-2xl backdrop-blur-[2px]">
        
        {/* Ornate Corner Borders for the whole page frame */}
        <div className="fixed top-0 left-0 z-50 pointer-events-none hidden lg:block">
           <Ornament type="corner-tl" className="w-32 h-32 text-royal-maroon m-4 animate-alive" />
        </div>
        <div className="fixed top-0 right-0 z-50 pointer-events-none hidden lg:block">
            <div className="transform scale-x-[-1]">
                <Ornament type="corner-tl" className="w-32 h-32 text-royal-maroon m-4 animate-alive" />
            </div>
        </div>
        <div className="fixed bottom-0 left-0 z-50 pointer-events-none hidden lg:block">
            <div className="transform scale-y-[-1]">
                <Ornament type="corner-tl" className="w-32 h-32 text-royal-maroon m-4 animate-alive" />
            </div>
        </div>
        <div className="fixed bottom-0 right-0 z-50 pointer-events-none hidden lg:block">
            <div className="transform scale-[-1]">
                <Ornament type="corner-tl" className="w-32 h-32 text-royal-maroon m-4 animate-alive" />
            </div>
        </div>

        {/* Hero Section */}
        <header className="relative py-32 px-4 text-center border-b-8 border-double border-royal-maroon bg-royal-paper shadow-lg">
          
          <div className="relative inline-block p-10 border-4 border-royal-maroon bg-royal-yellow/10">
            <div className="absolute top-0 left-0 w-6 h-6 border-t-4 border-l-4 border-royal-maroon -mt-2 -ml-2"></div>
            <div className="absolute top-0 right-0 w-6 h-6 border-t-4 border-r-4 border-royal-maroon -mt-2 -mr-2"></div>
            <div className="absolute bottom-0 left-0 w-6 h-6 border-b-4 border-l-4 border-royal-maroon -mb-2 -ml-2"></div>
            <div className="absolute bottom-0 right-0 w-6 h-6 border-b-4 border-r-4 border-royal-maroon -mb-2 -mr-2"></div>
            
            <p className="font-eczar font-bold text-royal-maroon tracking-[0.3em] text-sm md:text-base uppercase mb-4">
              Since 1985
            </p>
            <h1 className="font-rozha text-6xl md:text-9xl text-royal-ink mb-4 drop-shadow-md tracking-tighter">
              The Dhabha
            </h1>
            <div className="flex items-center justify-center gap-4 my-4">
                <span className="h-px w-12 bg-royal-maroon"></span>
                <Ornament type="mandala" className="w-6 h-6 text-royal-maroon" />
                <span className="h-px w-12 bg-royal-maroon"></span>
            </div>
            <h2 className="font-rozha text-3xl md:text-5xl text-royal-maroon mt-4">
              मज़ेदार भारतीय स्ट्रीट फ़ूड
            </h2>
            <p className="mt-4 font-eczar italic text-xl text-royal-ink/80">
              Delicious Indian Street Food
            </p>
          </div>
          
          {/* Scroll Down Indicator */}
          <div 
            className="absolute bottom-8 left-1/2 transform -translate-x-1/2 transition-opacity duration-300"
            style={{ opacity: scrollY > 100 ? 0 : 1 }}
          >
            <div className="animate-bounce text-royal-maroon">
              <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
            </div>
          </div>
        </header>

        {/* Menu Grid Content */}
        <main className="py-12 px-6 md:px-12">
          <div className="space-y-20">
            {MENU_DATA.map((category) => (
              <MenuSection key={category.id} category={category} />
            ))}
          </div>
        </main>

        {/* Footer */}
        <footer className="bg-royal-maroon text-royal-paper py-16 text-center border-t-8 border-royal-ink relative overflow-hidden">
          {/* Footer BG Mandala */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 text-white opacity-5 pointer-events-none">
             <Ornament type="mandala" className="w-full h-full animate-spin-slow" />
          </div>

          <div className="relative z-10">
            <div className="flex justify-center mb-8">
               <Ornament type="mandala" className="w-16 h-16 text-royal-yellow" />
            </div>
            <p className="font-rozha text-4xl mb-4">The Dhabha</p>
            <p className="font-eczar text-lg opacity-80 mb-8 max-w-md mx-auto">
              Authentic Taste of Punjab in every bite. Come for the food, stay for the nostalgia.
            </p>
            <div className="flex justify-center gap-6 font-eczar text-sm opacity-60 uppercase tracking-widest">
               <span>© {new Date().getFullYear()} Dhabha</span>
               <span>•</span>
               <span>Made with ❤️ & Spices</span>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default App;