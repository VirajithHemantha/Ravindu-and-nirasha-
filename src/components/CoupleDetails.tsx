import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Heart } from 'lucide-react';
import { WEDDING } from '../weddingConfig';

export const CoupleDetails: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 relative">
      {/* Decorative ambient background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-radial from-brand-primary/15 to-transparent rounded-full blur-[100px] pointer-events-none" />



      <div className="flex flex-col items-center justify-center gap-16 sm:gap-24 relative z-10">
        


        {/* Groom Details */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
          className="text-center w-full max-w-xl mx-auto"
        >
          <div className="mb-4 flex flex-col items-center">
            <span className="text-brand-primary uppercase tracking-[0.4em] text-xs sm:text-sm font-bold mb-4 block">The Groom</span>
            <h3 className="text-6xl sm:text-7xl lg:text-8xl font-display text-stone-800 drop-shadow-sm mb-3">{WEDDING.groomName}</h3>
            <p className="text-stone-500/90 font-serif italic text-lg sm:text-xl max-w-lg text-center">Son of {WEDDING.groomParents}</p>
          </div>
        </motion.div>

        {/* Couple portrait */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: 'easeOut', delay: 0.3 }}
          className="relative w-56 sm:w-72 lg:w-80"
        >
          <div className="absolute -inset-3 sm:-inset-4 border-[1.5px] border-brand-primary/40 rounded-t-full translate-x-3 translate-y-3 sm:translate-x-4 sm:translate-y-4" />
          <div className="relative aspect-[3/4] rounded-t-full overflow-hidden border-[6px] sm:border-[8px] border-white shadow-2xl">
            <img
              src="/a/bouquet.jpeg"
              alt={`${WEDDING.groomName} and ${WEDDING.brideName}`}
              className="w-full h-full object-cover object-[50%_35%]"
              loading="lazy"
            />
          </div>
          <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 w-11 h-11 bg-white rounded-full shadow-lg flex items-center justify-center border border-brand-primary/30">
            <Heart className="w-5 h-5 text-brand-primary fill-brand-primary/30" />
          </div>
        </motion.div>

        {/* Bride Details */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.4 }}
          className="text-center w-full max-w-xl mx-auto"
        >
          <div className="mb-4 flex flex-col items-center">
            <span className="text-brand-primary uppercase tracking-[0.4em] text-xs sm:text-sm font-bold mb-4 block">The Bride</span>
            <h3 className="text-6xl sm:text-7xl lg:text-8xl font-display text-stone-800 drop-shadow-sm mb-3">{WEDDING.brideName}</h3>
            <p className="text-stone-500/90 font-serif italic text-lg sm:text-xl max-w-lg text-center">Daughter of {WEDDING.brideParents}</p>
          </div>
        </motion.div>

      </div>
    </div>
  );
};
