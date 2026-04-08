import React from 'react';

export default function InfoCard({ icon: Icon, title, description, badge, colorClass = "from-blue-500 to-blue-600", href, cta }) {
  const CardContent = (
    <div className={`group bg-white/5 backdrop-blur-lg border border-white/10 p-6 md:p-8 rounded-[40px] flex flex-col items-center justify-center text-center shadow-2xl hover:bg-white/10 hover:border-yellow-400/30 transition-all duration-500 transform hover:-translate-y-2 relative overflow-hidden h-full ${href ? 'cursor-pointer' : ''}`}>
      <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${colorClass} opacity-10 blur-3xl rounded-full -mr-10 -mt-10 group-hover:opacity-20 transition-opacity`}></div>
      
      <div className={`bg-gradient-to-br ${colorClass} p-4 rounded-3xl mb-5 text-white shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-all duration-300`}>
        <Icon className="w-8 h-8" />
      </div>
      
      <p className="text-3xl font-black text-white mb-1 uppercase tracking-tight font-montserrat">
        {title}
      </p>
      
      {badge && (
        <div className="flex items-center gap-2 text-yellow-400 font-bold mt-2 bg-yellow-400/10 px-5 py-2 rounded-full text-sm border border-yellow-400/20">
          {badge}
        </div>
      )}
      
      {description && (
        <p className="text-slate-300 text-sm md:text-base leading-snug mt-3 font-light">
          {description}
        </p>
      )}

      {cta && (
        <div className="mt-6 text-xs font-black text-white/50 group-hover:text-yellow-400 transition-colors uppercase tracking-[0.3em] flex items-center gap-2">
          <span>{cta}</span>
          <div className="w-1.5 h-1.5 rounded-full bg-yellow-400 animate-pulse"></div>
        </div>
      )}
    </div>
  );

  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className="block h-full">
        {CardContent}
      </a>
    );
  }

  return CardContent;
}
