import { useState } from 'react';
import { motion } from 'framer-motion';
import { Camera, Play } from 'lucide-react';
import type { StopData } from '../../data/christmas';

interface PolaroidGalleryStopProps {
  stop: StopData;
  hideIntro?: boolean;
}

export function PolaroidGalleryStop({
  stop,
  hideIntro = false,
}: PolaroidGalleryStopProps) {
  const polaroids = stop.polaroids ?? [];
  const [revealedIds, setRevealedIds] = useState<string[]>([]);

  const toggleReveal = (id: string) => {
    setRevealedIds((prev) =>
      prev.includes(id) ? prev : [...prev, id]
    );
  };

  const revealAll = () => {
    setRevealedIds(polaroids.map((p) => p.id));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        {!hideIntro && (
          <p className="text-sm leading-relaxed text-[#795F53]">
            {stop.galleryIntro ?? stop.introNote}
          </p>
        )}
        {revealedIds.length < polaroids.length && (
          <button
            type="button"
            onClick={revealAll}
            className="text-xs font-medium text-[#AD3B49] underline underline-offset-4 hover:text-[#8B2B37]"
          >
            Revelar todas ({revealedIds.length}/{polaroids.length})
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {polaroids.map((photo, index) => {
          const isRevealed = revealedIds.includes(photo.id);
          const isReserved = Boolean(photo.isReserved);
          const isVideo = photo.mediaType === 'video' && Boolean(photo.videoUrl);
          const shellClass =
            'group relative flex flex-col bg-[#FFFDF8] p-3 pb-5 text-left shadow-[0_10px_24px_-12px_rgba(121,95,83,0.35)] ring-1 ring-[#D9B68F]/50 transition-transform hover:z-10 hover:scale-[1.02] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#AD3B49]';

          const polaroidBody = (
            <>
              <span
                aria-hidden="true"
                className="washi-tape absolute -top-2.5 left-1/2 h-4 w-16 -translate-x-1/2 rounded-xs"
              />
              <div className="relative aspect-square w-full overflow-hidden bg-[#EFE6D7]">
                {isVideo && isRevealed ? (
                  <video
                    src={photo.videoUrl}
                    className="h-full w-full object-cover"
                    controls
                    playsInline
                    preload="metadata"
                  />
                ) : (
                  <motion.img
                    src={photo.imageUrl}
                    alt={photo.caption}
                    loading="lazy"
                    animate={
                      isReserved
                        ? { filter: 'none', scale: 1 }
                        : {
                            filter: isRevealed
                              ? 'blur(0px) brightness(1) sepia(0.05)'
                              : 'blur(12px) brightness(0.75) sepia(0.35)',
                            scale: isRevealed ? 1 : 1.06,
                          }
                    }
                    transition={{ duration: 0.7, ease: 'easeOut' }}
                    className={`h-full w-full ${isReserved ? 'object-contain p-4' : 'object-cover'}`}
                  />
                )}
                {!isRevealed && !isReserved && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-[#795F53]/25 px-3 text-center">
                    {isVideo && (
                      <Play className="h-8 w-8 text-[#FBF5E9]/90" aria-hidden="true" />
                    )}
                    <span className="rounded-full bg-[#FBF5E9]/95 px-3.5 py-1.5 font-serif-vintage text-sm font-semibold text-[#AD3B49] shadow-sm">
                      {isVideo ? 'Toca para ver el video' : 'Toca para revelar'}
                    </span>
                  </div>
                )}
              </div>
              <div className="mt-3 flex items-baseline justify-between gap-2 px-1">
                <p className="font-handwriting text-lg leading-snug text-[#795F53]">
                  {isRevealed ? photo.caption : 'Recuerdo por revelar…'}
                </p>
                <span className="shrink-0 font-serif-vintage text-xs text-[#977D70]">
                  {photo.dateLabel}
                </span>
              </div>
            </>
          );

          const motionProps = {
            initial: { opacity: 0, y: 12 },
            animate: { opacity: 1, y: 0 },
            transition: { delay: index * 0.06 },
            style: { rotate: `${photo.rotation}deg` },
            className: shellClass,
          };

          if (isRevealed && isVideo) {
            return (
              <motion.div key={photo.id} {...motionProps}>
                {polaroidBody}
              </motion.div>
            );
          }

          return (
            <motion.button
              key={photo.id}
              type="button"
              onClick={() => toggleReveal(photo.id)}
              {...motionProps}
            >
              {polaroidBody}
            </motion.button>
          );
        })}
      </div>

      {stop.photoChallenge && (
        <div className="vichy-sage rounded-2xl border border-[#A9B59B]/60 p-4 sm:p-5">
          <div className="flex items-start gap-3">
            <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#FFFDF8] text-[#7F8E6F] shadow-xs">
              <Camera className="h-4 w-4" />
            </div>
            <div>
              <h3 className="font-serif-vintage text-lg font-semibold text-[#795F53]">
                {stop.photoChallenge.title}
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-[#795F53]">
                {stop.photoChallenge.description}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
