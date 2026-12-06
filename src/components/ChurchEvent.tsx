import React from 'react';
import { motion } from 'motion/react';
import { Clock, Calendar, Heart, Sparkles, MapPin } from 'lucide-react';
import { WEDDING } from '../weddingConfig';

export const ChurchEvent: React.FC = () => {
  return (
    <div className="py-16 sm:py-24 bg-church-bg relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative">
        <div className="absolute top-0 left-0 w-[60%] h-[60%] bg-gradient-radial from-church-light/20 to-transparent rounded-full blur-[100px] pointer-events-none" />

        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          <div className="lg:w-1/2 relative z-10 w-full">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: "easeOut" }}
            >
              <div className="inline-flex items-center gap-4 mb-6">
                <span className="text-church-primary uppercase tracking-[0.4em] sm:tracking-[0.5em] text-[10px] sm:text-[11px] font-bold drop-shadow-sm">
                  Holy Matrimony
                </span>
                <div className="w-12 sm:w-20 h-[1px] bg-gradient-to-r from-church-primary/60 to-transparent" />
              </div>

              <h2 className="text-5xl sm:text-6xl lg:text-7xl font-display text-stone-800 mb-8 leading-[1.1] drop-shadow-sm">
                Nuptial <span className="italic font-light text-church-primary">Mass</span>
              </h2>

              <p className="text-stone-500/90 font-serif text-lg sm:text-xl leading-relaxed mb-16 max-w-lg">
                Together with our families, we unite in the sacrament of Holy Matrimony. We joyfully invite you to join us as we say our vows before God.
              </p>

              <div className="relative space-y-10 ml-10 sm:ml-12 border-l-[1.5px] border-church-primary/40 pl-10 sm:pl-12 py-4">
                
                {/* Event Location & Date */}
                <div className="relative group">
                  <div className="absolute top-1/2 -translate-y-1/2 -left-[64px] sm:-left-[74px] w-12 h-12 bg-white rounded-full border border-church-primary/30 shadow-sm flex items-center justify-center group-hover:border-church-primary transition-all duration-500">
                    <Calendar className="w-5 h-5 text-church-primary" />
                  </div>
                  <div>
                    <h4 className="font-serif text-2xl sm:text-3xl text-stone-800 mb-1 group-hover:text-church-primary transition-colors duration-500">{WEDDING.dateLong}</h4>
                    <p className="text-stone-500/80 text-[10px] sm:text-[11px] uppercase tracking-[0.2em] font-bold">{WEDDING.church.name}, {WEDDING.church.town}</p>
                    <a
                      href={WEDDING.church.mapsUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 mt-3 text-[10px] uppercase tracking-[0.25em] font-bold text-church-primary hover:text-stone-800 transition-colors"
                    >
                      <MapPin className="w-3.5 h-3.5" />
                      Get Directions
                    </a>
                  </div>
                </div>

                {/* Timeline Items */}
                <div className="relative group">
                  <div className="absolute top-1/2 -translate-y-1/2 -left-[64px] sm:-left-[74px] w-12 h-12 bg-church-primary rounded-full border border-church-primary shadow-md flex items-center justify-center transform group-hover:scale-110 transition-all duration-500">
                    <Heart className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h4 className="font-serif text-xl sm:text-2xl text-stone-800 mb-1 group-hover:text-church-primary transition-colors duration-500">{WEDDING.church.massTime}</h4>
                    <p className="text-stone-500/80 text-[10px] sm:text-[11px] uppercase tracking-[0.2em] font-bold">Mass Time</p>
                  </div>
                </div>

                <div className="relative group">
                  <div className="absolute top-1/2 -translate-y-1/2 -left-[64px] sm:-left-[74px] w-12 h-12 bg-white rounded-full border border-church-primary/30 shadow-sm flex items-center justify-center group-hover:border-church-primary transition-all duration-500">
                    <Clock className="w-5 h-5 text-church-light" />
                  </div>
                  <div>
                    <h4 className="font-serif text-xl sm:text-2xl text-stone-800 mb-1 group-hover:text-church-primary transition-colors duration-500">After the Mass</h4>
                    <p className="text-stone-500/80 text-[10px] sm:text-[11px] uppercase tracking-[0.2em] font-bold">Blessings &amp; Photographs</p>
                  </div>
                </div>



              </div>
            </motion.div>
          </div>

          <div className="lg:w-1/2 w-full relative mt-16 lg:mt-0">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              className="relative"
            >
              <div className="absolute -inset-4 sm:-inset-6 border-[2px] border-church-light/50 rounded-t-full -z-10 translate-x-4 sm:translate-x-8 translate-y-4 sm:translate-y-8" />
              
              <div className="relative aspect-square rounded-t-full overflow-hidden border-[6px] sm:border-[8px] border-white shadow-xl bg-church-bg group flex items-center justify-center">
                <img 
                  src={WEDDING.church.image}
                  alt={WEDDING.church.name} 
                  className="w-full h-full object-cover object-center transition-transform duration-[2s] ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-church-primary/10 mix-blend-overlay opacity-60 group-hover:opacity-20 transition-opacity duration-1000" />
              </div>

              <motion.div
                initial={{ opacity: 0, x: -30, y: 30 }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6, duration: 1, ease: "easeOut" }}
                className="absolute -bottom-6 sm:-bottom-10 -left-2 sm:-left-12 bg-white/95 backdrop-blur-xl p-4 sm:p-8 shadow-xl rounded-2xl max-w-[200px] sm:max-w-[280px] border border-church-light/30"
              >
                <div className="absolute inset-x-8 -top-px h-[2px] bg-gradient-to-r from-transparent via-church-primary/60 to-transparent" />
                <Sparkles className="w-5 h-5 text-church-primary mb-3" />
                <h4 className="font-display text-xl sm:text-2xl text-stone-800 mb-2">Sacred Vows</h4>
                <p className="text-stone-500/90 font-serif text-[11px] sm:text-[14px] leading-snug">
                  Witness the beginning of our forever in the presence of God and our loved ones.
                </p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};
