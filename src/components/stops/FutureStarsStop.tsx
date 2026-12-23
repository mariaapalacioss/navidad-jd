import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Music } from 'lucide-react';
import type { StopData } from '../../data/christmas';

interface FutureStarsStopProps {
  stop: StopData;
}

export function FutureStarsStop({ stop }: FutureStarsStopProps) {
  const dreams = stop.dreams ?? [];
  const [discoveredIds, setDiscoveredIds] = useState<string[]>([]);

  const toggleDream = (id: string) => {
    setDiscoveredIds((prev) =>
      prev.includes(id) ? prev : [...prev, id]
    );
  };

  return (
    <div className="space-y-6">
      <p className="text-center text-sm leading-relaxed text-[#795F53]">
        {stop.dreamsIntro ?? stop.introNote}
      </p>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {dreams.map((dream, idx) => {
          const isOpen = discoveredIds.includes(dream.id);
          return (
            <motion.button
              key={dream.id}
              type="button"
              onClick={() => toggleDream(dream.id)}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.06 }}
              className={`relative flex min-h-[148px] flex-col justify-center rounded-3xl border p-5 text-left transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#AD3B49] ${
                isOpen
                  ? 'scrapbook-card border-[#D9B68F]'
                  : 'border-[#D9B68F]/60 bg-[#FAF1E2] hover:bg-[#F5E8D3]'
              }`}
            >
              <AnimatePresence mode="wait">
                {!isOpen ? (
                  <motion.div
                    key="star-closed"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="flex flex-col items-center text-center"
                  >
                    <img
                      src="/assets/illustrations/christmas-star.svg"
                      alt="Estrella navideña"
                      className="sticker-shadow h-16 w-16 object-contain"
                    />
                    <span className="mt-2 font-serif-vintage text-base font-semibold text-[#AD3B49]">
                      {dream.category}
                    </span>
                    <span className="text-xs text-[#977D70]">
                      Toca esta estrella
                    </span>
                  </motion.div>
                ) : (
                  <motion.div
                    key="star-open"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-1.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full bg-[#EAC8C7]/45 px-2.5 py-0.5 text-[11px] font-medium tracking-wide text-[#AD3B49] uppercase">
                        {dream.category}
                      </span>
                      <img
                        src="/assets/illustrations/christmas-star.svg"
                        alt=""
                        aria-hidden="true"
                        className="h-6 w-6 object-contain opacity-80"
                      />
                    </div>
                    <h3 className="font-serif-vintage text-xl font-semibold text-[#795F53]">
                      {dream.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#795F53]">
                      {dream.note}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>
          );
        })}
      </div>

      {stop.specialSong?.externalUrl && (
        <div className="scrapbook-card rounded-3xl p-5">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#EAC8C7]/45 text-[#AD3B49]">
                <Music className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs tracking-wider text-[#977D70] uppercase">
                  Canción para este tramo
                </p>
                <p className="font-serif-vintage text-xl font-semibold text-[#795F53]">
                  {stop.specialSong.title}
                </p>
                <p className="text-xs text-[#977D70]">
                  {stop.specialSong.artist} · {stop.specialSong.note}
                </p>
              </div>
            </div>

            <a
                href={stop.specialSong.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-full bg-[#AD3B49] px-5 py-2.5 text-sm font-medium text-[#FBF5E9] transition-colors hover:bg-[#8B2B37]"
              >
                <span>Escuchar canción</span>
                <ExternalLink className="h-4 w-4" />
              </a>
          </div>
        </div>
      )}
    </div>
  );
}
