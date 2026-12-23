import { motion } from 'framer-motion';
import { ExternalLink, Heart, Home } from 'lucide-react';
import { CHRISTMAS_CONFIG } from '../data/christmas';

interface JourneyFarewellProps {
  onCloseDate: () => void;
}

export function JourneyFarewell({ onCloseDate }: JourneyFarewellProps) {
  const { journeyEnd } = CHRISTMAS_CONFIG;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[1100] flex items-center justify-center bg-[#4E3B33]/50 p-4 backdrop-blur-[3px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="farewell-title"
    >
      <motion.section
        initial={{ scale: 0.96, y: 12 }}
        animate={{ scale: 1, y: 0 }}
        className="scrapbook-card paper-texture max-h-[90dvh] w-full max-w-md overflow-y-auto rounded-[28px] px-6 py-8 text-center sm:px-8"
        style={{ paddingBottom: 'max(2rem, var(--safe-bottom))' }}
      >
        <img
          src="/assets/illustrations/red-bow.svg"
          alt=""
          aria-hidden="true"
          className="sticker-shadow mx-auto h-16 w-16 object-contain"
        />
        <h2
          id="farewell-title"
          className="font-serif-vintage mt-4 text-3xl font-semibold text-[#AD3B49]"
        >
          {journeyEnd.title}
        </h2>
        <p className="mt-4 text-[15px] leading-relaxed text-[#795F53]">
          {journeyEnd.message}
        </p>
        <p className="font-handwriting mt-5 text-xl text-[#977D70]">
          {journeyEnd.signature}
        </p>

        <div className="mt-8 flex flex-col gap-3">
          <a
            href={journeyEnd.homeDirectionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-[#AD3B49]/45 bg-[#FFFDF8] px-6 font-serif-vintage text-lg font-semibold text-[#AD3B49] transition-colors hover:bg-[#EAC8C7]/30"
          >
            <Home className="h-5 w-5" />
            {journeyEnd.homeCtaLabel}
            <ExternalLink className="h-4 w-4 opacity-70" />
          </a>
          <button
            type="button"
            onClick={onCloseDate}
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#A9B59B] px-6 font-serif-vintage text-lg font-semibold text-[#FFFDF8] transition-colors hover:bg-[#7F8E6F]"
          >
            <Heart className="h-5 w-5" />
            {journeyEnd.closeCtaLabel}
          </button>
        </div>
      </motion.section>
    </motion.div>
  );
}