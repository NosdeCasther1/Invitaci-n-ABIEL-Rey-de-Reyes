import React from 'react';
import { Calendar, ChevronRight, CheckCircle2 } from 'lucide-react';

export default function ActionButton() {
  const handleAddToCalendar = () => {
    const googleCalendarUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=Aniversario+Embajadores+de+Cristo&dates=20260426T010000Z/20260426T040000Z&details=Te+invitamos+al+aniversario+de+Embajadores+de+Cristo.+¡No+faltes!&location=Zaculeu+Central+Zona+9`;
    window.open(googleCalendarUrl, '_blank');
  };

  const handleConfirmAssistance = () => {
    // Número actualizado: 5044 6758 (Guatemala +502)
    const whatsappUrl = `https://wa.me/50250446758?text=Hola!+Quiero+confirmar+mi+asistencia+al+aniversario+de+Embajadores+de+Cristo.`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full max-w-xl">
      
      {/* Botón Principal: Confirmar Asistencia */}
      <button 
        onClick={handleConfirmAssistance}
        className="group w-full sm:w-auto relative inline-flex items-center justify-center gap-3 px-8 py-4 md:px-10 font-black text-blue-950 text-base md:text-lg bg-gradient-to-r from-yellow-400 via-yellow-300 to-yellow-500 rounded-full overflow-hidden transition-all duration-300 hover:scale-105 shadow-[0_0_30px_rgba(250,204,21,0.3)] hover:shadow-[0_0_50px_rgba(250,204,21,0.5)] focus:outline-none font-montserrat"
      >
        <div className="absolute inset-0 w-full h-full -ml-10 bg-white/30 transform -skew-x-12 -translate-x-full group-hover:animate-shimmer"></div>
        <CheckCircle2 className="w-6 h-6 relative z-10" />
        <span className="relative z-10 uppercase tracking-wide">Confirmar</span>
        <ChevronRight className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform" />
      </button>

      {/* Botón Secundario: Agendar en Calendario */}
      <button 
        onClick={handleAddToCalendar}
        className="group w-full sm:w-auto relative inline-flex items-center justify-center gap-3 px-8 py-4 md:px-8 font-bold text-white text-sm md:text-base bg-white/5 backdrop-blur-md border border-white/20 rounded-full transition-all duration-300 hover:bg-white/10 hover:border-white/40 focus:outline-none font-inter"
      >
        <Calendar className="w-5 h-5 relative z-10 text-blue-300 group-hover:text-yellow-400 transition-colors" />
        <span className="relative z-10 tracking-wide">Agendar Evento</span>
      </button>

    </div>
  );
}
