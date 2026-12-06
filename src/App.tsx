import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Music, Music2, Volume2, VolumeX } from 'lucide-react';
import { FloatingPetals } from './components/FloatingPetals';

import { Countdown } from './components/Countdown';
import { ChurchEvent } from './components/ChurchEvent';
import { PoruwaEvent } from './components/PoruwaEvent';
import { CoupleDetails } from './components/CoupleDetails';
import { StorySection } from './components/StorySection';
// Removed Timeline import
import { Gallery } from './components/Gallery';
import { RSVPForm } from './components/RSVPForm';
import { WishesSection } from './components/WishesSection';
import { WEDDING } from './weddingConfig';
import { Footer } from './components/Footer';

import { HeroContent } from './components/HeroContent';
import { CornerFlowers } from './components/CornerFlowers';
import { IntroVideo } from './components/IntroVideo';

export default function App() {
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [showIntro, setShowIntro] = useState(true);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const weddingDate = new Date(WEDDING.dateTimeISO);
  const startMusic = () => {
    if (audioRef.current && !isMusicPlaying) {
      audioRef.current.play().catch(err => console.log("Audio play blocked: ", err));
      setIsMusicPlaying(true);
    }
  };

  const toggleMusic = () => {
    if (audioRef.current) {
      if (isMusicPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(err => console.log("Audio play blocked: ", err));
      }
      setIsMusicPlaying(!isMusicPlaying);
    }
  };

  return (
    <div className="relative min-h-screen font-sans selection:bg-brand-gold selection:text-white overflow-x-hidden bg-brand-ivory">
      <FloatingPetals />
      
      {/* Background Music */}
      <audio
        ref={audioRef}
        src="/Westlife_-_Beautifull_in_White_(mp3.pm) (1).mp3"
        loop
      />

      {/* Intro: "View Invitation" button -> intro video -> website */}
      <AnimatePresence>
        {showIntro && (
          <IntroVideo key="intro" onStart={startMusic} onComplete={() => setShowIntro(false)} />
        )}
      </AnimatePresence>

      <AnimatePresence mode="wait">
        {!showIntro && (
          <motion.main
            key="main"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 2, ease: "easeInOut" }}
            className="relative z-10"
          >
            {/* Music Toggle Button */}
            <button
              onClick={toggleMusic}
              className="fixed bottom-8 right-8 z-[60] w-14 h-14 glass rounded-full flex items-center justify-center text-brand-gold-deep hover:bg-stone-800 hover:text-brand-champagne transition-all active:scale-90 shadow-2xl group"
            >
              <div className="absolute inset-0 rounded-full border border-brand-gold/20 scale-110 group-hover:scale-125 transition-transform" />
              {isMusicPlaying ? <Volume2 className="w-6 h-6" /> : <VolumeX className="w-6 h-6" />}
            </button>



            <HeroContent />

            <section id="countdown" className="py-16 sm:py-32 relative overflow-hidden bg-brand-dark">
              <CornerFlowers position="top-left" opacity={0.4} scale={1.2} />
              <CornerFlowers position="bottom-right" opacity={0.4} scale={1.2} />
              {/* Premium Background Ambient Glows */}
              <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
                <div className="absolute -top-[20%] -right-[10%] w-[50%] h-[70%] bg-white/5 blur-[120px] rounded-full" />
                <div className="absolute -bottom-[20%] -left-[10%] w-[50%] h-[70%] bg-brand-primary-light/10 blur-[120px] rounded-full" />
              </div>
              
              <div className="relative z-10 max-w-5xl mx-auto px-6 flex flex-col items-center text-center">
                <div className="inline-flex items-center gap-4 mb-6">
                  <div className="w-12 h-[1px] bg-gradient-to-r from-transparent to-brand-primary-light/60" />
                  <span className="text-brand-primary-light uppercase tracking-[0.5em] text-[11px] font-semibold font-sans drop-shadow-sm">The Final Countdown</span>
                  <div className="w-12 h-[1px] bg-gradient-to-l from-transparent to-brand-primary-light/60" />
                </div>
                
                <h2 className="text-5xl sm:text-7xl font-display text-white tracking-tight mb-6 drop-shadow-sm">
                  Until We Say <span className="italic text-brand-primary-light font-light">"I Do"</span>
                </h2>
                
                <p className="text-lg sm:text-xl font-serif italic text-white/80 mb-12 sm:mb-16 max-w-2xl text-center leading-relaxed">
                  Time is standing still as we eagerly await the moment our forever begins.
                </p>

                <Countdown targetDate={weddingDate} />
              </div>
            </section>

            <section id="couple" className="py-16 sm:py-32 bg-gradient-to-b from-brand-ivory to-brand-champagne relative overflow-hidden">
              <CornerFlowers position="top-right" opacity={0.6} scale={1.5} />
              <CornerFlowers position="bottom-left" opacity={0.6} scale={1.5} />
              {/* Couple photo watermark */}
              <div
                className="absolute inset-0 bg-[url('/a/garden-arch.jpeg')] bg-cover bg-[position:50%_50%] opacity-[0.15] pointer-events-none"
                style={{ maskImage: 'radial-gradient(ellipse at center, black 50%, transparent 90%)', WebkitMaskImage: 'radial-gradient(ellipse at center, black 50%, transparent 90%)' }}
              />
              <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.03] pointer-events-none" />
              <CoupleDetails />
            </section>

            <section id="church">
              <ChurchEvent />
            </section>

            <section id="reception">
              <PoruwaEvent />
            </section>

            <section id="gallery">
              <Gallery />
            </section>




            <section id="rsvp" className="py-16 sm:py-32 bg-brand-ivory relative overflow-hidden">
              <CornerFlowers position="top-right" opacity={0.6} scale={1.6} />
              <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/natural-paper.png')] opacity-20 pointer-events-none" />
              <RSVPForm />
            </section>

            <section id="wishes" className="py-16 sm:py-32 bg-brand-champagne relative overflow-hidden">
              <CornerFlowers position="bottom-left" opacity={0.5} scale={1.4} />
              <WishesSection />
            </section>

            <Footer />
          </motion.main>
        )}
      </AnimatePresence>
    </div>
  );
}

