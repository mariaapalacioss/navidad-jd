import type { CSSProperties, PointerEvent } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion';
import type { CandlePosition } from '../../data/christmas';

interface GiftTicketProps {
  imageUrl: string;
  alt: string;
  candles: CandlePosition[];
  isLit: boolean;
  isInteractive: boolean;
}

const SPRING = { stiffness: 120, damping: 16, mass: 0.6 };

export function GiftTicket({
  imageUrl,
  alt,
  candles,
  isLit,
  isInteractive,
}: GiftTicketProps) {
  const pointerX = useMotionValue(0.5);
  const pointerY = useMotionValue(0.5);
  const smoothX = useSpring(pointerX, SPRING);
  const smoothY = useSpring(pointerY, SPRING);
  const rotateY = useTransform(smoothX, [0, 1], [-11, 11]);
  const rotateX = useTransform(smoothY, [0, 1], [9, -9]);
  const lightX = useTransform(smoothX, [0, 1], [0, 100]);
  const lightY = useTransform(smoothY, [0, 1], [0, 100]);
  const sheen = useMotionTemplate`radial-gradient(circle at ${lightX}% ${lightY}%, rgba(255,240,205,0.42), rgba(255,240,205,0) 48%)`;

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!isInteractive) {
      return;
    }
    const bounds = event.currentTarget.getBoundingClientRect();
    pointerX.set((event.clientX - bounds.left) / bounds.width);
    pointerY.set((event.clientY - bounds.top) / bounds.height);
  };

  const resetTilt = () => {
    pointerX.set(0.5);
    pointerY.set(0.5);
  };

  const mask: CSSProperties = {
    maskImage: `url(${imageUrl})`,
    maskSize: '100% 100%',
    WebkitMaskImage: `url(${imageUrl})`,
    WebkitMaskSize: '100% 100%',
  };

  return (
    <div
      className={isInteractive ? 'ticket-float' : undefined}
      style={{ perspective: 900, touchAction: 'pan-y' }}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
      onPointerUp={resetTilt}
      onPointerCancel={resetTilt}
    >
      <motion.div
        className="relative"
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
      >
        <img
          src={imageUrl}
          alt={alt}
          width={1024}
          height={1536}
          draggable={false}
          className="ticket-shadow block h-auto w-full select-none"
        />

        {isLit && (
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            {candles.map((candle, index) => (
              <span
                key={`${candle.x}-${candle.y}`}
                className="candle-glow"
                style={{
                  left: `${candle.x}%`,
                  top: `${candle.y}%`,
                  animationDuration: `${1.7 + (index % 5) * 0.37}s`,
                  animationDelay: `${-(index % 7) * 0.31}s`,
                }}
              />
            ))}
          </div>
        )}

        {isInteractive && (
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{ background: sheen, ...mask }}
          />
        )}
      </motion.div>
    </div>
  );
}
