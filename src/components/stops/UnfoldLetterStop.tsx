import { useState } from 'react';
import { motion } from 'framer-motion';
import type { StopData } from '../../data/christmas';
import { LetterPaper } from '../LetterPaper';

interface UnfoldLetterStopProps {
  stop: StopData;
}

export function UnfoldLetterStop({ stop }: UnfoldLetterStopProps) {
  const [isOpen, setIsOpen] = useState(false);
  const letter = stop.letter;

  if (!letter) {
    return null;
  }

  return (
    <div className="space-y-5">
      <p className="text-center text-sm leading-relaxed text-[#795F53]">
        {stop.introNote}
      </p>

      {!isOpen ? (
        <motion.button
          type="button"
          onClick={() => setIsOpen(true)}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="scrapbook-card mx-auto flex w-full max-w-md flex-col items-center rounded-3xl px-6 py-9 text-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#AD3B49]"
        >
          <img
            src="/assets/illustrations/wax-seal.svg"
            alt="Sello de lacre rojo con corazón"
            className="sticker-shadow h-20 w-20 object-contain"
          />
          <span className="font-serif-vintage mt-4 text-2xl font-semibold text-[#AD3B49]">
            Romper el sello y desdoblar la carta
          </span>
          <span className="font-handwriting mt-1 text-lg text-[#977D70]">
            Léela despacio, sin prisa
          </span>
        </motion.button>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <LetterPaper
            letter={letter}
            className="max-h-[58dvh] overflow-y-auto"
          />
        </motion.div>
      )}
    </div>
  );
}
