import { motion, useReducedMotion } from 'framer-motion';
import type { StopPreludeContent } from '../data/christmas';

const DEFAULT_SIGNATURE = 'Tuya Siempre, Maria Angel ♡';

interface StopPreludeProps {
  prelude: StopPreludeContent;
}

export function StopPrelude({ prelude }: StopPreludeProps) {
  const prefersReducedMotion = useReducedMotion();
  const signature = prelude.signature ?? DEFAULT_SIGNATURE;

  return (
    <motion.div
      className="space-y-5"
      initial="hidden"
      animate="visible"
      variants={{
        visible: {
          transition: {
            staggerChildren: prefersReducedMotion ? 0 : 0.12,
          },
        },
      }}
    >
      <motion.aside
        variants={{
          hidden: { opacity: 0, y: 10 },
          visible: { opacity: 1, y: 0 },
        }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="vichy-sage rounded-2xl border border-[#A9B59B]/55 px-4 py-4 sm:px-5"
      >
        <p className="font-serif-vintage text-xs font-semibold tracking-wide text-[#7F8E6F] uppercase">
          {prelude.historyTitle}
        </p>
        <p className="mt-2 text-sm leading-relaxed text-[#795F53]">
          {prelude.historyBody}
        </p>
      </motion.aside>

      <motion.article
        variants={{
          hidden: { opacity: 0, y: 14 },
          visible: { opacity: 1, y: 0 },
        }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="paper-texture relative overflow-hidden rounded-3xl border border-[#D9B68F]/65 bg-[#FBF5E9] px-5 py-6 shadow-[0_12px_28px_-16px_rgba(121,95,83,0.45)] sm:px-7 sm:py-7"
      >
        <img
          src="/assets/illustrations/red-bow.svg"
          alt=""
          aria-hidden="true"
          className="sticker-shadow absolute -top-1 right-4 h-10 w-10 object-contain sm:h-12 sm:w-12"
        />
        <p className="font-serif-vintage text-xs font-semibold tracking-[0.18em] text-[#AD3B49] uppercase">
          ¿Por qué te traje aquí?
        </p>
        <p className="font-handwriting mt-4 text-[22px] leading-relaxed text-[#795F53] sm:text-2xl">
          {prelude.whyHereBody}
        </p>
        <p className="font-handwriting mt-5 text-right text-[26px] text-[#AD3B49]">
          {signature}
        </p>
      </motion.article>
    </motion.div>
  );
}