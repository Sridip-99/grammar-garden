import { useState } from 'react';
import { Check, Copy, ExternalLink, MapPin, Phone } from 'lucide-react';
import {
  MAPS_EMBED_URL,
  MAPS_URL,
  PHONE_TEL,
  WHATSAPP_RAW,
  type Language,
  type TranslationContent,
} from '../data/translations';
import { BlurMaskReveal, LangTextTransition } from './MotionPrimitives';
import { WhatsAppIcon } from './WhatsAppIcon';

interface ContactFooterProps {
  lang: Language;
  t: TranslationContent;
}

export function ContactFooter({ lang, t }: ContactFooterProps) {
  const [copied, setCopied] = useState(false);

  const waHref = `https://wa.me/${WHATSAPP_RAW}?text=${encodeURIComponent(
    t.contact.whatsappPrefill
  )}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(t.contact.fullAddressCopy);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored quietly
    }
  };

  return (
    <>
      <section id="contact" className="cv-section scroll-mt-24 px-4 pt-12 pb-16 sm:px-6 sm:pt-16 sm:pb-20 lg:px-8">
        <div className="mx-auto max-w-6xl xl:max-w-[1240px]">
          <BlurMaskReveal>
            <div className="rounded-[32px] border border-black/6 bg-[#FFD426] p-6 sm:p-9 lg:p-12">
              <LangTextTransition langKey={lang}>
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
                  {/* Heading & Quick CTAs */}
                  <div className="flex flex-col gap-5 lg:col-span-7">
                    <div>
                      <h2 className="font-display text-3xl font-bold tracking-tight text-[#163A6D] sm:text-4xl">
                        {t.contact.heading}
                      </h2>
                      <p className="mt-2.5 max-w-xl text-[15px] leading-relaxed text-[#1E242B]/85 sm:text-base">
                        {t.contact.subheading}
                      </p>
                    </div>

                    {/* One-Tap Action Buttons (min-h-12 = 48px touch targets) */}
                    <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                      <a
                        href={`tel:${PHONE_TEL}`}
                        className="inline-flex h-12 min-h-12 items-center justify-center gap-2.5 rounded-full bg-[#163A6D] px-6 text-[15px] font-bold text-white transition-colors hover:bg-[#0F2B52]"
                      >
                        <Phone className="h-4 w-4 shrink-0" strokeWidth={2.6} />
                        <span className="whitespace-nowrap">{t.contact.callCta}</span>
                      </a>

                      <a
                        href={waHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-12 min-h-12 items-center justify-center gap-2.5 rounded-full bg-[#00A884] px-6 text-[15px] font-bold text-white transition-colors hover:bg-[#008F70]"
                      >
                        <WhatsAppIcon size={20} className="shrink-0" />
                        <span className="whitespace-nowrap">{t.contact.whatsappCta}</span>
                      </a>

                      <a
                        href={MAPS_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-12 min-h-12 items-center justify-center gap-2 rounded-full border border-[#163A6D]/20 bg-white px-5 text-[15px] font-bold text-[#163A6D] transition-colors hover:bg-[#FAF8F2]"
                      >
                        <span className="whitespace-nowrap">{t.contact.directionsCta}</span>
                        <ExternalLink className="h-4 w-4 shrink-0" strokeWidth={2.4} />
                      </a>
                    </div>

                    <p className="text-xs font-semibold text-[#163A6D]/80 sm:text-[13px]">
                      {t.contact.visitNote}
                    </p>
                  </div>

                  {/* Clean Address & Phone Info Card */}
                  <div className="rounded-[24px] border border-black/6 bg-white p-5 sm:p-6 lg:col-span-5">
                    <div className="flex items-start gap-3.5">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#FF5C8D]/14 text-[#FF5C8D]">
                        <MapPin className="h-5 w-5" strokeWidth={2.5} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <p className="text-xs font-bold uppercase tracking-wider text-[#525C68]">
                            {t.contact.addressLabel}
                          </p>
                          <button
                            type="button"
                            onClick={handleCopy}
                            className="inline-flex items-center gap-1 rounded-full border border-black/8 px-2.5 py-1 text-[11px] font-bold text-[#163A6D] transition-colors hover:bg-[#FAF8F2]"
                          >
                            {copied ? (
                              <>
                                <Check className="h-3 w-3 text-[#00A884]" strokeWidth={2.8} />
                                <span>{t.contact.copiedLabel}</span>
                              </>
                            ) : (
                              <>
                                <Copy className="h-3 w-3" strokeWidth={2.4} />
                                <span>{t.contact.copyLabel}</span>
                              </>
                            )}
                          </button>
                        </div>
                        <p className="mt-1.5 text-[15px] font-bold leading-snug text-[#163A6D]">
                          {t.contact.addressLine1}
                        </p>
                        <p className="text-[15px] font-semibold leading-snug text-[#1E242B] tabular-nums">
                          {t.contact.addressLine2}
                        </p>
                        <p className="mt-1 text-sm font-medium text-[#525C68]">
                          {t.contact.landmark}
                        </p>
                      </div>
                    </div>

                    <div className="my-4 h-px w-full bg-black/6" />

                    <div className="flex items-center gap-3.5">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#163A6D]/10 text-[#163A6D]">
                        <Phone className="h-5 w-5" strokeWidth={2.5} />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-bold uppercase tracking-wider text-[#525C68]">
                          {t.contact.phoneLabel}
                        </p>
                        <a
                          href={`tel:${PHONE_TEL}`}
                          className="font-display mt-0.5 block text-xl font-bold text-[#163A6D] tabular-nums transition-colors hover:text-[#FF5C8D]"
                        >
                          {t.contact.phoneDisplay}
                        </a>
                      </div>
                    </div>

                    <div className="my-3.5 h-px w-full bg-black/6" />

                    <div className="flex items-center gap-3.5">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#00C49A]/16 text-[#008F70]">
                        <WhatsAppIcon size={20} />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-bold uppercase tracking-wider text-[#525C68]">
                          {t.contact.whatsappLabel}
                        </p>
                        <a
                          href={waHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-display mt-0.5 block text-xl font-bold text-[#008F70] tabular-nums transition-colors hover:text-[#163A6D]"
                        >
                          {t.contact.whatsappDisplay}
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </LangTextTransition>

              {/* Embedded Interactive Google Map */}
              <div className="mt-7 overflow-hidden rounded-[24px] border border-black/8 bg-white">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/6 px-4 py-3 sm:px-5">
                  <div className="flex items-center gap-2 text-sm font-bold text-[#163A6D]">
                    <MapPin className="h-4 w-4 shrink-0 text-[#FF5C8D]" strokeWidth={2.6} />
                    <span>{t.contact.mapLabel}</span>
                  </div>
                  <a
                    href={MAPS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#163A6D] underline-offset-4 hover:underline sm:text-[13px]"
                  >
                    <span>{t.contact.directionsCta}</span>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0" strokeWidth={2.4} />
                  </a>
                </div>
                <div className="relative h-[260px] w-full bg-[#FAF8F2] sm:h-[320px]">
                  <iframe
                    src={MAPS_EMBED_URL}
                    title={t.contact.mapTitle}
                    className="h-full w-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                  />
                </div>
              </div>
            </div>
          </BlurMaskReveal>
        </div>
      </section>

      {/* Footer inspired by footer.design — Directory + Doodle Strip + Monumental Wordmark */}
      <footer className="overflow-hidden rounded-t-[36px] border-t border-black/8 bg-white pt-12 pb-24 sm:rounded-t-[44px] sm:pt-14 md:pb-6">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 xl:max-w-[1240px]">
          <LangTextTransition langKey={lang}>
            {/* Top 3-Column Directory Row */}
            <div className="grid grid-cols-1 gap-8 pb-8 md:grid-cols-12 md:gap-6">
              {/* Brand Column */}
              <div className="md:col-span-5">
                <a
                  href="#top"
                  onClick={(e) => {
                    e.preventDefault();
                    if (window.location.hash) {
                      window.history.replaceState(
                        null,
                        '',
                        window.location.pathname + window.location.search
                      );
                    }
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-3"
                >
                  <img
                    src="/assets/grammar-garden-logo.webp"
                    alt={t.brandName}
                    width={48}
                    height={48}
                    loading="lazy"
                    className="h-12 w-12 shrink-0 object-contain"
                  />
                  <div>
                    <p className="font-display text-xl font-bold text-[#163A6D]">
                      {t.brandShort}
                    </p>
                    <p className="text-xs font-semibold text-[#525C68] tabular-nums sm:text-[13px]">
                      {t.footer.tagline}
                    </p>
                  </div>
                </a>
                <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#525C68]">
                  {t.hero.subline}
                </p>
              </div>

              {/* Quick Links Column */}
              <div className="md:col-span-3">
                <p className="text-xs font-bold uppercase tracking-wider text-[#525C68]">
                  {t.nav.menuLabel}
                </p>
                <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 md:grid-cols-1">
                  <li>
                    <a
                      href="#subjects"
                      className="text-sm font-semibold text-[#163A6D] transition-colors hover:text-[#FF5C8D]"
                    >
                      {t.nav.subjects}
                    </a>
                  </li>
                  <li>
                    <a
                      href="#why-us"
                      className="text-sm font-semibold text-[#163A6D] transition-colors hover:text-[#FF5C8D]"
                    >
                      {t.nav.whyUs}
                    </a>
                  </li>
                  <li>
                    <a
                      href="#educator"
                      className="text-sm font-semibold text-[#163A6D] transition-colors hover:text-[#FF5C8D]"
                    >
                      {t.nav.educator}
                    </a>
                  </li>
                  <li>
                    <a
                      href="#contact"
                      className="text-sm font-semibold text-[#163A6D] transition-colors hover:text-[#FF5C8D]"
                    >
                      {t.nav.contact}
                    </a>
                  </li>
                </ul>
              </div>

              {/* Contact Column */}
              <div className="md:col-span-4">
                <p className="text-xs font-bold uppercase tracking-wider text-[#525C68]">
                  {t.nav.contact}
                </p>
                <div className="mt-3 space-y-2 text-sm">
                  <p className="font-semibold text-[#1E242B]">
                    {t.contact.phoneLabel}:{' '}
                    <a
                      href={`tel:${PHONE_TEL}`}
                      className="font-bold text-[#163A6D] tabular-nums hover:text-[#FF5C8D]"
                    >
                      {t.contact.phoneDisplay}
                    </a>
                  </p>
                  <p className="font-semibold text-[#1E242B]">
                    {t.contact.whatsappLabel}:{' '}
                    <a
                      href={waHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-bold text-[#008F70] tabular-nums hover:text-[#163A6D]"
                    >
                      {t.contact.whatsappDisplay}
                    </a>
                  </p>
                  <p className="text-xs leading-relaxed text-[#525C68] tabular-nums">
                    {t.contact.addressLine1}, {t.contact.addressLine2} ({t.contact.landmark})
                  </p>
                </div>
              </div>
            </div>

            {/* Copyright Hairline Bar */}
            <div className="flex flex-col items-center justify-between gap-2 border-t border-black/8 py-5 text-center sm:flex-row sm:text-left">
              <p className="text-xs font-medium text-[#525C68] sm:text-[13px]">
                © {new Date().getFullYear()} {t.footer.copyright}
              </p>
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-bold text-[#163A6D] hover:text-[#FF5C8D] sm:text-[13px]"
              >
                <span>{t.contact.directionsCta}</span>
                <ExternalLink className="h-3.5 w-3.5 shrink-0" strokeWidth={2.4} />
              </a>
            </div>
          </LangTextTransition>

          {/* Cute Transparent Doodle Art Strip */}
          <div className="mt-4 flex justify-center">
            <img
              src="/assets/footer-doodles.webp"
              alt=""
              aria-hidden="true"
              width={1000}
              height={145}
              loading="lazy"
              decoding="async"
              className="h-auto w-full max-w-[920px] select-none object-contain"
            />
          </div>

          {/* Monumental Brand Wordmark Watermark (footer.design signature + animated brand rainbow) */}
          <div aria-hidden="true" className="mt-3 select-none text-center">
            <p className="font-display rainbow-wordmark whitespace-nowrap text-[clamp(2.35rem,9.2vw,7.4rem)] leading-[1] font-bold tracking-tight">
              {t.brandShort}
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
