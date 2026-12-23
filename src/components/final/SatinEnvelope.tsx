import type { ReactNode } from 'react';
import { motion } from 'framer-motion';

export type RevealStage = 'closed' | 'untying' | 'opening' | 'rising' | 'revealed';

interface SatinEnvelopeProps {
  stage: RevealStage;
  children: ReactNode;
}

const EASE = [0.45, 0, 0.2, 1] as const;

export function SatinEnvelope({ stage, children }: SatinEnvelopeProps) {
  const isTied = stage === 'closed';
  const isFlapOpen = stage !== 'closed' && stage !== 'untying';
  const isGone = stage === 'revealed';
  const fade = {
    animate: { opacity: isGone ? 0 : 1, y: isGone ? 90 : 0 },
    transition: { duration: 0.9, ease: EASE },
  };

  return (
    <div className="gift-envelope">
      <motion.div {...fade} className="envelope-back" style={{ zIndex: 1 }} />

      <motion.div
        {...fade}
        className="absolute inset-x-0 top-0 h-[58%]"
        style={{ zIndex: isFlapOpen ? 2 : 5, perspective: 900 }}
      >
        <motion.svg
          viewBox="0 0 360 138"
          preserveAspectRatio="none"
          className="h-full w-full overflow-visible"
          style={{ transformOrigin: '50% 0%' }}
          initial={false}
          animate={{ rotateX: isFlapOpen ? 180 : 0 }}
          transition={{ duration: 0.95, ease: EASE }}
        >
          <path
            d="M6 1H354Q360 1 356 7L192 131Q180 140 168 131L4 7Q0 1 6 1Z"
            fill={isFlapOpen ? '#F3DAD7' : '#FFF9EC'}
            stroke="#DDBF9B"
            strokeWidth="1.5"
            style={{ transition: 'fill 0.5s ease 0.3s' }}
          />
        </motion.svg>
      </motion.div>

      {/* La entrada vive entre el fondo y el bolsillo del sobre */}
      {children}

      <motion.svg
        {...fade}
        viewBox="0 0 360 238"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
        style={{ zIndex: 4 }}
      >
        <path
          d="M0 12L180 142L360 12V224Q360 238 346 238H14Q0 238 0 224Z"
          fill="#FCF3E2"
          stroke="#DDBF9B"
          strokeWidth="1.5"
        />
        <path
          d="M6 234L150 121M354 234L210 121"
          stroke="#E6CDAD"
          strokeWidth="1.5"
          fill="none"
        />
      </motion.svg>

      {/* Cintas de satén: se retiran hacia los lados al desatar */}
      <motion.span
        className="satin-ribbon-h"
        initial={false}
        animate={{ scaleX: isTied ? 1 : 0, opacity: isTied ? 1 : 0 }}
        transition={{ duration: 0.75, delay: isTied ? 0 : 0.35, ease: EASE }}
      />
      <motion.span
        className="satin-ribbon-v"
        initial={false}
        animate={{ scaleY: isTied ? 1 : 0, opacity: isTied ? 1 : 0 }}
        transition={{ duration: 0.75, delay: isTied ? 0 : 0.35, ease: EASE }}
      />

      <div className="satin-bow">
        <svg viewBox="0 0 200 150" className="h-full w-full overflow-visible">
          <defs>
            <linearGradient id="satin" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#C9505F" />
              <stop offset="0.35" stopColor="#E58A94" />
              <stop offset="0.55" stopColor="#AD3B49" />
              <stop offset="1" stopColor="#7D2431" />
            </linearGradient>
          </defs>
          <motion.g
            initial={false}
            animate={isTied ? { x: 0, y: 0, rotate: 0, opacity: 1 } : { x: -46, y: 74, rotate: -38, opacity: 0 }}
            transition={{ duration: 1, ease: EASE }}
          >
            <path d="M96 66C78 96 62 118 40 140L62 134L70 148C88 122 98 96 104 70Z" fill="url(#satin)" />
          </motion.g>
          <motion.g
            initial={false}
            animate={isTied ? { x: 0, y: 0, rotate: 0, opacity: 1 } : { x: 46, y: 74, rotate: 38, opacity: 0 }}
            transition={{ duration: 1, ease: EASE }}
          >
            <path d="M104 66C122 96 138 118 160 140L138 134L130 148C112 122 102 96 96 70Z" fill="url(#satin)" />
          </motion.g>
          <motion.path
            d="M98 62C70 14 14 6 12 44C10 82 66 84 98 66Z"
            fill="url(#satin)"
            style={{ transformOrigin: '98px 64px', transformBox: 'view-box' }}
            initial={false}
            animate={{ scaleX: isTied ? 1 : 0.1, scaleY: isTied ? 1 : 0.5, opacity: isTied ? 1 : 0 }}
            transition={{ duration: 0.7, ease: EASE }}
          />
          <motion.path
            d="M102 62C130 14 186 6 188 44C190 82 134 84 102 66Z"
            fill="url(#satin)"
            style={{ transformOrigin: '102px 64px', transformBox: 'view-box' }}
            initial={false}
            animate={{ scaleX: isTied ? 1 : 0.1, scaleY: isTied ? 1 : 0.5, opacity: isTied ? 1 : 0 }}
            transition={{ duration: 0.7, ease: EASE }}
          />
        </svg>
        <motion.img
          src="/assets/illustrations/wax-seal.svg"
          alt=""
          className="absolute top-[43%] left-1/2 w-[34%]"
          initial={false}
          animate={{
            x: '-50%',
            y: isTied ? '-50%' : '40%',
            scale: isTied ? 1 : 0.7,
            opacity: isTied ? 1 : 0,
          }}
          transition={{ duration: 0.6, delay: isTied ? 0 : 0.45, ease: EASE }}
        />
      </div>
    </div>
  );
}
