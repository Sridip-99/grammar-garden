import { motion } from 'framer-motion';
import { ArrowDownRight, MapPin, Phone } from 'lucide-react';
import { PHONE_TEL, type Language, type TranslationContent } from '../data/translations';
import {
  BlurMaskGroup,
  BlurMaskItem,
  LangTextTransition,
} from './MotionPrimitives';

interface HeroProps {
  lang: Language;
  t: TranslationContent;
}

export function Hero({ lang, t }: HeroProps) {
  return (
    <section
      id="top"
      className="relative px-4 pt-8 pb-12 sm:px-6 sm:pt-12 sm:pb-16 lg:flex lg:min-h-[min(780px,calc(100svh-96px))] lg:items-center lg:px-8 lg:py-12"
    >
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12 xl:max-w-[1240px]">
        {/* Copy Column */}
        <div className="order-1 lg:col-span-7">
          <LangTextTransition langKey={lang}>
            <BlurMaskGroup immediate className="flex flex-col items-start gap-4 sm:gap-5 xl:gap-6">
              {/* Main Display Headline — leads directly without any eyebrow pill */}
              <BlurMaskItem>
                <h1 className="font-display text-[2.2rem] leading-[1.14] font-bold tracking-tight text-[#163A6D] sm:text-5xl lg:text-[3.5rem] xl:text-[4rem]">
                  {t.hero.headline}
                </h1>
              </BlurMaskItem>

              {/* Subline */}
              <BlurMaskItem>
                <p className="font-display text-lg font-semibold text-[#FF5C8D] sm:text-2xl xl:text-[1.7rem]">
                  {t.hero.subline}
                </p>
              </BlurMaskItem>

              {/* Concise Parent Description */}
              <BlurMaskItem>
                <p className="max-w-xl text-[15px] leading-relaxed text-[#525C68] sm:text-base lg:text-[17px] xl:max-w-[38rem] xl:text-[18px]">
                  {t.hero.description}
                </p>
              </BlurMaskItem>

              {/* Dual CTAs — Equal 48px+ touch height & optical pill padding */}
              <BlurMaskItem className="w-full pt-1 sm:w-auto">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center xl:gap-3.5">
                  <a
                    href="#contact"
                    className="inline-flex h-12 min-h-12 items-center justify-between gap-3 rounded-full bg-[#163A6D] pl-6 pr-2 text-[15px] font-bold text-white transition-colors hover:bg-[#0F2B52] sm:justify-center xl:h-[52px] xl:pl-7 xl:text-base"
                  >
                    <span className="whitespace-nowrap">{t.hero.primaryCta}</span>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#FFD426] text-[#163A6D] xl:h-9 xl:w-9">
                      <ArrowDownRight className="h-4 w-4" strokeWidth={2.6} />
                    </span>
                  </a>

                  <a
                    href={`tel:${PHONE_TEL}`}
                    className="inline-flex h-12 min-h-12 items-center justify-center gap-2 rounded-full border border-[#163A6D]/18 bg-white px-5 text-[15px] font-bold text-[#163A6D] tabular-nums transition-colors hover:border-[#163A6D]/35 hover:bg-[#163A6D]/5 xl:h-[52px] xl:px-6 xl:text-base"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-[#00C49A]" strokeWidth={2.6} />
                    <span className="whitespace-nowrap">{t.hero.secondaryCta}</span>
                  </a>
                </div>
              </BlurMaskItem>

              {/* Compact Subject Ribbon */}
              <BlurMaskItem>
                <p className="pt-1 text-xs font-semibold tracking-wide text-[#525C68] sm:text-[13px] xl:text-sm">
                  {t.hero.trustCaption}
                </p>
              </BlurMaskItem>
            </BlurMaskGroup>
          </LangTextTransition>
        </div>

        {/* Visual Column — LCP image renders immediately at opacity: 1 for fast first paint */}
        <div className="relative order-2 mx-auto w-full max-w-[360px] sm:max-w-[420px] lg:col-span-5 lg:max-w-[460px] xl:max-w-[500px]">
          <div className="relative flex aspect-square items-center justify-center">
            {/* Soft organic marigold backdrop blob */}
            <div
              aria-hidden="true"
              className="absolute inset-4 rounded-[42%_58%_52%_48%/46%_42%_58%_54%] bg-[#FFD426] sm:inset-5"
            />
            {/* Playful subtle secondary accent rings */}
            <div
              aria-hidden="true"
              className="absolute top-5 right-4 h-12 w-12 rounded-full bg-[#00C49A] sm:h-14 sm:w-14"
            />
            <div
              aria-hidden="true"
              className="absolute bottom-7 left-3 h-9 w-9 rounded-full bg-[#FF5C8D] sm:h-11 sm:w-11"
            />
            <div
              aria-hidden="true"
              className="absolute bottom-14 right-2 h-6 w-6 rounded-full bg-[#4DA8FF] sm:h-7 sm:w-7"
            />

            {/* Floating Transparent Hero Artwork */}
            <motion.img
              src="/assets/hero-students.webp"
              alt={t.hero.imageAlt}
              width={640}
              height={520}
              loading="eager"
              fetchPriority="high"
              decoding="async"
              animate={{ y: [0, -9, 0] }}
              transition={{
                duration: 4.6,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="relative z-10 h-auto w-[96%] max-w-[440px] select-none object-contain xl:max-w-[490px]"
            />

            {/* Crisp location chip (bottom right) */}
            <div className="absolute right-2 bottom-2 z-20 inline-flex items-center gap-1.5 rounded-full border border-black/8 bg-white px-3.5 py-2 text-xs font-bold text-[#163A6D] shadow-[0_8px_20px_rgba(22,58,109,0.08)] sm:right-3 sm:bottom-3 sm:text-[13px]">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-[#FF5C8D]" strokeWidth={2.6} />
              <span>{t.hero.floatingLabelBottom}</span>
            </div>

            {/* Crisp grade chip (top left) */}
            <div className="absolute top-3 left-2 z-20 inline-flex items-center gap-1.5 rounded-full border border-black/8 bg-[#163A6D] px-3.5 py-1.5 text-xs font-bold text-white tabular-nums sm:top-5 sm:left-2 sm:text-[13px]">
              <span>{t.hero.floatingLabelTop}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
