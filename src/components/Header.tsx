import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { PROFILE } from '../data/journalData';

const NAV_ITEMS = [
  { label: 'About', href: '#about', jp: '一' },
  { label: 'Education', href: '#education', jp: '二' },
  { label: 'Interests', href: '#interests', jp: '三' },
  { label: 'Journal', href: '#journal', jp: '四' },
  { label: 'Contact', href: '#contact', jp: '五' },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 56);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
          scrolled
            ? 'bg-[#171719]/92 backdrop-blur-md border-b border-[#F4EFE5]/12'
            : 'bg-gradient-to-b from-[#171719]/70 to-transparent'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-8 px-6 md:h-[72px] md:px-10 lg:px-14">
          {/* Zone 1: Single-line brand wordmark */}
          <a
            href="#home"
            className="font-display text-sm font-bold tracking-[0.14em] text-[#F4EFE5] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C74335] focus-visible:ring-offset-4 focus-visible:ring-offset-[#171719]"
          >
            {PROFILE.fullName.toUpperCase()}.
          </a>

          {/* Zone 2: Concise single-line navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 lg:gap-9 text-[13px] font-medium tracking-[0.04em] text-[#F4EFE5]/82"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="editorial-link py-1 text-[#F4EFE5]/82 hover:text-[#F4EFE5] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:text-[#F4EFE5]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Single primary action */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href={`mailto:${PROFILE.email}`}
              data-cursor-label="Email"
              className="hidden md:inline-flex items-center justify-center px-5 py-2 text-[12px] font-semibold tracking-[0.06em] text-[#F4EFE5] bg-[#C74335] hover:bg-[#A93428] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4EFE5]"
            >
              Say hello
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className="inline-flex h-11 w-11 items-center justify-center text-[#F4EFE5] hover:text-[#C74335] transition-colors md:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C74335]"
            >
              <Menu className="h-5 w-5" strokeWidth={1.6} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile full-screen editorial drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
            className="fixed inset-0 z-[70] flex flex-col justify-between bg-[#171719] px-6 py-6 text-[#F4EFE5] md:hidden"
          >
            <div className="flex items-center justify-between border-b border-[#F4EFE5]/15 pb-4">
              <span className="font-display text-sm font-bold tracking-[0.14em]">
                {PROFILE.fullName.toUpperCase()}.
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex h-11 w-11 items-center justify-center text-[#F4EFE5] hover:text-[#C74335] transition-colors"
              >
                <X className="h-6 w-6" strokeWidth={1.6} />
              </button>
            </div>

            <nav aria-label="Mobile navigation" className="my-auto flex flex-col gap-5 py-8">
              {NAV_ITEMS.map((item, idx) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.04 * idx, duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="group flex items-baseline gap-4 border-b border-[#F4EFE5]/10 pb-3"
                >
                  <span className="font-jp text-sm text-[#C74335]">{item.jp}</span>
                  <span className="font-editorial text-4xl font-normal tracking-tight text-[#F4EFE5] group-hover:italic transition-all">
                    {item.label}
                  </span>
                </motion.a>
              ))}
            </nav>

            <div className="flex flex-col gap-3 border-t border-[#F4EFE5]/15 pt-5">
              <div className="flex items-center justify-between text-xs text-[#F4EFE5]/60">
                <span className="font-jp tracking-widest">夢 · YUME</span>
                <span>{PROFILE.location}</span>
              </div>
              <a
                href={`mailto:${PROFILE.email}`}
                onClick={() => setMobileOpen(false)}
                className="inline-flex min-h-[48px] items-center justify-center bg-[#C74335] px-5 py-3 text-sm font-semibold tracking-wide text-[#F4EFE5] hover:bg-[#A93428] transition-colors"
              >
                {PROFILE.email}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
