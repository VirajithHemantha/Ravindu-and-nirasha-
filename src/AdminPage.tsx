import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Copy, CheckCircle, Link as LinkIcon, ArrowRight, MessageSquare } from 'lucide-react';
import {
  WEDDING,
  GUEST_PREFIXES,
  GuestPrefixKey,
  buildDisplayName,
  buildGreeting,
  buildInviteLink,
  buildInviteSentence,
  cleanName,
} from './weddingConfig';

type Generated = { displayName: string; link: string; prefix: GuestPrefixKey; name: string };

function buildMessage(displayName: string, link: string) {
  return `${buildGreeting(displayName)}

With joyful hearts, we warmly invite you to celebrate one of the most special days of our lives as we begin our journey together.

Please view our wedding invitation and all the event details through the link below 🌐:

${link}

Your presence would truly mean the world to us, and we would be honored to celebrate this beautiful moment together.

With love,
❤️ ${WEDDING.groomName} & ${WEDDING.brideName}`;
}

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    // Fallback for browsers / non-HTTPS contexts without the Clipboard API
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
  }
}

export const AdminPage: React.FC = () => {
  const [prefix, setPrefix] = useState<GuestPrefixKey>('mr');
  const [guestName, setGuestName] = useState('');
  const [generated, setGenerated] = useState<Generated | null>(null);
  const [toast, setToast] = useState('');

  const canGenerate = cleanName(guestName).length > 0;
  const isStale =
    !!generated && (generated.prefix !== prefix || generated.name !== cleanName(guestName));

  const handleGenerate = () => {
    if (!canGenerate) return;
    const name = cleanName(guestName);
    setGenerated({
      name,
      prefix,
      displayName: buildDisplayName(prefix, name),
      link: buildInviteLink(window.location.origin, prefix, name),
    });
  };

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(''), 2000);
  };

  const handleCopyLink = async () => {
    if (!generated) return;
    await copyText(generated.link);
    showToast('Link copied!');
  };

  const handleCopyMessage = async () => {
    if (!generated) return;
    await copyText(buildMessage(generated.displayName, generated.link));
    showToast('Message copied!');
  };

  const fieldClass =
    'w-full bg-white/80 px-6 py-4 rounded-full border border-stone-200/60 focus:ring-2 focus:ring-brand-primary/30 focus:border-brand-primary-light/40 outline-none transition-all duration-300 font-serif text-lg shadow-inner text-stone-700';
  const copyBtnClass =
    'flex-1 flex items-center justify-center gap-2 px-6 py-4 rounded-full font-sans tracking-[0.1em] font-bold text-xs uppercase transition-all duration-300 disabled:opacity-40 disabled:cursor-not-allowed';

  return (
    <div className="min-h-screen bg-brand-ivory flex items-center justify-center p-4 sm:p-6 relative overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="p-6 sm:p-12 rounded-[2rem] border border-stone-200 shadow-2xl relative w-full max-w-2xl bg-white/80 backdrop-blur-xl z-10"
      >
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center gap-3 mb-3">
            <LinkIcon className="w-6 h-6 text-brand-primary" />
            <h1 className="text-3xl sm:text-4xl font-display text-stone-800 tracking-tight">Invitation Link Generator</h1>
          </div>
          <p className="text-stone-500 font-serif">
            {WEDDING.groomName} &amp; {WEDDING.brideName} · {WEDDING.dateLong}
          </p>
        </div>

        <form
          className="space-y-6"
          onSubmit={(e) => {
            e.preventDefault();
            handleGenerate();
          }}
        >
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-6">
            <div className="w-full sm:w-2/5">
              <label htmlFor="prefix" className="block text-[10px] uppercase tracking-[0.2em] font-bold text-stone-500 mb-2 ml-2">
                Select Prefix
              </label>
              <select
                id="prefix"
                className={`${fieldClass} cursor-pointer`}
                value={prefix}
                onChange={(e) => setPrefix(e.target.value as GuestPrefixKey)}
              >
                {GUEST_PREFIXES.map((p) => (
                  <option key={p.key} value={p.key}>
                    {p.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="w-full sm:w-3/5">
              <label htmlFor="guestName" className="block text-[10px] uppercase tracking-[0.2em] font-bold text-stone-500 mb-2 ml-2">
                Guest Name
              </label>
              <input
                id="guestName"
                type="text"
                placeholder="e.g. Sanjaya"
                autoComplete="off"
                className={`${fieldClass} placeholder:text-stone-300`}
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
              />
            </div>
          </div>

          {canGenerate && (
            <p className="text-sm text-stone-500 font-serif ml-2">
              Display name: <span className="text-stone-800 font-semibold">{buildDisplayName(prefix, guestName)}</span>
            </p>
          )}

          <button
            type="submit"
            disabled={!canGenerate}
            className="w-full bg-stone-800 text-white py-5 rounded-full font-sans tracking-[0.3em] font-bold text-[11px] uppercase hover:bg-stone-900 transition-all duration-300 shadow-lg active:scale-[0.98] flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Generate Link <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        {/* Result */}
        <div className="mt-8 bg-brand-primary/5 border border-brand-primary/20 rounded-3xl p-5 sm:p-6">
          <label className="block text-[10px] uppercase tracking-[0.2em] font-bold text-brand-primary-deep mb-3 ml-2">
            Generated Link
          </label>
          <div className="w-full bg-white px-5 py-4 rounded-2xl border border-brand-primary/20 font-mono text-sm text-stone-700 break-all min-h-[3.25rem]">
            {generated ? generated.link : <span className="text-stone-300">Generate a link to see it here</span>}
          </div>
          {isStale && (
            <p className="text-xs text-amber-700 mt-2 ml-2">The fields changed — click Generate Link again to update.</p>
          )}

          <div className="flex flex-col sm:flex-row gap-3 mt-4">
            <button
              type="button"
              onClick={handleCopyLink}
              disabled={!generated}
              className={`${copyBtnClass} bg-white text-brand-primary-deep border border-brand-primary/30 hover:bg-brand-primary/10`}
            >
              <Copy className="w-4 h-4" /> Copy Link Only
            </button>
            <button
              type="button"
              onClick={handleCopyMessage}
              disabled={!generated}
              className={`${copyBtnClass} bg-brand-primary-deep text-white shadow-lg hover:bg-stone-800`}
            >
              <MessageSquare className="w-4 h-4" /> Copy Full Message
            </button>
          </div>

          {generated && (
            <div className="mt-6 space-y-4">
              <div className="p-4 bg-white/70 rounded-2xl border border-brand-primary/10">
                <p className="text-[10px] uppercase tracking-[0.2em] font-bold text-stone-500 mb-2">Greeting</p>
                <p className="font-serif text-lg text-stone-800">{buildGreeting(generated.displayName)}</p>
                <p className="text-[10px] uppercase tracking-[0.2em] font-bold text-stone-500 mt-4 mb-2">On the website</p>
                <p className="font-serif italic text-stone-700">{buildInviteSentence(generated.displayName)}</p>
              </div>
              <div className="p-4 bg-white/70 rounded-2xl border border-brand-primary/10">
                <p className="text-[10px] uppercase tracking-[0.2em] font-bold text-stone-500 mb-2">Full message preview</p>
                <div className="text-sm text-stone-600 font-serif whitespace-pre-wrap break-words leading-relaxed">
                  {buildMessage(generated.displayName, generated.link)}
                </div>
              </div>
            </div>
          )}
        </div>
      </motion.div>

      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            role="status"
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2 bg-stone-900 text-white px-5 py-3 rounded-full shadow-xl text-sm"
          >
            <CheckCircle className="w-4 h-4 text-green-400" /> {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
