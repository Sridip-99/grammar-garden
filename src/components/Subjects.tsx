import { BookOpen, Feather, Globe, Landmark, Languages, Check } from 'lucide-react';
import type { Language, SubjectItem, TranslationContent } from '../data/translations';
import {
  BlurMaskGroup,
  BlurMaskItem,
  BlurMaskReveal,
  LangTextTransition,
} from './MotionPrimitives';

interface SubjectsProps {
  lang: Language;
  t: TranslationContent;
}

const SUBJECT_STYLES: Record<
  SubjectItem['id'],
  {
    bg: string;
    text: string;
    muted: string;
    iconBg: string;
    iconColor: string;
    chipBg: string;
    chipText: string;
    span: string;
    halftone: string;
    Icon: typeof BookOpen;
  }
> = {
  english: {
    bg: 'bg-[#163A6D]',
    text: 'text-white',
    muted: 'text-white/82',
    iconBg: 'bg-white/14',
    iconColor: 'text-[#FFD426]',
    chipBg: 'bg-white/14',
    chipText: 'text-white',
    span: 'md:col-span-2 lg:col-span-2',
    halftone: '/assets/halftone-english.webp',
    Icon: BookOpen,
  },
  geography: {
    bg: 'bg-[#4DA8FF]',
    text: 'text-[#0E243F]',
    muted: 'text-[#0E243F]/82',
    iconBg: 'bg-white/50',
    iconColor: 'text-[#163A6D]',
    chipBg: 'bg-white/50',
    chipText: 'text-[#0E243F]',
    span: 'md:col-span-1 lg:col-span-1',
    halftone: '/assets/halftone-geography.webp',
    Icon: Globe,
  },
  history: {
    bg: 'bg-[#FFD426]',
    text: 'text-[#1E242B]',
    muted: 'text-[#1E242B]/80',
    iconBg: 'bg-white/60',
    iconColor: 'text-[#163A6D]',
    chipBg: 'bg-white/60',
    chipText: 'text-[#1E242B]',
    span: 'md:col-span-1 lg:col-span-1',
    halftone: '/assets/halftone-history.webp',
    Icon: Landmark,
  },
  hindi: {
    bg: 'bg-[#FF5C8D]',
    text: 'text-white',
    muted: 'text-white/90',
    iconBg: 'bg-white/22',
    iconColor: 'text-white',
    chipBg: 'bg-white/20',
    chipText: 'text-white',
    span: 'md:col-span-1 lg:col-span-1',
    halftone: '/assets/halftone-hindi.webp',
    Icon: Languages,
  },
  bengali: {
    bg: 'bg-[#00C49A]',
    text: 'text-[#0A2922]',
    muted: 'text-[#0A2922]/85',
    iconBg: 'bg-white/50',
    iconColor: 'text-[#0A2922]',
    chipBg: 'bg-white/50',
    chipText: 'text-[#0A2922]',
    span: 'md:col-span-1 lg:col-span-1',
    halftone: '/assets/halftone-bengali.webp',
    Icon: Feather,
  },
};

export function Subjects({ lang, t }: SubjectsProps) {
  return (
    <section id="subjects" className="cv-section scroll-mt-24 px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
      <div className="mx-auto max-w-6xl xl:max-w-[1240px]">
        <BlurMaskReveal className="mb-8 sm:mb-10">
          <LangTextTransition langKey={lang} className="max-w-2xl">
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#163A6D] sm:text-4xl">
              {t.subjects.heading}
            </h2>
            <p className="mt-2.5 text-[15px] leading-relaxed text-[#525C68] sm:text-base">
              {t.subjects.subheading}
            </p>
          </LangTextTransition>
        </BlurMaskReveal>

        {/* Symmetrical 2x3 Bento Grid on Desktop (English spans 2 columns) */}
        <BlurMaskGroup className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {t.subjects.items.map((item) => {
            const style = SUBJECT_STYLES[item.id];
            const Icon = style.Icon;
            const isFeatured = item.id === 'english';

            return (
              <BlurMaskItem key={item.id} className={style.span}>
                <article
                  className={`group relative flex h-full flex-col justify-between overflow-hidden rounded-[28px] border border-black/5 p-6 sm:p-7 ${style.bg} ${style.text}`}
                >
                  {/* Smooth Editorial Halftone Gradient Overlay (.webp) */}
                  <img
                    src={style.halftone}
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    decoding="async"
                    className="pointer-events-none absolute inset-0 h-full w-full select-none object-cover opacity-85 transition-opacity duration-500 group-hover:opacity-100"
                  />

                  <LangTextTransition
                    langKey={lang}
                    className="relative z-10 flex h-full flex-col justify-between"
                  >
                    <div>
                      <div
                        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl backdrop-blur-[2px] ${style.iconBg} ${style.iconColor}`}
                      >
                        <Icon className="h-6 w-6" strokeWidth={2.3} />
                      </div>

                      <h3
                        className={`font-display mt-5 font-bold tracking-tight ${
                          isFeatured ? 'text-2xl sm:text-3xl' : 'text-2xl'
                        }`}
                      >
                        {item.name}
                      </h3>
                      <p
                        className={`mt-2 leading-relaxed ${style.muted} ${
                          isFeatured ? 'max-w-md text-[15px] sm:text-[17px]' : 'text-[15px]'
                        }`}
                      >
                        {item.tagline}
                      </p>
                    </div>

                    <ul
                      className={`mt-6 flex flex-wrap gap-2 ${
                        isFeatured ? 'sm:gap-2.5' : ''
                      }`}
                    >
                      {item.focus.map((topic) => (
                        <li
                          key={topic}
                          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold backdrop-blur-[2px] ${style.chipBg} ${style.chipText}`}
                        >
                          <Check className="h-3 w-3 shrink-0 opacity-85" strokeWidth={2.8} />
                          <span>{topic}</span>
                        </li>
                      ))}
                    </ul>
                  </LangTextTransition>
                </article>
              </BlurMaskItem>
            );
          })}
        </BlurMaskGroup>
      </div>
    </section>
  );
}
