import { MessageCircleHeart, Sparkles, Wallet } from 'lucide-react';
import type { Language, PillarItem, TranslationContent } from '../data/translations';
import {
  BlurMaskGroup,
  BlurMaskItem,
  BlurMaskReveal,
  LangTextTransition,
} from './MotionPrimitives';

interface WhyUsProps {
  lang: Language;
  t: TranslationContent;
}

const PILLAR_STYLES: Record<
  PillarItem['id'],
  { iconBg: string; iconColor: string; pillBg: string; pillText: string; Icon: typeof Sparkles }
> = {
  interactive: {
    iconBg: 'bg-[#00C49A]',
    iconColor: 'text-[#0A2922]',
    pillBg: 'bg-[#00C49A]/14',
    pillText: 'text-[#0A5A49]',
    Icon: Sparkles,
  },
  updates: {
    iconBg: 'bg-[#FF5C8D]',
    iconColor: 'text-white',
    pillBg: 'bg-[#FF5C8D]/12',
    pillText: 'text-[#A01D47]',
    Icon: MessageCircleHeart,
  },
  fees: {
    iconBg: 'bg-[#FFD426]',
    iconColor: 'text-[#163A6D]',
    pillBg: 'bg-[#FFD426]/28',
    pillText: 'text-[#6B4E00]',
    Icon: Wallet,
  },
};

export function WhyUs({ lang, t }: WhyUsProps) {
  return (
    <section id="why-us" className="cv-section scroll-mt-24 px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
      <div className="mx-auto max-w-6xl xl:max-w-[1240px]">
        <BlurMaskReveal className="mb-8 max-w-2xl sm:mb-10">
          <LangTextTransition langKey={lang}>
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#163A6D] sm:text-4xl">
              {t.whyUs.heading}
            </h2>
            <p className="mt-2.5 text-[15px] leading-relaxed text-[#525C68] sm:text-base">
              {t.whyUs.subheading}
            </p>
          </LangTextTransition>
        </BlurMaskReveal>

        <BlurMaskGroup className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-5">
          {t.whyUs.items.map((item) => {
            const style = PILLAR_STYLES[item.id];
            const Icon = style.Icon;
            return (
              <BlurMaskItem key={item.id}>
                <article className="flex h-full flex-col rounded-[28px] border border-black/6 bg-white p-6 sm:p-7">
                  <LangTextTransition langKey={lang} className="flex h-full flex-col">
                    <div className="flex items-center justify-between gap-3">
                      <div
                        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${style.iconBg} ${style.iconColor}`}
                      >
                        <Icon className="h-6 w-6" strokeWidth={2.3} />
                      </div>
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-bold ${style.pillBg} ${style.pillText}`}
                      >
                        {item.highlight}
                      </span>
                    </div>

                    <h3 className="font-display mt-5 text-xl font-bold leading-snug text-[#163A6D]">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-[15px] leading-relaxed text-[#525C68]">
                      {item.description}
                    </p>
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
