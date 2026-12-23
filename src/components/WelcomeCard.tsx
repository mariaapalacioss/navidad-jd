import { useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, MapPin } from 'lucide-react';
import { CHRISTMAS_CONFIG } from '../data/christmas';
import { getFirstStopDirectionsUrl } from '../utils/maps';

interface WelcomeCardProps {
  onOpenGift: () => void;
}

export function WelcomeCard({ onOpenGift }: WelcomeCardProps) {
  const [isOpening, setIsOpening] = useState(false);

  const handleOpen = () => {
    if (isOpening) {
      return;
    }
    setIsOpening(true);
    window.setTimeout(() => {
      onOpenGift();
    }, 680);
  };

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
      {/* Decoraciones suaves de scrapbook en esquinas */}
      <img
        src="/assets/illustrations/candy-cane.svg"
        alt=""
        aria-hidden="true"
        className="sticker-shadow pointer-events-none fixed -top-3 -left-3 w-20 -rotate-12 opacity-80 sm:w-28"
      />
      <img
        src="/assets/illustrations/gingerbread.svg"
        alt=""
        aria-hidden="true"
        className="sticker-shadow pointer-events-none fixed -right-2 -bottom-2 w-20 rotate-12 opacity-80 sm:w-28"
      />

      <motion.section
        aria-label="Tarjeta navideña de bienvenida"
        animate={
          isOpening
            ? { scale: 1.04, opacity: 0, y: -18 }
            : { scale: 1, opacity: 1, y: 0 }
        }
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="scrapbook-card paper-texture relative w-full max-w-lg rounded-[28px] px-6 pt-10 pb-9 text-center sm:px-10 sm:pt-12 sm:pb-11"
      >
        {/* Cinta washi superior */}
        <div
          aria-hidden="true"
          className="washi-tape absolute -top-3 left-1/2 h-6 w-32 -translate-x-1/2 -rotate-1 rounded-sm"
        />

        {/* Marco interior delicado */}
        <div className="pointer-events-none absolute inset-3 rounded-[22px] border border-[#D9B68F]/45" />

        {/* Etiqueta fecha y origen */}
        <p className="font-serif-vintage text-xs tracking-[0.22em] text-[#977D70] uppercase">
          {CHRISTMAS_CONFIG.dateLabel} · {CHRISTMAS_CONFIG.destinationCity}
        </p>

        {/* Corona + Lazo rojo */}
        <div className="relative mx-auto mt-4 mb-5 flex h-32 w-32 items-center justify-center">
          <img
            src="/assets/illustrations/wreath.svg"
            alt="Corona navideña ilustrada"
            className="sticker-shadow h-32 w-32 object-contain"
          />
          <motion.img
            src="/assets/illustrations/red-bow.svg"
            alt="Lazo rojo en acuarela"
            animate={
              isOpening
                ? { scale: 1.25, rotate: 12, y: -14, opacity: 0 }
                : { scale: 1, rotate: 0, y: 0, opacity: 1 }
            }
            transition={{ duration: 0.45 }}
            className="sticker-shadow absolute -bottom-2 w-20 object-contain"
          />
        </div>

        {/* Título principal */}
        <h1 className="font-serif-vintage text-4xl leading-tight font-semibold text-[#AD3B49] sm:text-5xl">
          {CHRISTMAS_CONFIG.welcome.title}
        </h1>

        {/* Subtítulo */}
        <p className="font-handwriting mt-2 text-2xl text-[#795F53] sm:text-[26px]">
          {CHRISTMAS_CONFIG.welcome.subtitle}
        </p>

        {/* Separador artesanal */}
        <div className="mx-auto my-5 flex items-center justify-center gap-3">
          <span className="h-px w-12 bg-[#D9B68F]/70" />
          <span className="h-1.5 w-1.5 rounded-full bg-[#AD3B49]/70" />
          <span className="h-px w-12 bg-[#D9B68F]/70" />
        </div>

        {/* Mensaje */}
        <p className="mx-auto max-w-md text-[15px] leading-relaxed text-[#795F53] sm:text-base">
          {CHRISTMAS_CONFIG.welcome.message}
        </p>

        <div className="mt-8 flex flex-col items-center gap-3">
          <a
            href={getFirstStopDirectionsUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[40px] items-center gap-2 text-sm font-medium text-[#AD3B49] underline underline-offset-4"
          >
            <MapPin className="h-4 w-4" />
            Cómo llegar a La Campana
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
          <motion.button
            type="button"
            onClick={handleOpen}
            disabled={isOpening}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            className="group relative inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-full bg-[#AD3B49] px-8 py-3.5 font-serif-vintage text-xl font-semibold tracking-wide text-[#FBF5E9] shadow-[0_8px_20px_-6px_rgba(173,59,73,0.55)] transition-colors hover:bg-[#8B2B37] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#AD3B49] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FBF5E9] disabled:opacity-80"
          >
            <span>{isOpening ? 'Desatando el lazo…' : CHRISTMAS_CONFIG.welcome.ctaLabel}</span>
          </motion.button>
        </div>

        {/* Dedicatoria inferior */}
        <p className="font-handwriting mt-6 text-lg text-[#977D70]">
          Para {CHRISTMAS_CONFIG.recipientName} · {CHRISTMAS_CONFIG.welcome.fromLabel}
        </p>
      </motion.section>
    </motion.main>
  );
}
