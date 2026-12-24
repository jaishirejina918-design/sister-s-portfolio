import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Check, PencilLine, RotateCcw, X } from 'lucide-react';
import {
  DEFAULT_EDUCATION_DETAILS,
  type EducationDetails,
  TIMELINE_CHAPTERS,
} from '../data/journalData';

const STORAGE_KEY = 'yume_pooja_education_details_v1';

export function EducationSection() {
  const prefersReduced = useReducedMotion();
  const [activeId, setActiveId] = useState<string>(TIMELINE_CHAPTERS[1].id);
  const [details, setDetails] = useState<EducationDetails>(DEFAULT_EDUCATION_DETAILS);
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState<EducationDetails>(DEFAULT_EDUCATION_DETAILS);
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored) as Partial<EducationDetails>;
        const next: EducationDetails = {
          collegeName: typeof parsed.collegeName === 'string' ? parsed.collegeName : '',
          courseName: typeof parsed.courseName === 'string' ? parsed.courseName : '',
          academicFocus: typeof parsed.academicFocus === 'string' ? parsed.academicFocus : '',
        };
        setDetails(next);
        setDraft(next);
      }
    } catch {
      // Ignore storage access errors in restricted frames
    }
  }, []);

  const persistDetails = (next: EducationDetails) => {
    setDetails(next);
    setDraft(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage errors
    }
  };

  const handleSave = (event: React.FormEvent) => {
    event.preventDefault();
    persistDetails({
      collegeName: draft.collegeName.trim(),
      courseName: draft.courseName.trim(),
      academicFocus: draft.academicFocus.trim(),
    });
    setIsEditing(false);
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 2400);
  };

  const handleReset = () => {
    persistDetails(DEFAULT_EDUCATION_DETAILS);
    setIsEditing(false);
  };

  const activeChapter =
    TIMELINE_CHAPTERS.find((chapter) => chapter.id === activeId) ?? TIMELINE_CHAPTERS[0];

  const hasCustomDetails = Boolean(
    details.collegeName || details.courseName || details.academicFocus,
  );

  return (
    <section
      id="education"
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
            <span className="font-display font-bold text-[#C74335] tabular-nums">02.</span>
            <span className="font-display font-semibold text-[#F4EFE5]">Education</span>
            <span aria-hidden="true" className="text-[#F4EFE5]/35">
              /
            </span>
            <span className="font-jp tracking-[0.2em] text-[#F4EFE5]/65">二章 · 学びの歩み</span>
          </div>
          <span className="font-editorial italic text-base text-[#B8A078]">
            First-year college student · Japan
          </span>
        </div>

        {/* Section Heading */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:mt-16 lg:grid-cols-12 lg:items-end">
          <h2 className="font-display text-balance text-[clamp(2.25rem,4.6vw,4rem)] font-bold leading-[1.03] tracking-[-0.03em] text-[#F4EFE5] lg:col-span-8">
            Where the journey is{' '}
            <span className="font-editorial font-normal italic text-[#B8A078]">
              taking shape.
            </span>
          </h2>
          <p className="text-[15px] leading-relaxed text-[#F4EFE5]/72 lg:col-span-4 lg:text-right">
            Select a chapter below to explore each stage of the academic timeline. College and
            course fields remain blank until supplied.
          </p>
        </div>

        {/* Interactive Split Timeline */}
        <div className="mt-14 grid grid-cols-1 gap-10 lg:mt-16 lg:grid-cols-12 lg:gap-14">
          {/* Left: Vertical Chapter Selector Rail */}
          <div className="relative lg:col-span-5">
            {/* Subtle connecting vertical hairline */}
            <div
              aria-hidden="true"
              className="absolute bottom-6 left-[18px] top-6 hidden w-px bg-[#F4EFE5]/15 sm:block"
            />

            <div className="flex flex-col gap-3">
              {TIMELINE_CHAPTERS.map((chapter) => {
                const isActive = chapter.id === activeId;
                return (
                  <button
                    key={chapter.id}
                    type="button"
                    onClick={() => {
                      setActiveId(chapter.id);
                      setIsEditing(false);
                    }}
                    aria-pressed={isActive}
                    className={`group relative flex w-full items-start gap-5 border px-5 py-6 text-left transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C74335] ${
                      isActive
                        ? 'border-[#C74335]/70 bg-[#1F1F22]'
                        : 'border-[#F4EFE5]/10 bg-transparent hover:border-[#F4EFE5]/28 hover:bg-[#1F1F22]/60'
                    }`}
                  >
                    <span
                      className={`relative z-10 flex h-9 w-9 shrink-0 items-center justify-center border font-jp text-sm transition-colors duration-200 ${
                        isActive
                          ? 'border-[#C74335] bg-[#C74335] text-[#F4EFE5]'
                          : 'border-[#F4EFE5]/25 bg-[#171719] text-[#F4EFE5]/70 group-hover:border-[#B8A078]'
                      }`}
                    >
                      {chapter.jpNumeral}
                    </span>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 text-xs text-[#B8A078] tabular-nums">
                        <span>{chapter.numeral}</span>
                        <span aria-hidden="true">·</span>
                        <span>{chapter.periodLabel}</span>
                      </div>
                      <h3 className="mt-1.5 font-display text-lg font-semibold leading-snug text-[#F4EFE5]">
                        {chapter.title}
                      </h3>
                      <p className="mt-1 text-[13px] text-[#F4EFE5]/60">{chapter.subtitle}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Active Chapter Editorial Folio */}
          <div className="lg:col-span-7">
            <div className="min-h-[380px] border border-[#F4EFE5]/15 bg-[#1F1F22] p-7 sm:p-10">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeChapter.id}
                  initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? undefined : { opacity: 0, y: -10 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#F4EFE5]/12 pb-5">
                    <div className="flex items-center gap-3 text-xs tracking-[0.12em] text-[#B8A078] tabular-nums">
                      <span>Chapter {activeChapter.numeral}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-jp tracking-[0.2em]">{activeChapter.jpNumeral}章</span>
                    </div>

                    {activeChapter.editable && !isEditing && (
                      <div className="flex items-center gap-3">
                        {savedNotice && (
                          <span className="inline-flex items-center gap-1 text-xs text-[#89978A]">
                            <Check className="h-3.5 w-3.5" />
                            Saved locally
                          </span>
                        )}
                        <button
                          type="button"
                          onClick={() => setIsEditing(true)}
                          data-cursor-label="Edit"
                          className="inline-flex items-center gap-2 border border-[#F4EFE5]/25 px-3.5 py-1.5 text-xs font-medium text-[#F4EFE5] hover:border-[#C74335] hover:text-[#C74335] transition-colors whitespace-nowrap shrink-0"
                        >
                          <PencilLine className="h-3.5 w-3.5" strokeWidth={1.6} />
                          Edit placeholders
                        </button>
                      </div>
                    )}
                  </div>

                  <h3 className="mt-7 font-editorial text-3xl leading-tight text-[#F4EFE5] sm:text-4xl">
                    {activeChapter.title}
                  </h3>

                  <p className="mt-4 max-w-[60ch] text-[15px] leading-[1.75] text-[#F4EFE5]/78 md:text-base">
                    {activeChapter.description}
                  </p>

                  {/* Editable College / Course Placeholder Panel */}
                  {activeChapter.editable && (
                    <div className="mt-8 border-t border-[#F4EFE5]/12 pt-6">
                      {!isEditing ? (
                        <dl className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                          <div>
                            <dt className="text-xs tracking-[0.08em] text-[#F4EFE5]/50">
                              College / University
                            </dt>
                            <dd
                              className={`mt-1.5 text-[15px] ${
                                details.collegeName
                                  ? 'font-medium text-[#F4EFE5]'
                                  : 'font-editorial italic text-lg text-[#B8A078]/85'
                              }`}
                            >
                              {details.collegeName || 'To be added'}
                            </dd>
                          </div>

                          <div>
                            <dt className="text-xs tracking-[0.08em] text-[#F4EFE5]/50">
                              Course / Program
                            </dt>
                            <dd
                              className={`mt-1.5 text-[15px] ${
                                details.courseName
                                  ? 'font-medium text-[#F4EFE5]'
                                  : 'font-editorial italic text-lg text-[#B8A078]/85'
                              }`}
                            >
                              {details.courseName || 'To be added'}
                            </dd>
                          </div>

                          <div className="sm:col-span-2">
                            <dt className="text-xs tracking-[0.08em] text-[#F4EFE5]/50">
                              Academic Note
                            </dt>
                            <dd
                              className={`mt-1.5 text-[15px] leading-relaxed ${
                                details.academicFocus
                                  ? 'text-[#F4EFE5]/88'
                                  : 'font-editorial italic text-lg text-[#B8A078]/85'
                              }`}
                            >
                              {details.academicFocus ||
                                'Optional reflection on current studies — editable anytime.'}
                            </dd>
                          </div>
                        </dl>
                      ) : (
                        <form onSubmit={handleSave} className="space-y-4">
                          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <label className="block">
                              <span className="text-xs text-[#F4EFE5]/70">College / University</span>
                              <input
                                type="text"
                                value={draft.collegeName}
                                onChange={(e) =>
                                  setDraft((prev) => ({ ...prev, collegeName: e.target.value }))
                                }
                                placeholder="Enter college name"
                                className="mt-1.5 w-full border border-[#F4EFE5]/20 bg-[#171719] px-3.5 py-2.5 text-sm text-[#F4EFE5] placeholder:text-[#F4EFE5]/35 focus:border-[#C74335] focus:outline-none"
                              />
                            </label>

                            <label className="block">
                              <span className="text-xs text-[#F4EFE5]/70">Course / Program</span>
                              <input
                                type="text"
                                value={draft.courseName}
                                onChange={(e) =>
                                  setDraft((prev) => ({ ...prev, courseName: e.target.value }))
                                }
                                placeholder="Enter course or major"
                                className="mt-1.5 w-full border border-[#F4EFE5]/20 bg-[#171719] px-3.5 py-2.5 text-sm text-[#F4EFE5] placeholder:text-[#F4EFE5]/35 focus:border-[#C74335] focus:outline-none"
                              />
                            </label>
                          </div>

                          <label className="block">
                            <span className="text-xs text-[#F4EFE5]/70">Academic Note</span>
                            <textarea
                              rows={2}
                              value={draft.academicFocus}
                              onChange={(e) =>
                                setDraft((prev) => ({ ...prev, academicFocus: e.target.value }))
                              }
                              placeholder="Optional note about your first year"
                              className="mt-1.5 w-full resize-none border border-[#F4EFE5]/20 bg-[#171719] px-3.5 py-2.5 text-sm text-[#F4EFE5] placeholder:text-[#F4EFE5]/35 focus:border-[#C74335] focus:outline-none"
                            />
                          </label>

                          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                            <div className="flex items-center gap-3">
                              <button
                                type="submit"
                                className="inline-flex items-center gap-2 bg-[#C74335] px-5 py-2 text-xs font-semibold text-[#F4EFE5] hover:bg-[#A93428] transition-colors whitespace-nowrap"
                              >
                                <Check className="h-3.5 w-3.5" />
                                Save locally
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  setDraft(details);
                                  setIsEditing(false);
                                }}
                                className="inline-flex items-center gap-1.5 border border-[#F4EFE5]/20 px-4 py-2 text-xs text-[#F4EFE5]/80 hover:border-[#F4EFE5]/45 transition-colors whitespace-nowrap"
                              >
                                <X className="h-3.5 w-3.5" />
                                Cancel
                              </button>
                            </div>

                            {hasCustomDetails && (
                              <button
                                type="button"
                                onClick={handleReset}
                                className="inline-flex items-center gap-1.5 text-xs text-[#F4EFE5]/55 hover:text-[#C74335] transition-colors"
                              >
                                <RotateCcw className="h-3 w-3" />
                                Reset blanks
                              </button>
                            )}
                          </div>
                        </form>
                      )}
                    </div>
                  )}

                  {/* Clean editorial notes for non-editable chapters */}
                  {!activeChapter.editable && (
                    <ul className="mt-8 space-y-3 border-t border-[#F4EFE5]/12 pt-6">
                      {activeChapter.highlights.map((item, idx) => (
                        <li
                          key={item}
                          className="flex items-baseline gap-4 text-[15px] text-[#F4EFE5]/82"
                        >
                          <span className="font-display text-xs text-[#C74335] tabular-nums">
                            0{idx + 1}
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
