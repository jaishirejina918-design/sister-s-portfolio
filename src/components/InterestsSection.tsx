import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Check, PencilLine, RotateCcw, X } from 'lucide-react';
import {
  DEFAULT_INTEREST_CARDS,
  type InterestCardData,
  type MotifType,
} from '../data/journalData';

const STORAGE_KEY = 'yume_pooja_interests_v1';

function MotifIllustration({ motif, accent }: { motif: MotifType; accent: string }) {
  switch (motif) {
    case 'hanko':
      return (
        <svg viewBox="0 0 120 120" className="h-24 w-24" aria-hidden="true">
          <circle cx="60" cy="60" r="42" fill={accent} fillOpacity="0.14" stroke={accent} strokeWidth="1.25" />
          <circle cx="60" cy="60" r="24" fill={accent} />
          <line x1="16" y1="60" x2="104" y2="60" stroke="#F4EFE5" strokeWidth="1" strokeOpacity="0.7" />
        </svg>
      );
    case 'shoji':
      return (
        <svg viewBox="0 0 120 120" className="h-24 w-24" aria-hidden="true">
          <rect x="20" y="18" width="80" height="84" fill="none" stroke={accent} strokeWidth="1.25" />
          <line x1="20" y1="46" x2="100" y2="46" stroke={accent} strokeWidth="1" strokeOpacity="0.55" />
          <line x1="20" y1="74" x2="100" y2="74" stroke={accent} strokeWidth="1" strokeOpacity="0.55" />
          <line x1="46" y1="18" x2="46" y2="102" stroke={accent} strokeWidth="1" strokeOpacity="0.55" />
          <line x1="74" y1="18" x2="74" y2="102" stroke={accent} strokeWidth="1" strokeOpacity="0.55" />
          <rect x="46" y="46" width="28" height="28" fill="#C74335" fillOpacity="0.16" />
        </svg>
      );
    case 'crescent':
      return (
        <svg viewBox="0 0 120 120" className="h-24 w-24" aria-hidden="true">
          <circle cx="56" cy="58" r="34" fill={accent} fillOpacity="0.22" />
          <path
            d="M66 26 A34 34 0 1 0 66 90 A26 34 0 1 1 66 26 Z"
            fill={accent}
          />
          <line x1="22" y1="98" x2="98" y2="98" stroke="#171719" strokeWidth="1" strokeOpacity="0.25" />
        </svg>
      );
    case 'horizon':
      return (
        <svg viewBox="0 0 120 120" className="h-24 w-24" aria-hidden="true">
          <path d="M12 78 Q42 36 68 62 T108 58" fill="none" stroke={accent} strokeWidth="1.5" />
          <path d="M12 88 Q48 54 76 74 T108 72" fill="none" stroke="#171719" strokeWidth="1" strokeOpacity="0.35" />
          <circle cx="84" cy="36" r="9" fill="#C74335" fillOpacity="0.85" />
          <line x1="12" y1="96" x2="108" y2="96" stroke="#171719" strokeWidth="1" strokeOpacity="0.2" />
        </svg>
      );
    case 'leaf':
      return (
        <svg viewBox="0 0 120 120" className="h-24 w-24" aria-hidden="true">
          <path
            d="M30 92 C32 48, 56 26, 92 24 C86 64, 66 86, 30 92 Z"
            fill={accent}
            fillOpacity="0.2"
            stroke={accent}
            strokeWidth="1.35"
          />
          <path d="M30 92 L88 28" stroke={accent} strokeWidth="1.1" />
          <path d="M52 68 L48 52 M66 54 L62 40 M58 62 L74 62" stroke={accent} strokeWidth="0.9" strokeOpacity="0.7" />
        </svg>
      );
    case 'crane':
      return (
        <svg viewBox="0 0 120 120" className="h-24 w-24" aria-hidden="true">
          <polygon points="18,64 60,48 96,24 68,68" fill={accent} fillOpacity="0.18" stroke={accent} strokeWidth="1.2" />
          <polygon points="60,48 68,68 96,88 74,56" fill="none" stroke="#171719" strokeWidth="1.1" strokeOpacity="0.6" />
          <polygon points="18,64 42,58 34,82" fill={accent} fillOpacity="0.75" />
          <line x1="20" y1="98" x2="100" y2="98" stroke="#B8A078" strokeWidth="1" />
        </svg>
      );
  }
}

export function InterestsSection() {
  const prefersReduced = useReducedMotion();
  const [cards, setCards] = useState<InterestCardData[]>(DEFAULT_INTEREST_CARDS);
  const [editingCard, setEditingCard] = useState<InterestCardData | null>(null);
  const [draftTitle, setDraftTitle] = useState('');
  const [draftCategory, setDraftCategory] = useState('');
  const [draftNote, setDraftNote] = useState('');

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored) as InterestCardData[];
        if (Array.isArray(parsed) && parsed.length === DEFAULT_INTEREST_CARDS.length) {
          setCards(parsed);
        }
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const openEditor = (card: InterestCardData) => {
    setEditingCard(card);
    setDraftTitle(card.isCustomized ? card.title : '');
    setDraftCategory(card.isCustomized ? card.category : '');
    setDraftNote(card.isCustomized ? card.note : '');
  };

  const saveCards = (next: InterestCardData[]) => {
    setCards(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage errors
    }
  };

  const handleSave = (event: React.FormEvent) => {
    event.preventDefault();
    if (!editingCard) return;

    const cleanTitle = draftTitle.trim();
    const cleanCategory = draftCategory.trim();
    const cleanNote = draftNote.trim();

    const fallback = DEFAULT_INTEREST_CARDS.find((c) => c.id === editingCard.id)!;
    const isCustomized = Boolean(cleanTitle || cleanNote);

    const updated = cards.map((card) =>
      card.id === editingCard.id
        ? {
            ...card,
            title: cleanTitle || fallback.title,
            category: cleanCategory || (isCustomized ? 'Personal note' : fallback.category),
            note: cleanNote || fallback.note,
            isCustomized,
          }
        : card,
    );

    saveCards(updated);
    setEditingCard(null);
  };

  const handleResetAll = () => {
    saveCards(DEFAULT_INTEREST_CARDS);
    setEditingCard(null);
  };

  const hasAnyCustom = cards.some((c) => c.isCustomized);

  return (
    <section
      id="interests"
      className="relative overflow-hidden bg-[#F4EFE5] py-20 text-[#171719] md:py-28 lg:py-36"
    >
      <div
        aria-hidden="true"
        className="film-grain pointer-events-none absolute inset-0 opacity-[0.04]"
      />

      <div className="relative mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        {/* Chapter Header */}
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#171719]/15 pb-6">
          <div className="flex items-center gap-4 text-[13px] tracking-[0.08em] text-[#171719]/75">
            <span className="font-display font-bold text-[#C74335] tabular-nums">03.</span>
            <span className="font-display font-semibold text-[#171719]">
              Interests &amp; Personality
            </span>
            <span aria-hidden="true" className="text-[#171719]/35">
              /
            </span>
            <span className="font-jp tracking-[0.2em] text-[#171719]/70">三章 · 好きなこと</span>
          </div>

          <div className="flex items-center gap-4">
            <span className="font-editorial italic text-base text-[#171719]/65">
              Click any card to personalize
            </span>
            {hasAnyCustom && (
              <button
                type="button"
                onClick={handleResetAll}
                className="inline-flex items-center gap-1.5 text-xs text-[#171719]/60 hover:text-[#C74335] transition-colors"
              >
                <RotateCcw className="h-3 w-3" />
                Reset all
              </button>
            )}
          </div>
        </div>

        {/* Heading */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:mt-16 lg:grid-cols-12 lg:items-end">
          <h2 className="font-display text-balance text-[clamp(2.2rem,4.5vw,3.9rem)] font-bold leading-[1.04] tracking-[-0.03em] text-[#171719] lg:col-span-7">
            Blank pages held for{' '}
            <span className="font-editorial font-normal italic text-[#C74335]">
              real interests.
            </span>
          </h2>
          <p className="text-[15px] leading-relaxed text-[#171719]/74 lg:col-span-5">
            Rather than inventing hobbies or favorite books, these six editorial plates are ready to
            be filled with Pooja’s own passions, curiosities, and inspirations. Edits stay saved in
            this browser.
          </p>
        </div>

        {/* Asymmetric Editorial Grid */}
        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((card, idx) => (
            <motion.button
              key={card.id}
              type="button"
              onClick={() => openEditor(card)}
              data-cursor-label="Edit"
              initial={prefersReduced ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.55,
                delay: prefersReduced ? 0 : idx * 0.05,
                ease: [0.16, 1, 0.3, 1],
              }}
              className={`group flex flex-col justify-between border border-[#171719]/14 bg-[#F4EFE5] p-6 text-left transition-colors duration-250 hover:border-[#171719]/45 hover:bg-[#EBE3D3]/65 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C74335] sm:p-7 ${
                idx === 1 || idx === 4 ? 'lg:translate-y-6' : ''
              }`}
            >
              <div>
                <div className="flex items-start justify-between text-xs text-[#171719]/60 tabular-nums">
                  <span>
                    {card.index}
                    <span className="mx-2 text-[#171719]/30" aria-hidden="true">
                      ·
                    </span>
                    {card.category}
                  </span>
                  <span className="font-jp text-sm tracking-[0.18em] text-[#171719]/75">
                    {card.jpLabel}
                  </span>
                </div>

                {/* Bespoke Japanese editorial graphic plate */}
                <div className="my-7 flex h-36 items-center justify-center border border-[#171719]/10 bg-[#EBE3D3]/45 transition-transform duration-300 ease-out group-hover:scale-[1.02]">
                  <MotifIllustration motif={card.motif} accent={card.accentHex} />
                </div>

                <h3
                  className={`font-editorial text-2xl leading-snug text-[#171719] ${
                    card.isCustomized ? 'font-medium not-italic' : 'italic text-[#171719]/82'
                  }`}
                >
                  {card.title}
                </h3>

                <p className="mt-2.5 text-[14px] leading-relaxed text-[#171719]/72">
                  {card.note}
                </p>
              </div>

              <div className="mt-7 flex items-center justify-between border-t border-[#171719]/12 pt-4 text-xs font-medium text-[#171719]/65 group-hover:text-[#C74335] transition-colors">
                <span>{card.isCustomized ? 'Update note' : 'Add your note'}</span>
                <PencilLine className="h-3.5 w-3.5" strokeWidth={1.6} />
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Inline Personalization Modal */}
      <AnimatePresence>
        {editingCard && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-[#171719]/72 p-4 backdrop-blur-sm"
            onClick={() => setEditingCard(null)}
            role="dialog"
            aria-modal="true"
            aria-label={`Edit ${editingCard.title}`}
          >
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={prefersReduced ? undefined : { opacity: 0, y: 10, scale: 0.98 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md border border-[#171719]/20 bg-[#F4EFE5] p-6 text-[#171719] sm:p-8"
            >
              <div className="flex items-start justify-between border-b border-[#171719]/15 pb-4">
                <div>
                  <span className="font-jp text-xs tracking-[0.2em] text-[#C74335]">
                    {editingCard.jpLabel} · {editingCard.index}
                  </span>
                  <h3 className="mt-1 font-editorial text-2xl text-[#171719]">
                    Personalize note
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setEditingCard(null)}
                  aria-label="Close editor"
                  className="inline-flex h-9 w-9 items-center justify-center text-[#171719]/65 hover:text-[#C74335] transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <form onSubmit={handleSave} className="mt-6 space-y-4">
                <label className="block">
                  <span className="text-xs font-medium text-[#171719]/75">Title</span>
                  <input
                    type="text"
                    value={draftTitle}
                    onChange={(e) => setDraftTitle(e.target.value)}
                    placeholder="e.g. Film Photography or Evening Walks"
                    autoFocus
                    className="mt-1.5 w-full border border-[#171719]/20 bg-white/75 px-3.5 py-2.5 text-sm text-[#171719] placeholder:text-[#171719]/35 focus:border-[#C74335] focus:outline-none"
                  />
                </label>

                <label className="block">
                  <span className="text-xs font-medium text-[#171719]/75">Category (optional)</span>
                  <input
                    type="text"
                    value={draftCategory}
                    onChange={(e) => setDraftCategory(e.target.value)}
                    placeholder="e.g. Creative hobby"
                    className="mt-1.5 w-full border border-[#171719]/20 bg-white/75 px-3.5 py-2.5 text-sm text-[#171719] placeholder:text-[#171719]/35 focus:border-[#C74335] focus:outline-none"
                  />
                </label>

                <label className="block">
                  <span className="text-xs font-medium text-[#171719]/75">Short reflection</span>
                  <textarea
                    rows={3}
                    value={draftNote}
                    onChange={(e) => setDraftNote(e.target.value)}
                    placeholder="Write a sentence or two about why this inspires you."
                    className="mt-1.5 w-full resize-none border border-[#171719]/20 bg-white/75 px-3.5 py-2.5 text-sm text-[#171719] placeholder:text-[#171719]/35 focus:border-[#C74335] focus:outline-none"
                  />
                </label>

                <div className="flex items-center gap-3 pt-2">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 bg-[#171719] px-5 py-2.5 text-xs font-semibold tracking-wide text-[#F4EFE5] hover:bg-[#C74335] transition-colors"
                  >
                    <Check className="h-3.5 w-3.5" />
                    Save note
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditingCard(null)}
                    className="border border-[#171719]/20 px-4 py-2.5 text-xs text-[#171719]/80 hover:border-[#171719]/50 transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
