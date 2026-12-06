import React from 'react';
import { Heart } from 'lucide-react';
import { WEDDING } from '../weddingConfig';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-white border-t border-brand-primary/20 pt-24 pb-12 text-center relative overflow-hidden">

      {/* Soft gradient bottom edge glow */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-brand-primary/15 to-transparent pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 relative z-10">

        {/* Eye-catching Animated Spinning Seal */}
        <div className="relative w-48 h-48 mx-auto mb-16 group cursor-pointer flex items-center justify-center">

          {/* Animated decorative rings */}
          <div className="absolute inset-0 rounded-full border border-brand-primary/30 animate-[spin_20s_linear_infinite]" />
          <div className="absolute inset-2 rounded-full border-[1.5px] border-dashed border-brand-primary/40 animate-[spin_25s_linear_infinite_reverse]" />

          {/* SVG Spinning Typographic Ring */}
          <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full animate-[spin_30s_linear_infinite] opacity-80 group-hover:opacity-100 transition-opacity duration-700">
            <path id="circlePath" d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0" fill="transparent" />
            <text>
              <textPath href="#circlePath" className="text-[8px] uppercase tracking-[0.15em] fill-brand-primary font-sans font-bold">
                {`${WEDDING.groomName} & ${WEDDING.brideName}`.toUpperCase()} • FOREVER AND ALWAYS •
              </textPath>
            </text>
          </svg>

          {/* Central Logo Disk */}
          <div className="absolute inset-[3rem] bg-white rounded-full shadow-[0_10px_30px_rgba(70,130,180,0.1)] flex flex-col items-center justify-center border-[4px] sm:border-[5px] border-brand-primary/30 group-hover:scale-110 group-hover:border-brand-primary/50 transition-all duration-700 ease-out z-10">
            <Heart className="w-4 h-4 text-brand-pink mb-0.5 fill-brand-pink/20 animate-pulse" />
            <span className="font-display text-3xl text-brand-primary drop-shadow-sm leading-none tracking-tighter">{WEDDING.groomName[0]}<span className="text-lg font-serif italic mx-0.5 text-stone-400">&</span>{WEDDING.brideName[0]}</span>
          </div>

          {/* Interactive ambient hover glow */}
          <div className="absolute inset-0 bg-brand-primary/20 rounded-full blur-2xl pointer-events-none group-hover:bg-brand-primary-light/30 transition-colors duration-700 -z-10" />
        </div>

        <h2 className="text-4xl sm:text-5xl font-display text-stone-800 mb-6 tracking-tight drop-shadow-sm">{WEDDING.groomName} &amp; {WEDDING.brideName}</h2>
        <p className="text-stone-500 font-serif italic text-lg sm:text-xl leading-relaxed max-w-2xl mx-auto mb-16">
          "A journey of a thousand miles begins with a single step, and we're so incredibly happy to take it together."
        </p>

        <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-brand-primary/50 to-transparent mb-12" />



        <div className="flex flex-col items-center justify-center gap-4">
          <div className="text-[10px] sm:text-xs text-black font-bold uppercase tracking-[0.3em]">
            With all our love 💕
          </div>
          <div className="text-[9px] text-black tracking-widest uppercase font-medium">
            © 2027 {WEDDING.groomName} &amp; {WEDDING.brideName} Wedding
          </div>
          <p className="text-black text-xs mt-2 font-sans tracking-wider">
            Want a beautiful wedding website like this? Create yours with <a target="_blank" rel="noreferrer" className="text-black hover:text-[#D4AF37] underline font-bold" href="https://wa.me/94707819074">invitemint</a>
          </p>
        </div>
      </div>
    </footer>
  );
};
