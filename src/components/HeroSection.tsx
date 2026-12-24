import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { MEDIA_ASSETS, PROFILE } from '../data/journalData';
import { EditorialImage } from './EditorialImage';

function SplitLineReveal({
  text,
  baseDelay = 0,
  className = '',
}: {
  text: string;
  baseDelay?: number;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <span className={className}>{text}</span>;
  }

  return (
    <span className={`inline-block overflow-hidden pb-[0.05em] pr-[0.02em] align-bottom ${className}`} aria-label={text}>
      {text.split('').map((char, index) => (
        <motion.span
          key={`${char}-${index}`}
          aria-hidden="true"
          initial={{ y: '108%', opacity: 0 }}
          animate={{ y: '0%', opacity: 1 }}
          transition={{
            duration: 0.72,
            delay: baseDelay + index * 0.048,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="inline-block will-change-transform"
        >
          {char === ' ' ? '\u00A0' : char}
        </motion.span>
      ))}
    </span>
  );
}

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.03, 1.1]);
  const copyY = useTransform(scrollYProgress, [0, 1], ['0%', '10%']);
  const plateY = useTransform(scrollYProgress, [0, 1], ['0%', '-14%']);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-[#171719] pt-24 pb-10 text-[#F4EFE5] md:pt-28 md:pb-12"
    >
      {/* Parallax Cinematic Backdrop */}
      <motion.div
        style={prefersReduced ? undefined : { y: bgY, scale: bgScale }}
        initial={prefersReduced ? false : { opacity: 0.15, scale: 1.09 }}
        animate={{ opacity: 1, scale: 1.03 }}
        transition={{ duration: 1.35, ease: [0.16, 1, 0.3, 1] }}
        className="absolute inset-0 z-0 will-change-transform"
      >
        <EditorialImage
          src={MEDIA_ASSETS.heroTwilight}
          alt="Serene Japanese hillside town at dusk twilight overlooking misty mountains and a softly glowing vermilion torii gate"
          loading="eager"
          decoding="sync"
          fallbackTitle="YUME — Twilight in Japan"
          fallbackJp="夢"
          className="h-full w-full object-cover object-center"
        />
      </motion.div>

      {/* Measured contrast scrims ensuring >= 4.5:1 text legibility */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-t from-[#171719] via-[#171719]/42 to-[#171719]/68"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-r from-[#171719]/82 via-[#171719]/35 to-transparent"
      />
      {/* Subtle analog film grain */}
      <div
        aria-hidden="true"
        className="film-grain pointer-events-none absolute inset-0 z-[2] opacity-[0.075] mix-blend-overlay"
      />

      {/* Top quiet editorial line */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] items-start justify-between px-6 md:px-10 lg:px-14">
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-center gap-3 text-[13px] text-[#F4EFE5]/85"
        >
          <span className="inline-block h-px w-7 bg-[#C74335]" aria-hidden="true" />
          <span className="font-jp tracking-[0.22em] text-[#F4EFE5]">{PROFILE.japaneseSubtitle}</span>
          <span className="text-[#F4EFE5]/45" aria-hidden="true">·</span>
          <span className="font-editorial italic text-base tracking-wide text-[#F4EFE5]/85">
            {PROFILE.japaneseSubtitleMeaning}
          </span>
        </motion.div>

        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="hidden sm:flex flex-col items-end gap-1 text-right text-xs tracking-[0.1em] text-[#F4EFE5]/70"
        >
          <span>{PROFILE.concept}</span>
          <span className="text-[#B8A078]">{PROFILE.location} · First Year</span>
        </motion.div>
      </div>

      {/* Main focal display composition */}
      <motion.div
        style={prefersReduced ? undefined : { y: copyY }}
        className="relative z-10 mx-auto my-auto grid w-full max-w-[1440px] grid-cols-1 items-end gap-10 px-6 py-10 lg:grid-cols-12 md:px-10 lg:px-14"
      >
        <div className="lg:col-span-9">
          <h1 className="font-display font-extrabold leading-[0.89] tracking-[-0.04em] text-[#F4EFE5] text-[clamp(3.35rem,11.8vw,9.75rem)]">
            <span className="block">
              <SplitLineReveal text={PROFILE.firstName} baseDelay={0.12} />
            </span>
            <span className="block">
              <SplitLineReveal text="SANJYAL" baseDelay={0.34} />
              <motion.span
                initial={prefersReduced ? false : { scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.72, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="inline-block text-[#C74335]"
              >
                .
              </motion.span>
            </span>
          </h1>

          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.76, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="mt-7 max-w-xl md:mt-9"
          >
            <p className="font-editorial italic text-[clamp(1.65rem,3.2vw,2.5rem)] leading-[1.15] text-[#F4EFE5]">
              “{PROFILE.tagline}”
            </p>
            <p className="mt-3 text-[15px] leading-relaxed text-[#F4EFE5]/80 md:text-base">
              {PROFILE.supportingText}
            </p>
          </motion.div>
        </div>

        {/* Layered floating YUME editorial stamp card */}
        <motion.div
          style={prefersReduced ? undefined : { y: plateY }}
          initial={prefersReduced ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.88, duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="hidden lg:col-span-3 lg:flex lg:justify-end"
        >
          <div className="relative w-56 border border-[#F4EFE5]/20 bg-[#171719]/68 p-5 backdrop-blur-sm">
            <div className="flex items-start justify-between">
              <span className="font-jp text-5xl leading-none text-[#F4EFE5]">夢</span>
              <span className="font-jp border border-[#C74335] px-1.5 py-0.5 text-[11px] text-[#C74335]">
                序章
              </span>
            </div>
            <div className="mt-5 h-px w-full bg-[#B8A078]/35" />
            <div className="mt-3 flex items-baseline justify-between text-xs tracking-wide">
              <span className="font-display font-semibold tracking-[0.14em] text-[#F4EFE5]">
                YUME
              </span>
              <span className="font-editorial italic text-sm text-[#B8A078]">
                meaning dream
              </span>
            </div>
            <p className="mt-3 text-[12px] leading-relaxed text-[#F4EFE5]/70">
              A digital journal of student life, quiet places, and new beginnings in Japan.
            </p>
          </div>
        </motion.div>
      </motion.div>

      {/* Bottom scroll indicator & subtle metadata strip */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] items-end justify-between px-6 md:px-10 lg:px-14">
        <motion.a
          href="#about"
          initial={prefersReduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.0, duration: 0.6 }}
          className="group inline-flex items-center gap-3 py-2 text-[12px] tracking-[0.14em] text-[#F4EFE5]/80 hover:text-[#F4EFE5] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C74335]"
        >
          <span className="relative flex h-9 w-9 items-center justify-center border border-[#F4EFE5]/30 group-hover:border-[#C74335] transition-colors">
            <motion.span
              animate={prefersReduced ? undefined : { y: [0, 3, 0] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            >
              <ArrowDown className="h-3.5 w-3.5 text-[#C74335]" strokeWidth={1.75} />
            </motion.span>
          </span>
          <span>Scroll to read</span>
        </motion.a>

        <div className="flex items-center gap-3 text-[12px] text-[#F4EFE5]/65">
          <span>{PROFILE.title}</span>
          <span aria-hidden="true">·</span>
          <span>{PROFILE.location}</span>
          <span className="hidden sm:inline" aria-hidden="true">
            ·
          </span>
          <span className="hidden sm:inline">{PROFILE.education}</span>
        </div>
      </div>
    </section>
  );
}
