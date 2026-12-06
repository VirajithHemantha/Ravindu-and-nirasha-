import React from 'react';
import { motion } from 'motion/react';
import { Clock, Calendar, Heart, MapPin } from 'lucide-react';
import { WEDDING } from '../weddingConfig';

export const PoruwaEvent: React.FC = () => {
  return (
    <div className="py-16 sm:py-24 bg-poruwa-bg relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative">
        <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[70%] h-[70%] bg-gradient-radial from-poruwa-light/30 to-transparent rounded-full blur-[100px] pointer-events-none" />

        <div className="flex flex-col lg:flex-row-reverse items-center gap-16 lg:gap-24">
          <div className="lg:w-1/2 relative z-10 w-full">
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: "easeOut" }}
            >
              <div className="inline-flex items-center gap-4 mb-6">
                <div className="w-12 sm:w-20 h-[1px] bg-gradient-to-l from-poruwa-primary/60 to-transparent" />
                <span className="text-poruwa-primary uppercase tracking-[0.4em] sm:tracking-[0.5em] text-[10px] sm:text-[11px] font-bold drop-shadow-sm">
                  The Celebration
                </span>
              </div>

              <h2 className="text-5xl sm:text-6xl lg:text-7xl font-display text-stone-800 mb-8 leading-[1.1] drop-shadow-sm">
                Wedding <span className="italic font-light text-poruwa-primary">Reception</span>
              </h2>

              <p className="text-stone-500/90 font-serif text-lg sm:text-xl leading-relaxed mb-16 max-w-lg">
                A beautiful afternoon of dining, blessings, and celebration following our wedding ceremony, from {WEDDING.reception.startTime} to {WEDDING.reception.endTime}.

              </p>

              <div className="relative space-y-10 ml-10 sm:ml-12 border-l-[1.5px] border-poruwa-primary/40 pl-10 sm:pl-12 py-4">

                {/* Event Location & Date */}
                <div className="relative group">
                  <div className="absolute top-1/2 -translate-y-1/2 -left-[64px] sm:-left-[74px] w-12 h-12 bg-white rounded-full border border-poruwa-primary/30 shadow-sm flex items-center justify-center group-hover:border-poruwa-primary transition-all duration-500">
                    <Calendar className="w-5 h-5 text-poruwa-primary" />
                  </div>
                  <div>
                    <h4 className="font-serif text-2xl sm:text-3xl text-stone-800 mb-1 group-hover:text-poruwa-primary transition-colors duration-500">{WEDDING.dateLong}</h4>
                    <p className="text-stone-500/80 text-[10px] sm:text-[11px] uppercase tracking-[0.2em] font-bold">{WEDDING.reception.name}, {WEDDING.reception.address}</p>
                    <a
                      href={WEDDING.reception.mapsUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 mt-3 text-[10px] uppercase tracking-[0.25em] font-bold text-poruwa-primary hover:text-stone-800 transition-colors"
                    >
                      <MapPin className="w-3.5 h-3.5" />
                      Get Directions
                    </a>
                  </div>
                </div>

                {/* Timeline Items */}
                <div className="relative group">
                  <div className="absolute top-1/2 -translate-y-1/2 -left-[64px] sm:-left-[74px] w-12 h-12 bg-poruwa-primary rounded-full border border-poruwa-primary shadow-md flex items-center justify-center transform group-hover:scale-110 transition-all duration-500">
                    <Heart className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h4 className="font-serif text-xl sm:text-2xl text-stone-800 mb-1 group-hover:text-poruwa-primary transition-colors duration-500">{WEDDING.reception.startTime}</h4>
                    <p className="text-stone-500/80 text-[10px] sm:text-[11px] uppercase tracking-[0.2em] font-bold">Reception Begins</p>
                  </div>
                </div>

                <div className="relative group">
                  <div className="absolute top-1/2 -translate-y-1/2 -left-[64px] sm:-left-[74px] w-12 h-12 bg-white rounded-full border border-poruwa-primary/30 shadow-sm flex items-center justify-center group-hover:border-poruwa-primary transition-all duration-500">
                    <Clock className="w-5 h-5 text-poruwa-light" />
                  </div>
                  <div>
                    <h4 className="font-serif text-xl sm:text-2xl text-stone-800 mb-1 group-hover:text-poruwa-primary transition-colors duration-500">{WEDDING.reception.endTime}</h4>
                    <p className="text-stone-500/80 text-[10px] sm:text-[11px] uppercase tracking-[0.2em] font-bold">Conclusion of Celebration</p>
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
              <div className="absolute -inset-4 sm:-inset-6 border-[2px] border-poruwa-light/60 rounded-[3rem] -z-10 -translate-x-4 sm:-translate-x-8 translate-y-4 sm:translate-y-8" />

              <div className="relative rounded-[3rem] overflow-hidden border-[6px] sm:border-[8px] border-white shadow-xl bg-poruwa-bg">
                <div className="group overflow-hidden">
                  <img
                    src={WEDDING.reception.image}
                    alt={WEDDING.reception.name}
                    className="w-full aspect-[16/10] object-cover block transition-transform duration-[2s] ease-out group-hover:scale-105"
                  />
                </div>
                <iframe
                  src={WEDDING.reception.mapEmbedUrl}
                  title={`Map of ${WEDDING.reception.name}, ${WEDDING.reception.address}`}
                  className="w-full h-56 sm:h-64 block border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
                <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-white px-5 py-4">
                  <div className="flex items-center gap-3 text-center sm:text-left">
                    <MapPin className="w-5 h-5 text-poruwa-primary shrink-0 hidden sm:block" />
                    <div>
                      <p className="font-display text-xl text-stone-800 leading-tight">{WEDDING.reception.name}</p>
                      <p className="text-stone-500 font-serif text-sm">{WEDDING.reception.address}</p>
                    </div>
                  </div>
                  <a
                    href={WEDDING.reception.mapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="shrink-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-stone-800 text-white text-[10px] uppercase tracking-[0.2em] font-bold hover:bg-stone-900 transition-colors"
                  >
                    <MapPin className="w-3.5 h-3.5" /> Open in Google Maps
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};
