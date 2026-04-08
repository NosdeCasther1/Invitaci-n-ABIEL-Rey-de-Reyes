import React from 'react';

export default function Background() {
  return (
    <div className="fixed inset-0 z-0 bg-[#020617]">
      {/* Cuadrícula sutil moderna (Grid) */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_80%_80%_at_50%_50%,#000_40%,transparent_100%)]"></div>

      {/* Esferas de luz flotantes (Colores de la marca) */}
      <div className="absolute top-[-20%] left-[-10%] w-[70vw] md:w-[50vw] h-[70vw] md:h-[50vw] rounded-full bg-blue-900/30 blur-[100px] md:blur-[150px] mix-blend-screen pointer-events-none animate-[pulse_8s_ease-in-out_infinite]"></div>
      <div className="absolute bottom-[-20%] right-[-10%] w-[80vw] md:w-[60vw] h-[80vw] md:h-[60vw] rounded-full bg-yellow-500/15 blur-[120px] md:blur-[150px] mix-blend-screen pointer-events-none"></div>
      <div className="absolute top-[40%] left-[20%] w-[60vw] md:w-[40vw] h-[60vw] md:h-[40vw] rounded-full bg-blue-500/10 blur-[100px] md:blur-[130px] mix-blend-screen pointer-events-none"></div>
    </div>
  );
}
