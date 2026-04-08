import React, { useState, useEffect } from 'react';

const EVENT_DATE = new Date("2026-04-25T19:00:00");

function calculateTimeLeft() {
  const difference = EVENT_DATE.getTime() - new Date().getTime();
  let timeLeft = {};

  if (difference > 0) {
    timeLeft = {
      días: Math.floor(difference / (1000 * 60 * 60 * 24)),
      horas: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutos: Math.floor((difference / 1000 / 60) % 60),
      segundos: Math.floor((difference / 1000) % 60)
    };
  }
  return timeLeft;
}

export default function Countdown() {
  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  if (Object.keys(timeLeft).length === 0) return null;

  return (
    <div className="mb-14 w-full flex flex-col items-center">
      <div className="flex justify-center gap-3 md:gap-5 w-full max-w-xl">
        {Object.entries(timeLeft).map(([unit, value]) => (
          <div key={unit} className="flex flex-col items-center flex-1">
            <div className="w-full aspect-square bg-slate-900/80 backdrop-blur-md border border-blue-500/30 flex items-center justify-center rounded-2xl shadow-[0_0_20px_rgba(37,99,235,0.2)] relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="absolute top-0 w-full h-1/2 bg-white/5"></div>
              <span className="text-3xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-slate-400 relative z-10 font-mono">
                {value.toString().padStart(2, '0')}
              </span>
            </div>
            <span className="text-[10px] md:text-xs font-bold text-blue-300 mt-3 uppercase tracking-[0.2em]">{unit}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
