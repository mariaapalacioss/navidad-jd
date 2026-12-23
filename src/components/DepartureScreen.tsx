import { motion } from 'framer-motion';
import { Clock, ExternalLink, Footprints, MapPin } from 'lucide-react';
import { CHRISTMAS_CONFIG } from '../data/christmas';
import { getFirstStopDirectionsUrl } from '../utils/maps';

interface DepartureScreenProps {
  onBeginJourney: () => void;
}

export function DepartureScreen({ onBeginJourney }: DepartureScreenProps) {
  const { departure } = CHRISTMAS_CONFIG;

  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.45 }}
      className="vichy-blush relative flex min-h-[100dvh] w-full items-center justify-center overflow-hidden px-4 py-8"
      style={{
        paddingTop: 'max(2rem, var(--safe-top))',
        paddingBottom: 'max(2rem, var(--safe-bottom))',
      }}
    >
      <img
        src="/assets/illustrations/red-bow.svg"
        alt=""
        aria-hidden="true"
        className="sticker-shadow pointer-events-none fixed -top-2 right-4 w-16 rotate-12 opacity-70"
      />

      <motion.section
        aria-label="Inicio del recorrido"
        className="scrapbook-card paper-texture relative w-full max-w-lg rounded-[28px] px-6 pt-9 pb-9 text-center sm:px-10"
      >
        <div
          aria-hidden="true"
          className="washi-tape absolute -top-3 left-1/2 h-6 w-32 -translate-x-1/2 rotate-1 rounded-sm"
        />

        <p className="text-[11px] font-medium tracking-[0.24em] text-[#AD3B49] uppercase">
          Parada 0
        </p>
        <h1 className="font-serif-vintage mt-2 text-3xl font-semibold text-[#AD3B49] sm:text-4xl">
          {departure.title}
        </h1>

        <hr className="mx-auto my-5 w-16 border-[#D9B68F]/80" />

        <p className="font-handwriting text-[23px] leading-relaxed text-[#795F53] sm:text-[26px]">
          {departure.message}
        </p>

        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-6 rounded-2xl border border-[#D9B68F]/55 bg-[#FFFDF8]/90 px-4 py-3.5 text-sm text-[#795F53]"
        >
          <div className="flex items-center justify-center gap-2 text-[#AD3B49]">
            <Footprints className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{departure.routeNote}</span>
          </div>
          <div className="mt-2 flex items-center justify-center gap-2 text-[#977D70]">
            <Clock className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>
              Hora sugerida para empezar:{' '}
              <strong className="font-serif-vintage text-[#795F53]">
                {departure.suggestedStartTime}
              </strong>
            </span>
          </div>
          <p className="mt-2 text-xs text-[#977D70]">
            Recorrido a pie ~{departure.walkingDistanceKm} km · {departure.firstStopLabel}
          </p>
        </motion.div>

        <div className="mt-8 flex flex-col items-center gap-3">
          <a
            href={getFirstStopDirectionsUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#AD3B49]/45 bg-[#FFFDF8] px-6 font-serif-vintage text-base font-semibold text-[#AD3B49] transition-colors hover:bg-[#EAC8C7]/30"
          >
            <MapPin className="h-4 w-4" />
            Cómo llegar a La Campana
            <ExternalLink className="h-4 w-4 opacity-70" />
          </a>
          <motion.button
            type="button"
            onClick={onBeginJourney}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex min-h-[50px] items-center justify-center rounded-full bg-[#AD3B49] px-8 py-3.5 font-serif-vintage text-xl font-semibold text-[#FBF5E9] shadow-[0_8px_20px_-6px_rgba(173,59,73,0.55)] transition-colors hover:bg-[#8B2B37]"
          >
            {departure.ctaLabel}
          </motion.button>
        </div>
      </motion.section>
    </motion.main>
  );
}