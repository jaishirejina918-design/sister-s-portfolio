import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { MEDIA_ASSETS, PROFILE } from '../data/journalData';
import { EditorialImage } from './EditorialImage';

const FACTS = [
  { label: 'Full Name', value: PROFILE.fullName },
  { label: 'Title', value: PROFILE.title },
  { label: 'Location', value: PROFILE.location },
  { label: 'Education', value: PROFILE.education },
  { label: 'Concept', value: `${PROFILE.concept} — ${PROFILE.conceptMeaning}` },
];

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ['-4%', '5%']);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#F4EFE5] py-20 text-[#171719] md:py-28 lg:py-36"
    >
      {/* Subtle warm paper grain */}
      <div
        aria-hidden="true"
        className="film-grain pointer-events-none absolute inset-0 opacity-[0.04]"
      />

      <div className="relative mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        {/* Editorial Chapter Header */}
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#171719]/15 pb-6">
          <div className="flex items-center gap-4 text-[13px] tracking-[0.08em] text-[#171719]/75">
            <span className="font-display font-bold text-[#C74335] tabular-nums">01.</span>
            <span className="font-display font-semibold text-[#171719]">About Me</span>
            <span aria-hidden="true" className="text-[#171719]/35">
              /
            </span>
            <span className="font-jp tracking-[0.2em] text-[#171719]/70">一章 · 自己紹介</span>
          </div>
          <span className="font-editorial italic text-base text-[#171719]/65">
            Living &amp; learning in Japan
          </span>
        </div>

        {/* Asymmetric Magazine Spread */}
        <div className="mt-14 grid grid-cols-1 items-start gap-12 lg:mt-20 lg:grid-cols-12 lg:gap-16">
          {/* Left column: Headline & Verbatim Story */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <h2 className="font-display text-balance text-[clamp(2.25rem,4.8vw,4.25rem)] font-bold leading-[1.02] tracking-[-0.03em] text-[#171719]">
              A quiet chapter,{' '}
              <span className="font-editorial font-normal italic text-[#C74335]">
                written slowly.
              </span>
            </h2>

            <div className="mt-10 max-w-[60ch] space-y-6 text-[16px] leading-[1.78] text-[#171719]/88 md:text-[17px]">
              {PROFILE.aboutParagraphs.map((paragraph, index) => (
                <motion.p
                  key={index}
                  initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.65,
                    delay: prefersReduced ? 0 : index * 0.06,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={
                    index === 0
                      ? 'font-editorial text-[23px] leading-[1.45] text-[#171719] md:text-[26px]'
                      : ''
                  }
                >
                  {paragraph}
                </motion.p>
              ))}
            </div>

            {/* Clean hairline profile ledger (no invented data) */}
            <dl className="mt-14 divide-y divide-[#171719]/15 border-y border-[#171719]/15">
              {FACTS.map((fact) => (
                <div
                  key={fact.label}
                  className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-12 sm:items-baseline sm:gap-4"
                >
                  <dt className="text-[12px] font-medium tracking-[0.1em] text-[#171719]/55 sm:col-span-4">
                    {fact.label}
                  </dt>
                  <dd className="text-[15px] font-medium text-[#171719] sm:col-span-8">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </motion.div>

          {/* Right column: Environmental Japanese Architecture Plate (No portrait) */}
          <div className="lg:col-span-5 lg:pt-6">
            <motion.figure
              initial={prefersReduced ? false : { opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
              className="relative"
            >
              {/* Delicate offset geometric frame behind photo */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-3 -top-3 hidden h-full w-full border border-[#B8A078]/60 sm:block"
              />

              <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#EBE3D3]">
                <motion.div
                  style={prefersReduced ? undefined : { y: imageY }}
                  className="h-[110%] w-full -mt-[5%] will-change-transform"
                >
                  <EditorialImage
                    src={MEDIA_ASSETS.aboutShoji}
                    alt="Minimalist Japanese interior with translucent warm ivory shoji paper screen casting diagonal shadows beside a stoneware vase with a slender green branch"
                    fallbackTitle="Shoji Light & Quiet Stillness"
                    fallbackJp="静"
                    className="h-full w-full object-cover"
                  />
                </motion.div>
              </div>

              <figcaption className="mt-5 flex items-start justify-between gap-4 border-t border-[#171719]/15 pt-4">
                <div className="text-[13px] leading-relaxed text-[#171719]/75">
                  <span className="font-medium text-[#171719]">Quiet light through paper screens</span>
                  <span className="mx-2 text-[#171719]/35" aria-hidden="true">
                    ·
                  </span>
                  <span>Everyday stillness in Japan</span>
                </div>
                <span className="font-jp shrink-0 text-xs tracking-[0.18em] text-[#89978A]">
                  光と影
                </span>
              </figcaption>
            </motion.figure>

            {/* Minimal vertical poem / motif note */}
            <div className="mt-10 hidden items-center justify-between border border-[#171719]/12 bg-[#EBE3D3]/60 p-6 sm:flex">
              <div className="max-w-[26ch]">
                <p className="font-editorial italic text-xl leading-snug text-[#171719]">
                  “Every place teaches a quieter way of noticing.”
                </p>
                <p className="mt-2 text-xs text-[#171719]/60">
                  Journal reflection · {PROFILE.concept}
                </p>
              </div>
              <span
                aria-hidden="true"
                className="font-jp inline-flex h-12 w-12 shrink-0 items-center justify-center border border-[#C74335] text-lg text-[#C74335]"
              >
                夢
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
