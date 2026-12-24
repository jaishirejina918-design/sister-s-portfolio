import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import {
  GALLERY_PLATES,
  type GalleryCategory,
  type GalleryPlate,
} from '../data/journalData';
import { EditorialImage } from './EditorialImage';

const CATEGORIES: GalleryCategory[] = [
  'All',
  'Streets',
  'Architecture',
  'Seasons',
  'Travel',
  'Moments',
];

export function GallerySection() {
  const prefersReduced = useReducedMotion();
  const [selectedCategory, setSelectedCategory] = useState<GalleryCategory>('All');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const visiblePlates = useMemo(() => {
    if (selectedCategory === 'All') return GALLERY_PLATES;
    return GALLERY_PLATES.filter((plate) => plate.category === selectedCategory);
  }, [selectedCategory]);

  const activePlate: GalleryPlate | null =
    activeIndex !== null ? visiblePlates[activeIndex] ?? null : null;

  useEffect(() => {
    if (activeIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveIndex(null);
      } else if (event.key === 'ArrowRight') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % visiblePlates.length,
        );
      } else if (event.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + visiblePlates.length) % visiblePlates.length,
        );
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeIndex, visiblePlates.length]);

  const handleCategoryChange = (category: GalleryCategory) => {
    setSelectedCategory(category);
    setActiveIndex(null);
  };

  return (
    <section
      id="journal"
      className="relative overflow-hidden bg-[#171719] py-20 text-[#F4EFE5] md:py-28 lg:py-36"
    >
      <div
        aria-hidden="true"
        className="film-grain pointer-events-none absolute inset-0 opacity-[0.055]"
      />

      <div className="relative mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        {/* Chapter Header */}
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#F4EFE5]/15 pb-6">
          <div className="flex items-center gap-4 text-[13px] tracking-[0.08em] text-[#F4EFE5]/75">
            <span className="font-display font-bold text-[#C74335] tabular-nums">04.</span>
            <span className="font-display font-semibold text-[#F4EFE5]">
              Gallery / Visual Journal
            </span>
            <span aria-hidden="true" className="text-[#F4EFE5]/35">
              /
            </span>
            <span className="font-jp tracking-[0.2em] text-[#F4EFE5]/65">四章 · 情景の記録</span>
          </div>
          <span className="font-editorial italic text-base text-[#B8A078]">
            {visiblePlates.length} {visiblePlates.length === 1 ? 'frame' : 'frames'}
          </span>
        </div>

        {/* Heading & Filter Bar */}
        <div className="mt-12 flex flex-col gap-8 lg:mt-16 lg:flex-row lg:items-end lg:justify-between">
          <h2 className="max-w-2xl font-display text-balance text-[clamp(2.25rem,4.6vw,4rem)] font-bold leading-[1.03] tracking-[-0.03em] text-[#F4EFE5]">
            Light, streets &amp;{' '}
            <span className="font-editorial font-normal italic text-[#C74335]">
              quiet seasons.
            </span>
          </h2>

          {/* Functional Segmented Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter visual journal by category"
            className="flex flex-wrap items-center gap-1 border-b border-[#F4EFE5]/15 pb-1"
          >
            {CATEGORIES.map((category) => {
              const isSelected = category === selectedCategory;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleCategoryChange(category)}
                  className={`relative px-3.5 py-2 text-[13px] font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C74335] ${
                    isSelected ? 'text-[#F4EFE5]' : 'text-[#F4EFE5]/55 hover:text-[#F4EFE5]/88'
                  }`}
                >
                  {category}
                  {isSelected && (
                    <motion.span
                      layoutId="journalFilterUnderline"
                      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute inset-x-0 -bottom-[5px] h-[2px] bg-[#C74335]"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Editorial Photo Grid */}
        <div className="mt-12 grid grid-cols-1 gap-7 md:mt-16 md:grid-cols-12 md:gap-8">
          <AnimatePresence mode="popLayout">
            {visiblePlates.map((plate, index) => (
              <motion.figure
                key={plate.id}
                layout
                initial={prefersReduced ? false : { opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0, scale: 0.97 }}
                transition={{
                  duration: 0.45,
                  delay: prefersReduced ? 0 : index * 0.04,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`group flex flex-col ${
                  selectedCategory === 'All' ? plate.gridSpanClass : 'md:col-span-6'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  data-cursor-label="View"
                  className="relative block w-full overflow-hidden bg-[#1F1F22] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C74335]"
                >
                  <div className={`w-full overflow-hidden ${plate.aspectClass} ${selectedCategory === 'All' && plate.id === 'kyoto-rain' ? 'md:h-full md:aspect-auto md:min-h-[540px]' : ''}`}>
                    <EditorialImage
                      src={plate.image}
                      alt={plate.alt}
                      fallbackTitle={plate.title}
                      fallbackJp={plate.japanese}
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045]"
                    />
                  </div>
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#171719]/55 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  />
                </button>

                <figcaption className="mt-4 flex items-baseline justify-between gap-4 border-t border-[#F4EFE5]/12 pt-3">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 text-xs text-[#F4EFE5]/55 tabular-nums">
                      <span className="text-[#C74335]">{plate.index}</span>
                      <span aria-hidden="true">·</span>
                      <span>{plate.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="truncate">{plate.locationLabel}</span>
                    </div>
                    <h3 className="mt-1 font-editorial text-xl text-[#F4EFE5] group-hover:text-[#B8A078] transition-colors">
                      {plate.title}
                    </h3>
                  </div>
                  <span className="font-jp shrink-0 text-xs tracking-[0.18em] text-[#89978A]">
                    {plate.japanese}
                  </span>
                </figcaption>
              </motion.figure>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      <AnimatePresence>
        {activePlate && activeIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            role="dialog"
            aria-modal="true"
            aria-label={activePlate.title}
            onClick={() => setActiveIndex(null)}
            className="fixed inset-0 z-[85] flex flex-col justify-between bg-[#171719]/96 p-5 backdrop-blur-md sm:p-8 lg:p-10"
          >
            {/* Top bar */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="flex items-center justify-between border-b border-[#F4EFE5]/12 pb-4"
            >
              <div className="flex items-center gap-3 text-xs tracking-[0.1em] text-[#F4EFE5]/70 tabular-nums">
                <span className="text-[#C74335]">{activePlate.index}</span>
                <span aria-hidden="true">/</span>
                <span>{String(visiblePlates.length).padStart(2, '0')}</span>
                <span aria-hidden="true">·</span>
                <span>{activePlate.category}</span>
              </div>

              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="Close lightbox"
                className="inline-flex h-10 w-10 items-center justify-center border border-[#F4EFE5]/20 text-[#F4EFE5] hover:border-[#C74335] hover:text-[#C74335] transition-colors"
              >
                <X className="h-5 w-5" strokeWidth={1.6} />
              </button>
            </div>

            {/* Image viewport */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative my-auto flex flex-1 items-center justify-center py-6 min-h-0"
            >
              {visiblePlates.length > 1 && (
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex(
                      (activeIndex - 1 + visiblePlates.length) % visiblePlates.length,
                    )
                  }
                  aria-label="Previous photograph"
                  className="absolute left-0 z-10 inline-flex h-11 w-11 items-center justify-center border border-[#F4EFE5]/20 bg-[#171719]/80 text-[#F4EFE5] hover:border-[#C74335] hover:text-[#C74335] transition-colors sm:left-2"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
              )}

              <motion.div
                key={activePlate.id}
                initial={prefersReduced ? false : { opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="flex max-h-[68vh] w-full max-w-5xl items-center justify-center px-10 sm:px-16"
              >
                <EditorialImage
                  src={activePlate.image}
                  alt={activePlate.alt}
                  fallbackTitle={activePlate.title}
                  fallbackJp={activePlate.japanese}
                  className="max-h-[68vh] w-auto max-w-full object-contain"
                />
              </motion.div>

              {visiblePlates.length > 1 && (
                <button
                  type="button"
                  onClick={() => setActiveIndex((activeIndex + 1) % visiblePlates.length)}
                  aria-label="Next photograph"
                  className="absolute right-0 z-10 inline-flex h-11 w-11 items-center justify-center border border-[#F4EFE5]/20 bg-[#171719]/80 text-[#F4EFE5] hover:border-[#C74335] hover:text-[#C74335] transition-colors sm:right-2"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              )}
            </div>

            {/* Bottom caption */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="flex flex-col gap-2 border-t border-[#F4EFE5]/12 pt-4 sm:flex-row sm:items-end sm:justify-between"
            >
              <div>
                <h3 className="font-editorial text-2xl text-[#F4EFE5] sm:text-3xl">
                  {activePlate.title}
                </h3>
                <p className="mt-1 max-w-2xl text-sm text-[#F4EFE5]/72">
                  {activePlate.moodNote}
                </p>
              </div>
              <div className="flex items-center gap-3 text-xs text-[#B8A078]">
                <span className="font-jp tracking-[0.2em]">{activePlate.japanese}</span>
                <span aria-hidden="true">·</span>
                <span>{activePlate.locationLabel}</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
