import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import type { StopData } from '../../data/christmas';
import { LetterPaper } from '../LetterPaper';

interface EnvelopeLetterStopProps {
  stop: StopData;
}

export function EnvelopeLetterStop({ stop }: EnvelopeLetterStopProps) {
  const [isOpen, setIsOpen] = useState(false);

  if (!stop.letter) {
    return null;
  }

  return (
    <div className="space-y-5">
      <p className="text-center text-sm leading-relaxed text-[#795F53]">
        {stop.introNote}
      </p>

      <AnimatePresence mode="wait">
        {!isOpen ? (
          <motion.button
            key="closed-envelope"
            type="button"
            onClick={() => setIsOpen(true)}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: -10 }}
            whileTap={{ scale: 0.97 }}
            className="mx-auto flex w-full max-w-sm flex-col items-center rounded-3xl border border-[#D9B68F]/60 bg-[#FAF1E2] px-6 py-8 text-center shadow-sm transition-colors hover:bg-[#F6E9D3] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#AD3B49]"
          >
            <img
              src="/assets/illustrations/heart-envelope.svg"
              alt=""
              className="sticker-shadow h-32 w-36 object-contain"
            />
            <span className="font-serif-vintage mt-3 text-2xl font-semibold text-[#AD3B49]">
              Toca para abrir el sobre
            </span>
            <span className="mt-1 text-xs tracking-wide text-[#977D70]">
              Hay una carta para ti
            </span>
          </motion.button>
        ) : (
          <motion.div
            key="open-letter"
            initial={{ opacity: 0, y: 60, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="max-h-[min(58dvh,540px)] overflow-y-auto overscroll-contain pr-1">
              <LetterPaper letter={stop.letter} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
