import { useEffect, useState } from 'react';
import { ArrowUp, Phone } from 'lucide-react';
import {
  PHONE_TEL,
  WHATSAPP_RAW,
  type TranslationContent,
} from '../data/translations';
import { WhatsAppIcon } from './WhatsAppIcon';

interface FloatingControlsProps {
  t: TranslationContent;
}

export function FloatingControls({ t }: FloatingControlsProps) {
  const [progress, setProgress] = useState(0);
  const [showTop, setShowTop] = useState(false);

  const waHref = `https://wa.me/${WHATSAPP_RAW}?text=${encodeURIComponent(
    t.contact.whatsappPrefill
  )}`;

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const pct = docHeight > 0 ? Math.min(Math.max(scrollTop / docHeight, 0), 1) : 0;
      setProgress(pct);
      setShowTop(scrollTop > 260);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const radius = 21;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - progress);

  return (
    <>
      {/* Desktop Floating Scroll-To-Top Button with SVG Progress Ring */}
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label={t.footer.scrollTopLabel}
        className={`fixed right-6 bottom-24 z-40 hidden h-12 w-12 items-center justify-center rounded-full border border-black/8 bg-white text-[#163A6D] shadow-[0_8px_24px_rgba(22,58,109,0.12)] transition-all duration-300 hover:-translate-y-0.5 md:flex ${
          showTop ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
      >
        <svg
          className="absolute inset-0 h-full w-full -rotate-90"
          viewBox="0 0 48 48"
          aria-hidden="true"
        >
          <circle
            cx="24"
            cy="24"
            r={radius}
            fill="none"
            stroke="rgba(22,58,109,0.12)"
            strokeWidth="3"
          />
          <circle
            cx="24"
            cy="24"
            r={radius}
            fill="none"
            stroke="#163A6D"
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
          />
        </svg>
        <ArrowUp className="relative z-10 h-4 w-4" strokeWidth={2.6} />
      </button>

      {/* Desktop Floating WhatsApp Button (exact /add-whatsapp icon + pulsing ring) */}
      <a
        href={waHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t.mobileBar.whatsappAria}
        className="fixed right-6 bottom-6 z-40 hidden h-[54px] w-[54px] items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_6px_20px_rgba(0,0,0,0.18)] transition-transform duration-200 hover:scale-105 hover:bg-[#20BA5A] md:flex"
      >
        <span
          aria-hidden="true"
          className="wa-pulse-ring pointer-events-none absolute inset-0 rounded-full bg-[#25D366]"
        />
        <WhatsAppIcon size={28} className="relative z-10" />
      </a>

      {/* Sticky Mobile Bottom Action Bar (md:hidden) — reveals after scrolling past Hero CTAs */}
      <div
        className={`pb-safe fixed inset-x-0 bottom-0 z-40 px-3 pt-2 transition-all duration-300 md:hidden ${
          showTop
            ? 'pointer-events-auto translate-y-0 opacity-100'
            : 'pointer-events-none translate-y-6 opacity-0'
        }`}
      >
        <div className="mx-auto flex max-w-md items-center gap-2.5 rounded-full border border-black/10 bg-[#FAF8F2]/94 p-1.5 shadow-[0_10px_30px_rgba(22,58,109,0.14)] backdrop-blur-xl">
          <a
            href={`tel:${PHONE_TEL}`}
            aria-label={t.mobileBar.callAria}
            className="flex h-12 min-h-12 flex-1 items-center justify-center gap-2 rounded-full bg-[#163A6D] px-4 text-[14px] font-bold text-white tabular-nums transition-colors active:bg-[#0F2B52]"
          >
            <Phone className="h-4 w-4 shrink-0" strokeWidth={2.6} />
            <span className="truncate">{t.mobileBar.call}</span>
          </a>
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t.mobileBar.whatsappAria}
            className="flex h-12 min-h-12 flex-1 items-center justify-center gap-2 rounded-full bg-[#25D366] px-4 text-[14px] font-bold text-white transition-colors active:bg-[#20BA5A]"
          >
            <WhatsAppIcon size={20} className="shrink-0" />
            <span className="truncate">{t.mobileBar.whatsapp}</span>
          </a>
        </div>
      </div>
    </>
  );
}
