import { Award, GraduationCap, HeartHandshake, Quote } from 'lucide-react';
import type { Language, TranslationContent } from '../data/translations';
import { BlurMaskReveal, LangTextTransition } from './MotionPrimitives';

interface EducatorCardProps {
  lang: Language;
  t: TranslationContent;
}

export function EducatorCard({ lang, t }: EducatorCardProps) {
  const badgeIcons = [GraduationCap, Award, HeartHandshake];

  return (
    <section id="educator" className="cv-section scroll-mt-24 px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
      <div className="mx-auto max-w-6xl xl:max-w-[1240px]">
        <BlurMaskReveal>
          <div className="overflow-hidden rounded-[32px] border border-black/6 bg-[#163A6D] p-6 text-white sm:p-9 lg:p-12">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
              {/* Stationery / Brand Illustration Spotlight */}
              <div className="relative mx-auto flex w-full max-w-[280px] items-center justify-center sm:max-w-[320px] lg:col-span-5 lg:max-w-none">
                <div className="relative flex aspect-square w-full items-center justify-center rounded-[32px] bg-[#FAF8F2] p-5">
                  <div
                    aria-hidden="true"
                    className="absolute top-4 right-4 h-10 w-10 rounded-full bg-[#FFD426]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute bottom-4 left-4 h-7 w-7 rounded-full bg-[#00C49A]"
                  />
                  <img
                    src="/assets/teacher-badge.webp"
                    alt={t.educator.imageAlt}
                    width={520}
                    height={452}
                    loading="lazy"
                    decoding="async"
                    className="relative z-10 h-auto w-full object-contain"
                  />
                </div>
              </div>

              {/* Educator Details */}
              <LangTextTransition langKey={lang} className="flex flex-col gap-4 lg:col-span-7">
                <div>
                  <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                    {t.educator.name}
                  </h2>
                  <p className="mt-1.5 text-base font-bold text-[#FFD426] sm:text-lg">
                    {t.educator.credentials} · {t.educator.role}
                  </p>
                </div>

                {/* Trust Badges */}
                <div className="flex flex-wrap gap-2">
                  {t.educator.badges.map((badge, idx) => {
                    const Icon = badgeIcons[idx % badgeIcons.length];
                    return (
                      <span
                        key={badge}
                        className="inline-flex items-center gap-1.5 rounded-full bg-white/12 px-3.5 py-1.5 text-xs font-semibold text-white sm:text-[13px]"
                      >
                        <Icon className="h-3.5 w-3.5 text-[#00C49A]" strokeWidth={2.4} />
                        <span>{badge}</span>
                      </span>
                    );
                  })}
                </div>

                <p className="text-[15px] leading-relaxed text-white/85 sm:text-base">
                  {t.educator.bio}
                </p>

                {/* Warm Quote Box */}
                <blockquote className="rounded-2xl bg-white/10 p-4 sm:p-5">
                  <Quote className="mb-2 h-5 w-5 text-[#FFD426]" strokeWidth={2.4} />
                  <p className="text-[15px] leading-relaxed font-medium text-white">
                    {t.educator.quote}
                  </p>
                </blockquote>

                {/* Compact Key Facts */}
                <div className="grid grid-cols-2 gap-3 pt-1">
                  <div className="rounded-2xl bg-white/8 px-4 py-3">
                    <p className="text-xs font-semibold text-white/65">
                      {t.educator.boardsLabel}
                    </p>
                    <p className="font-display mt-0.5 text-base font-bold text-white sm:text-lg">
                      {t.educator.boardsValue}
                    </p>
                  </div>
                  <div className="rounded-2xl bg-white/8 px-4 py-3">
                    <p className="text-xs font-semibold text-white/65">
                      {t.educator.gradesLabel}
                    </p>
                    <p className="font-display mt-0.5 text-base font-bold text-white tabular-nums sm:text-lg">
                      {t.educator.gradesValue}
                    </p>
                  </div>
                </div>
              </LangTextTransition>
            </div>
          </div>
        </BlurMaskReveal>
      </div>
    </section>
  );
}
