import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, Loader2, Send, CheckCircle } from 'lucide-react';
import { submitToGoogleSheet } from '../googleSheets';
import { WEDDING, getGuestFromUrl } from '../weddingConfig';

const guest = getGuestFromUrl();
const MAX_LENGTH = 500;

export const WishesSection: React.FC = () => {
  const [name, setName] = useState(guest?.displayName ?? '');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;
    setStatus('loading');
    try {
      await submitToGoogleSheet('wish', {
        name: name.trim(),
        message: message.trim(),
        invitedAs: guest?.displayName ?? '',
        submittedAt: new Date().toISOString(),
      });
      setMessage('');
      setStatus('success');
    } catch (error) {
      console.error('Error sending wish to Google Sheets: ', error);
      setStatus('error');
    }
  };

  const inputClass =
    'w-full bg-white/80 px-6 py-4 border border-stone-200/60 focus:ring-2 focus:ring-brand-primary/30 focus:border-brand-primary-light/40 outline-none transition-all duration-300 font-serif italic text-lg shadow-inner placeholder:text-stone-300';

  return (
    <div className="max-w-3xl mx-auto px-6 relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: 'easeOut' }}
        className="text-center mb-12"
      >
        <div className="inline-flex items-center gap-4 mb-6">
          <div className="w-12 h-[1px] bg-gradient-to-r from-transparent to-brand-primary/60" />
          <span className="text-brand-primary-deep uppercase tracking-[0.5em] text-[10px] sm:text-[11px] font-bold">
            Blessings &amp; Wishes
          </span>
          <div className="w-12 h-[1px] bg-gradient-to-l from-transparent to-brand-primary/60" />
        </div>
        <h2 className="text-5xl sm:text-6xl font-display text-stone-800 tracking-tight mb-4">
          Leave a <span className="italic font-light text-brand-primary">Wish</span>
        </h2>
        <p className="text-stone-500/90 font-serif text-lg leading-relaxed max-w-xl mx-auto">
          Share your love, prayers and blessings for {WEDDING.groomName} &amp; {WEDDING.brideName} as they begin their journey together.
        </p>
      </motion.div>

      <AnimatePresence mode="wait">
        {status === 'success' ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="text-center py-14 px-8 bg-white/70 rounded-[2rem] border border-white shadow-xl"
          >
            <CheckCircle className="w-12 h-12 text-brand-primary-deep mx-auto mb-6" />
            <h3 className="text-3xl font-display text-stone-800 mb-3">Thank You</h3>
            <p className="text-stone-500 font-serif text-lg mb-8">Your heartfelt wish means so much to us.</p>
            <button
              onClick={() => setStatus('idle')}
              className="px-6 py-2 rounded-full border border-brand-primary/30 text-brand-primary-deep font-sans text-[10px] tracking-[0.2em] uppercase hover:bg-brand-primary/10 transition-all duration-300"
            >
              Send Another Wish
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onSubmit={handleSubmit}
            className="space-y-6 bg-white/50 backdrop-blur-xl p-8 sm:p-10 rounded-[2.5rem] border border-white shadow-[0_15px_30px_rgba(0,0,0,0.05)]"
          >
            <div>
              <label htmlFor="wish-name" className="block text-[10px] uppercase tracking-[0.2em] font-bold text-stone-500 mb-3 ml-2">
                Your Name
              </label>
              <input
                id="wish-name"
                required
                type="text"
                placeholder="E.g., Sanjaya Perera"
                className={`${inputClass} rounded-full`}
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div>
              <label htmlFor="wish-message" className="block text-[10px] uppercase tracking-[0.2em] font-bold text-stone-500 mb-3 ml-2">
                Your Wish
              </label>
              <textarea
                id="wish-message"
                required
                maxLength={MAX_LENGTH}
                placeholder="May your love grow stronger with each passing year..."
                className={`${inputClass} rounded-[2rem] h-36 resize-none`}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
              <p className="text-right text-xs text-stone-400 mt-1 mr-4">
                {message.length}/{MAX_LENGTH}
              </p>
            </div>

            {status === 'error' && (
              <p className="text-sm text-red-700 text-center font-serif">
                Sorry, we couldn't send your wish. Please check your connection and try again.
              </p>
            )}

            <button
              type="submit"
              disabled={status === 'loading'}
              className="w-full bg-stone-800 text-white py-5 rounded-full font-sans tracking-[0.3em] font-bold text-[11px] uppercase hover:bg-stone-900 transition-all duration-300 shadow-lg active:scale-[0.98] flex items-center justify-center gap-3 disabled:opacity-70"
            >
              {status === 'loading' ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <>
                  <Heart className="w-4 h-4" /> Send Wish <Send className="w-4 h-4" />
                </>
              )}
            </button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
};
