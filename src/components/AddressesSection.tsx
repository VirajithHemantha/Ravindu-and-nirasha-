import React from 'react';
import { motion } from 'motion/react';
import { Church, Wine, MapPin, ArrowUpRight, Sparkles } from 'lucide-react';
import { WEDDING } from '../weddingConfig';

const venues = [
  {
    id: 'church',
    numeral: 'I',
    icon: Church,
    title: 'Holy Mass',
    name: WEDDING.church.name,
    address: `${WEDDING.church.town}, Sri Lanka`,
    time: WEDDING.church.massTime,
    image: WEDDING.church.image,
    imagePosition: '50% 50%',
    url: WEDDING.church.mapsUrl,
  },
  {
    id: 'reception',
    numeral: 'II',
    icon: Wine,
    title: 'Wedding Reception',
    name: WEDDING.reception.name,
    address: WEDDING.reception.address,
    time: WEDDING.reception.startTime,
    image: WEDDING.reception.image,
    imagePosition: '50% 50%',
    url: WEDDING.reception.mapsUrl,
  },
];

const palette = [
  { name: 'Sage', color: '#8F9779' },
  { name: 'Ivory', color: '#FFFDF7' },
  { name: 'Champagne', color: '#E8DCC4' },
  { name: 'Dusty Rose', color: '#D8B4A6' },
];

const Ornament: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`flex items-center justify-center gap-3 ${className}`}>
    <div className="h-px w-10 sm:w-16 bg-gradient-to-r from-transparent to-brand-champagne/50" />
    <div className="w-1.5 h-1.5 rotate-45 border border-brand-champagne/70" />
    <div className="w-2.5 h-2.5 rotate-45 bg-brand-champagne/80" />
    <div className="w-1.5 h-1.5 rotate-45 border border-brand-champagne/70" />
    <div className="h-px w-10 sm:w-16 bg-gradient-to-l from-transparent to-brand-champagne/50" />
  </div>
);

export const AddressesSection: React.FC = () => {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6">
      <div className="relative overflow-hidden rounded-[2rem] sm:rounded-[3rem] bg-brand-dark text-white px-5 sm:px-12 py-16 sm:py-24 shadow-2xl">
        {/* Ambient glows */}
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-brand-primary/25 blur-[120px] rounded-full pointer-events-none" />
        <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-brand-primary-light/15 blur-[120px] rounded-full pointer-events-none" />
        {/* Inset hairline frame */}
        <div className="absolute inset-3 sm:inset-5 rounded-[1.6rem] sm:rounded-[2.5rem] border border-brand-champagne/15 pointer-events-none" />

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="relative z-10 text-center mb-14 sm:mb-20"
        >
          <span className="block font-sans text-[10px] sm:text-[11px] tracking-[0.5em] uppercase text-brand-primary-light mb-5">
            The Venues
          </span>
          <h2 className="font-display text-5xl sm:text-7xl text-brand-champagne leading-none">
            Where <span className="italic font-light text-brand-primary-light">to</span> Find Us
          </h2>
          <Ornament className="mt-8" />
        </motion.div>

        {/* Venue cards */}
        <div className="relative z-10 grid md:grid-cols-2 gap-14 md:gap-10 lg:gap-16 max-w-4xl mx-auto">
          {venues.map((venue, index) => {
            const Icon = venue.icon;
            return (
              <motion.article
                key={venue.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: index * 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="group relative flex flex-col items-center text-center"
              >
                {/* Arched photo */}
                <div className="relative w-64 sm:w-72">
                  <div className="absolute -inset-3 rounded-t-full border border-brand-champagne/25 transition-transform duration-700 group-hover:-translate-y-1" />
                  <div className="relative aspect-square rounded-t-full overflow-hidden border-4 border-brand-champagne/90 shadow-2xl">
                    <img
                      src={venue.image}
                      alt={venue.name}
                      loading="lazy"
                      style={{ objectPosition: venue.imagePosition }}
                      className="w-full h-full object-cover transition-transform duration-[2s] ease-out group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/70 via-brand-dark/10 to-transparent" />
                    <span className="absolute bottom-4 inset-x-0 font-display italic text-4xl text-brand-champagne/90">
                      {venue.numeral}
                    </span>
                  </div>
                  {/* Icon medallion */}
                  <div className="absolute -bottom-7 left-1/2 -translate-x-1/2 w-14 h-14 rounded-full bg-brand-dark border border-brand-champagne/40 flex items-center justify-center shadow-xl">
                    <div className="absolute inset-1 rounded-full border border-brand-champagne/15" />
                    <Icon className="w-5 h-5 text-brand-champagne" />
                  </div>
                </div>

                {/* Details */}
                <div className="mt-12">
                  <span className="block font-sans text-[10px] tracking-[0.4em] uppercase text-brand-primary-light mb-3">
                    {venue.title} · {venue.time}
                  </span>
                  <h3 className="font-display text-3xl sm:text-4xl text-white mb-3">{venue.name}</h3>
                  <p className="flex items-center justify-center gap-1.5 font-serif italic text-sm text-brand-champagne/70 mb-7">
                    <MapPin className="w-3.5 h-3.5" />
                    {venue.address}
                  </p>
                  <a
                    href={venue.url}
                    target="_blank"
                    rel="noreferrer"
                    id={`btn-nav-${venue.id}`}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-brand-champagne/40 text-brand-champagne text-[10px] tracking-[0.3em] uppercase font-semibold hover:bg-brand-champagne hover:text-brand-dark transition-all duration-500"
                  >
                    Get Directions
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </div>
              </motion.article>
            );
          })}

          {/* Centre ampersand between cards (desktop) */}
          <div className="hidden md:flex absolute left-1/2 top-[30%] -translate-x-1/2 -translate-y-1/2 font-display italic text-6xl text-brand-champagne/20 pointer-events-none select-none">
            &amp;
          </div>
        </div>

        {/* Dress code */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.3 }}
          className="relative z-10 mt-20 sm:mt-24 max-w-xl mx-auto"
        >
          <div className="relative rounded-3xl border border-brand-champagne/20 bg-white/[0.04] backdrop-blur-sm px-6 sm:px-10 pt-12 pb-10 text-center">
            <div className="absolute -top-5 left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-brand-dark border border-brand-champagne/40 flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-brand-champagne" />
            </div>
            <h3 className="font-display italic text-3xl sm:text-4xl text-brand-champagne mb-2">Dress Code</h3>
            <p className="font-sans text-[11px] tracking-[0.35em] uppercase text-white/80 mb-8">
              Church Formal · Elegant Attire
            </p>

            <span className="block font-serif italic text-sm text-brand-champagne/60 mb-4">Suggested palette</span>
            <div className="flex justify-center gap-4 sm:gap-6">
              {palette.map((swatch) => (
                <div key={swatch.name} className="flex flex-col items-center gap-2">
                  <div
                    className="w-10 h-10 sm:w-12 sm:h-12 rounded-full ring-1 ring-brand-champagne/30 ring-offset-4 ring-offset-brand-dark shadow-lg"
                    style={{ backgroundColor: swatch.color }}
                  />
                  <span className="font-sans text-[9px] tracking-[0.2em] uppercase text-white/60">{swatch.name}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
