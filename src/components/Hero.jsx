import React from 'react';
import { Sparkles } from 'lucide-react';

export default function Hero() {
  return (
    <div className="text-center mb-10 w-full flex flex-col items-center">
      {/* Logos y Badge */}
      <div className="flex flex-row items-center justify-center gap-8 md:gap-16 mb-10 glass-pill px-8 py-6 md:px-12 md:py-8 rounded-full transition-all group hover:bg-white/10 border border-white/5 shadow-[0_0_30px_rgba(0,0,0,0.5)]">
        <img 
          src="/Logo AD Rey de Reyes Llama_ Fondo Transparente.webp" 
          alt="Logo AD Rey de Reyes" 
          className="w-24 h-24 md:w-32 md:h-32 object-contain drop-shadow-[0_0_15px_rgba(250,204,21,0.3)] hover:scale-105 transition-transform duration-300 cursor-pointer"
          onError={(e) => { e.target.style.display = 'none' }}
        />
        <div className="h-16 md:h-24 w-px bg-white/20"></div>
        <img 
          src="/Logo ABIEL.png" 
          alt="Logo Embajadores de Cristo" 
          className="w-24 h-24 md:w-32 md:h-32 object-contain drop-shadow-[0_0_15px_rgba(59,130,246,0.3)] hover:scale-105 transition-transform duration-300 cursor-pointer"
          onError={(e) => { e.target.style.display = 'none' }}
        />
      </div>

      <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-yellow-500/10 border border-yellow-500/30 text-yellow-400 text-xs font-bold tracking-[0.25em] uppercase mb-6 shadow-[0_0_20px_rgba(250,204,21,0.2)] animate-pulse">
        <Sparkles className="w-4 h-4" />
        <span>Invitación Especial</span>
        <Sparkles className="w-4 h-4" />
      </div>
      
      <h2 className="text-sm md:text-xl font-bold text-blue-300 tracking-[0.3em] uppercase drop-shadow-md mb-2 font-montserrat">
        Gran Aniversario
      </h2>
      
      <h1 className="text-7xl md:text-9xl font-black text-transparent bg-clip-text bg-gradient-to-br from-white via-slate-100 to-yellow-200 uppercase tracking-tighter drop-shadow-[0_0_30px_rgba(255,255,255,0.3)] leading-none py-4 font-montserrat italic hover:drop-shadow-[0_0_50px_rgba(250,204,21,0.5)] transition-all duration-700">
        ABIEL
      </h1>
      
      <p className="max-w-md mx-auto mt-6 text-slate-300 text-base md:text-lg leading-relaxed font-light backdrop-blur-sm bg-slate-900/40 p-5 rounded-3xl border border-white/10 shadow-lg">
        Únete a nosotros para celebrar las maravillas que Dios ha hecho. Una noche explosiva de adoración, palabra y fraternidad.
      </p>
    </div>
  );
}
