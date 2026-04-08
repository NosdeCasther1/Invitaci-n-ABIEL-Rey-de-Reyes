import React, { useState, useEffect } from 'react';
import { Calendar, MapPin } from 'lucide-react';
import SEO from './components/SEO';
import Background from './components/Background';
import Hero from './components/Hero';
import Countdown from './components/Countdown';
import InfoCard from './components/InfoCard';
import ActionButton from './components/ActionButton';

export default function App() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Pequeño delay para asegurar que las fuentes y assets estén listos para la animación
    const timer = setTimeout(() => setIsLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen relative overflow-x-hidden selection:bg-yellow-500 selection:text-slate-900 bg-slate-950 font-inter">
      {/* SEO Management */}
      <SEO />

      {/* Immersive Background Layers */}
      <Background />

      {/* Main Content Container */}
      <main className={`relative z-10 w-full max-w-4xl mx-auto px-6 py-12 md:py-20 flex flex-col items-center justify-center min-h-screen transition-all duration-1000 transform ${isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'}`}>
        
        {/* Hero Section: Logos, Title, Description */}
        <Hero />

        {/* Info Cards: Date & Location */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-3xl mb-16">
          <InfoCard 
            icon={Calendar} 
            title="25 de Abril" 
            badge="7:00 PM" 
            colorClass="from-blue-500 to-blue-600"
          />
          <InfoCard 
            icon={MapPin} 
            title="Rey de Reyes" 
            description='4c. y 7a. Av. "A", 4-33, Zaculeu Central Zona 9, Huehuetenango' 
            colorClass="from-yellow-500 to-orange-500"
            href="https://www.google.com/maps/search/?api=1&query=15.321853946117514,-91.50791284327707"
            cta="Ver en Mapa"
          />
        </div>

        {/* Countdown Timer */}
        <Countdown />

        {/* Call to Action: Add to Calendar */}
        <div className="flex flex-col items-center gap-4">
          <ActionButton />
          <p className="text-slate-400 text-xs md:text-sm font-medium tracking-widest uppercase opacity-60">
            HAZ CLIC PARA CONFIRMAR Y AGENDAR
          </p>
        </div>

      </main>

      {/* Footer / Copyright subtle */}
      <footer className="relative z-10 py-10 text-center">
        <p className="text-slate-500 text-[10px] uppercase tracking-[0.4em]">
          &copy; 2026 Embajadores de Cristo - AD Rey de Reyes
        </p>
      </footer>
    </div>
  );
}
