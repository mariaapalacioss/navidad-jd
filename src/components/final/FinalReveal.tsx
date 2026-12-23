import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Download, ExternalLink, MapPin, X } from 'lucide-react';
import type { FinalGift, StopData } from '../../data/christmas';
import { useSpotifySong } from '../../hooks/useSpotifySong';
import { saveImage } from '../../utils/saveImage';
import { getArriveHereDirectionsUrl } from '../../utils/maps';
import { LetterPaper } from '../LetterPaper';
import { GiftTicket } from './GiftTicket';
import { GoldenSparkles } from './GoldenSparkles';
import { SatinEnvelope, type RevealStage } from './SatinEnvelope';

interface FinalRevealProps {
  stop: StopData;
  gift: FinalGift;
  onComplete: (stopId: string) => void;
  onClose: () => void;
}

type NarrativePhase = 'letter' | 'teaser' | 'gift';

const NEXT_STAGE: Partial<Record<RevealStage, [RevealStage, number]>> = {
  untying: ['opening', 1150],
  opening: ['rising', 900],
  rising: ['revealed', 2100],
};

const TICKET_POSES = {
  inside: { scale: 0.4, y: '0%', rotate: 0 },
  rising: { scale: 0.42, y: '-36%', rotate: -5 },
  revealed: { scale: 1, y: '0%', rotate: 0 },
};

export function FinalReveal({ stop, gift, onComplete, onClose }: FinalRevealProps) {
  const [narrative, setNarrative] = useState<NarrativePhase>('letter');
  const [teaserDone, setTeaserDone] = useState(false);
  const [stage, setStage] = useState<RevealStage>('closed');
  const [saveError, setSaveError] = useState(false);
  const imageFileRef = useRef<File | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const song = useSpotifySong(
    gift.song.spotifyTrackId,
    gift.song.introOnlyStopMs
  );
  const isRevealed = stage === 'revealed';
  const letter = stop.letter;

  useEffect(() => {
    const next = NEXT_STAGE[stage];
    if (!next) {
      return;
    }
    const timer = window.setTimeout(
      () => setStage(next[0]),
      prefersReducedMotion ? 60 : next[1]
    );
    return () => window.clearTimeout(timer);
  }, [stage, prefersReducedMotion]);

  useEffect(() => {
    if (isRevealed) {
      onComplete(stop.id);
    }
  }, [isRevealed, onComplete, stop.id]);

  useEffect(() => {
    if (narrative !== 'teaser' || teaserDone) {
      return;
    }
    const delay = prefersReducedMotion ? 400 : 5200;
    const timer = window.setTimeout(() => {
      setTeaserDone(true);
      setNarrative('gift');
    }, delay);
    return () => window.clearTimeout(timer);
  }, [narrative, teaserDone, prefersReducedMotion]);

  useEffect(() => {
    let isCancelled = false;
    fetch(gift.ticketDownloadUrl)
      .then((response) => (response.ok ? response.blob() : Promise.reject()))
      .then((blob) => {
        if (!isCancelled) {
          imageFileRef.current = new File([blob], gift.ticketFileName, {
            type: blob.type,
          });
        }
      })
      .catch(() => undefined);
    return () => {
      isCancelled = true;
    };
  }, [gift.ticketDownloadUrl, gift.ticketFileName]);

  const handleOpenGift = () => {
    if (stage !== 'closed' || narrative !== 'gift') {
      return;
    }
    song.play();
    setStage('untying');
  };

  const handleSave = async () => {
    setSaveError(false);
    try {
      await saveImage(
        imageFileRef.current,
        gift.ticketDownloadUrl,
        gift.ticketFileName
      );
    } catch {
      setSaveError(true);
    }
  };

  const pose =
    stage === 'revealed'
      ? TICKET_POSES.revealed
      : stage === 'rising'
        ? TICKET_POSES.rising
        : TICKET_POSES.inside;

  const teaserWords = gift.surpriseTeaser.split(' ');

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="final-reveal-title"
      className={`final-reveal fixed inset-0 z-[1000] overflow-x-hidden ${
        narrative === 'letter' || isRevealed ? 'overflow-y-auto' : 'overflow-y-hidden'
      }`}
    >
      <motion.div
        aria-hidden="true"
        className="final-warmth pointer-events-none fixed inset-0"
        initial={false}
        animate={{ opacity: narrative === 'gift' && stage !== 'closed' ? 1 : narrative === 'letter' ? 0.35 : 0.55 }}
        transition={{ duration: 2.4 }}
      />

      <button
        type="button"
        onClick={onClose}
        aria-label="Cerrar regalo"
        className="fixed right-4 z-30 flex h-11 w-11 items-center justify-center rounded-full border border-[#D9B68F]/60 bg-[#FFFDF8]/90 text-[#795F53]"
        style={{ top: 'max(1rem, var(--safe-top))' }}
      >
        <X className="h-5 w-5" />
      </button>

      {narrative === 'letter' && letter && (
        <div
          className="relative mx-auto flex min-h-full max-w-xl flex-col px-5"
          style={{
            paddingTop: 'calc(max(1rem, var(--safe-top)) + 3.25rem)',
            paddingBottom: 'calc(max(1.5rem, var(--safe-bottom)) + 1rem)',
          }}
        >
          <header className="mb-4 text-center">
            <p className="text-[11px] font-medium tracking-[0.2em] text-[#AD3B49] uppercase">
              Parada {stop.order} · {stop.placeName}
            </p>
            <h2
              id="final-reveal-title"
              className="font-serif-vintage text-2xl leading-tight font-semibold text-[#795F53] sm:text-3xl"
            >
              {stop.title}
            </h2>
            <p className="mt-1 text-xs text-[#977D70]">{stop.subtitle}</p>
          </header>

          <p className="mb-4 text-center text-sm leading-relaxed text-[#795F53]">
            {stop.introNote}
          </p>

          <LetterPaper letter={letter} className="shadow-md" />

          <div className="mt-6 flex flex-col items-center gap-3 pb-4">
            <button
              type="button"
              onClick={() => setNarrative('teaser')}
              className="font-serif-vintage inline-flex min-h-[48px] items-center justify-center rounded-full bg-[#AD3B49] px-8 text-xl font-semibold text-[#FBF5E9] shadow-sm transition-colors hover:bg-[#8B2B37]"
            >
              Seguir leyendo
            </button>
            <a
              href={getArriveHereDirectionsUrl(stop)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 text-sm text-[#AD3B49] underline underline-offset-4"
            >
              <MapPin className="h-4 w-4" />
              Estoy en el {stop.placeName}
            </a>
          </div>
        </div>
      )}

      {narrative === 'teaser' && (
        <div
          className="relative mx-auto flex min-h-full max-w-lg flex-col items-center justify-center px-6 text-center"
          style={{
            paddingTop: 'calc(max(1rem, var(--safe-top)) + 3rem)',
            paddingBottom: 'max(2rem, var(--safe-bottom))',
          }}
        >
          <motion.p
            className="font-handwriting text-[26px] leading-relaxed text-[#AD3B49] sm:text-[30px]"
            initial="hidden"
            animate="visible"
            variants={{
              visible: { transition: { staggerChildren: prefersReducedMotion ? 0.02 : 0.14 } },
            }}
          >
            {teaserWords.map((word, index) => (
              <motion.span
                key={index}
                variants={{
                  hidden: { opacity: 0, y: 6 },
                  visible: { opacity: 1, y: 0 },
                }}
                transition={{ duration: 0.65 }}
                className="inline-block"
              >
                {word}&nbsp;
              </motion.span>
            ))}
          </motion.p>
          {prefersReducedMotion && (
            <button
              type="button"
              onClick={() => {
                setTeaserDone(true);
                setNarrative('gift');
              }}
              className="mt-8 text-sm text-[#AD3B49] underline underline-offset-4"
            >
              Continuar
            </button>
          )}
        </div>
      )}

      {narrative === 'gift' && (
        <div
          className="relative mx-auto flex min-h-full max-w-xl flex-col items-center px-5"
          style={{
            paddingTop: 'calc(max(1rem, var(--safe-top)) + 3.25rem)',
            paddingBottom: 'calc(max(1.5rem, var(--safe-bottom)) + 9rem)',
          }}
        >
          <h2
            id="final-reveal-title"
            className="font-handwriting text-center text-[32px] leading-tight text-[#AD3B49] sm:text-4xl"
          >
            {gift.envelopeNote}
          </h2>

          <div className="gift-stage relative mt-4 flex w-full items-center justify-center">
            <SatinEnvelope stage={stage}>
              <div className="ticket-anchor" style={{ zIndex: 3 }}>
                <motion.div
                  initial={false}
                  animate={{ ...pose, opacity: stage === 'closed' ? 0 : 1 }}
                  transition={{
                    duration: stage === 'rising' ? 2 : 1.5,
                    ease: [0.3, 0, 0.15, 1],
                    opacity: { duration: 0.2 },
                  }}
                  className="relative"
                  aria-hidden={!isRevealed}
                >
                  <GiftTicket
                    imageUrl={gift.ticketImageUrl}
                    alt={gift.ticketAlt}
                    candles={gift.candles}
                    isLit={isRevealed}
                    isInteractive={isRevealed && !prefersReducedMotion}
                  />
                  {isRevealed && <GoldenSparkles />}
                </motion.div>
              </div>
            </SatinEnvelope>
          </div>

          {stage === 'closed' && (
            <motion.div
              className="mt-6 flex flex-col items-center gap-4 text-center"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.7 }}
            >
              <button
                type="button"
                onClick={handleOpenGift}
                className="font-serif-vintage inline-flex min-h-[52px] items-center justify-center rounded-full bg-[#AD3B49] px-7 text-lg font-semibold text-[#FBF5E9] shadow-[0_10px_24px_-8px_rgba(173,59,73,0.55)] transition-colors hover:bg-[#8B2B37]"
              >
                {gift.surpriseButtonLabel}
              </button>
              <p className="font-serif-vintage text-base text-[#977D70] italic">
                Un sobre cerrado con lacito rojo te espera
              </p>
            </motion.div>
          )}

          {isRevealed && (
            <>
              <motion.div
                className="mt-8 max-w-md space-y-4 text-center"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: prefersReducedMotion ? 0 : 1.4, duration: 0.9 }}
              >
                {gift.ticketMessage.map((paragraph, index) => (
                  <p
                    key={index}
                    className="font-serif-vintage text-[19px] leading-relaxed text-[#795F53]"
                  >
                    {paragraph}
                  </p>
                ))}
              </motion.div>

              <motion.p
                className="font-handwriting mt-8 max-w-sm text-center text-[22px] leading-snug text-[#AD3B49]"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: prefersReducedMotion ? 0 : 2.2, duration: 1 }}
              >
                {gift.closingFooter}
              </motion.p>

              <motion.div
                className="mt-7 flex flex-col items-center gap-3"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: prefersReducedMotion ? 0 : 3, duration: 0.9 }}
              >
                <button
                  type="button"
                  onClick={handleSave}
                  className="font-serif-vintage inline-flex min-h-[52px] items-center gap-2.5 rounded-full bg-[#AD3B49] px-8 text-xl font-semibold text-[#FBF5E9] shadow-[0_10px_24px_-8px_rgba(173,59,73,0.6)] transition-colors hover:bg-[#8B2B37]"
                >
                  <Download className="h-5 w-5" />
                  Guardar mi entrada
                </button>
                {saveError && (
                  <p role="alert" className="text-center text-sm text-[#795F53]">
                    No se pudo guardar. Mantén pulsada la entrada para guardarla.
                  </p>
                )}
                {gift.officialTicketPdfUrl && (
                  <a
                    href={gift.officialTicketPdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 text-sm text-[#AD3B49] underline underline-offset-4"
                  >
                    Ver la entrada oficial
                    <ExternalLink className="h-4 w-4" />
                  </a>
                )}
              </motion.div>
            </>
          )}
        </div>
      )}

      <section
        aria-label={`Canción: ${gift.song.title}, ${gift.song.artist}`}
        className={`fixed inset-x-0 bottom-0 z-30 mx-auto max-w-md px-4 transition-opacity duration-700 ${
          narrative === 'gift' && stage !== 'closed' ? 'opacity-100' : 'invisible opacity-0'
        }`}
        style={{ paddingBottom: 'max(0.75rem, var(--safe-bottom))' }}
      >
        {isRevealed && !song.isPlaying && (
          <a
            href={`https://open.spotify.com/track/${gift.song.spotifyTrackId}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mx-auto mb-2 flex min-h-[40px] w-fit items-center gap-2 rounded-full border border-[#D9B68F]/60 bg-[#FFFDF8]/95 px-4 text-sm text-[#AD3B49]"
          >
            Escuchar en mi Spotify
            <ExternalLink className="h-4 w-4" />
          </a>
        )}
        <div
          ref={song.mountRef}
          className="song-player min-h-[80px] overflow-hidden rounded-xl shadow-[0_10px_26px_-10px_rgba(121,60,60,0.55)]"
        />
      </section>
    </motion.div>
  );
}