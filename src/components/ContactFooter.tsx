import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUp, ArrowUpRight, Check, Copy } from 'lucide-react';
import { PROFILE } from '../data/journalData';

export function ContactFooter() {
  const prefersReduced = useReducedMotion();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback: focus/select isn't needed if clipboard is unavailable
      setCopied(false);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
  };

  return (
    <>
      <section
        id="contact"
        className="relative overflow-hidden bg-[#F4EFE5] py-24 text-[#171719] md:py-32 lg:py-40"
      >
        <div
          aria-hidden="true"
          className="film-grain pointer-events-none absolute inset-0 opacity-[0.04]"
        />

        <div className="relative mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#171719]/15 pb-6">
            <div className="flex items-center gap-4 text-[13px] tracking-[0.08em] text-[#171719]/75">
              <span className="font-display font-bold text-[#C74335] tabular-nums">05.</span>
              <span className="font-display font-semibold text-[#171719]">Contact</span>
              <span aria-hidden="true" className="text-[#171719]/35">
                /
              </span>
              <span className="font-jp tracking-[0.2em] text-[#171719]/70">五章 · 次の一歩</span>
            </div>
            <span className="font-editorial italic text-base text-[#171719]/65">
              {PROFILE.location} · Open to thoughtful notes
            </span>
          </div>

          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="mt-16 grid grid-cols-1 gap-12 lg:mt-20 lg:grid-cols-12 lg:items-end"
          >
            <div className="lg:col-span-8">
              <h2 className="font-display text-balance text-[clamp(2.6rem,6.4vw,5.75rem)] font-extrabold leading-[0.95] tracking-[-0.035em] text-[#171719]">
                Every story has a{' '}
                <span className="font-editorial font-normal italic text-[#C74335]">
                  next chapter.
                </span>
              </h2>

              <p className="mt-7 max-w-xl text-[16px] leading-[1.7] text-[#171719]/76">
                Whether you want to connect, share a kind word, or simply say hello, feel free to
                write anytime.
              </p>

              {/* Email Action Row */}
              <div className="mt-10 flex flex-wrap items-center gap-4">
                <a
                  href={`mailto:${PROFILE.email}`}
                  data-cursor-label="Write"
                  className="group inline-flex min-h-[52px] items-center gap-3 bg-[#171719] px-7 py-3.5 text-[15px] font-medium text-[#F4EFE5] hover:bg-[#C74335] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C74335] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F4EFE5]"
                >
                  <span>{PROFILE.email}</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    strokeWidth={1.75}
                  />
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex min-h-[52px] items-center gap-2 border border-[#171719]/25 px-5 py-3.5 text-[13px] font-medium text-[#171719] hover:border-[#C74335] hover:text-[#C74335] transition-colors whitespace-nowrap"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-[#89978A]" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" strokeWidth={1.6} />
                      Copy email
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Quiet YUME closing stamp */}
            <div className="lg:col-span-4 lg:flex lg:justify-end">
              <div className="inline-flex flex-col items-start border border-[#171719]/15 bg-[#EBE3D3]/65 p-7 sm:min-w-[260px]">
                <span className="font-jp text-5xl leading-none text-[#171719]">夢</span>
                <div className="mt-5 h-px w-full bg-[#171719]/15" />
                <p className="mt-3 font-display text-xs font-semibold tracking-[0.16em] text-[#171719]">
                  {PROFILE.concept}
                </p>
                <p className="mt-1 font-editorial italic text-base text-[#171719]/70">
                  {PROFILE.tagline}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Editorial Footer */}
      <footer className="border-t border-[#F4EFE5]/12 bg-[#171719] text-[#F4EFE5]">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-8 px-6 py-12 md:flex-row md:items-center md:justify-between md:px-10 lg:px-14">
          <div className="flex flex-col gap-1">
            <span className="font-display text-sm font-bold tracking-[0.16em] text-[#F4EFE5]">
              {PROFILE.fullName.toUpperCase()}.
            </span>
            <span className="text-xs text-[#F4EFE5]/55">
              {PROFILE.concept} · {PROFILE.title} in {PROFILE.location}
            </span>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-6 text-xs tracking-[0.06em] text-[#F4EFE5]/65"
          >
            <a href="#about" className="hover:text-[#F4EFE5] transition-colors">
              About
            </a>
            <a href="#education" className="hover:text-[#F4EFE5] transition-colors">
              Education
            </a>
            <a href="#interests" className="hover:text-[#F4EFE5] transition-colors">
              Interests
            </a>
            <a href="#journal" className="hover:text-[#F4EFE5] transition-colors">
              Journal
            </a>
          </nav>

          <div className="flex items-center justify-between gap-6 md:justify-end">
            <span className="text-xs text-[#F4EFE5]/45">© 2026 {PROFILE.fullName}</span>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="group inline-flex items-center gap-2 border border-[#F4EFE5]/22 px-4 py-2 text-xs font-medium text-[#F4EFE5]/85 hover:border-[#C74335] hover:text-[#C74335] transition-colors whitespace-nowrap"
            >
              <span>Back to top</span>
              <ArrowUp
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5"
                strokeWidth={1.75}
              />
            </button>
          </div>
        </div>
      </footer>
    </>
  );
}
