import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  ExternalLink,
  Lock,
  MapPin,
  Navigation,
  X,
} from 'lucide-react';
import { CHRISTMAS_CONFIG, type StopData } from '../data/christmas';
import { formatDistance } from '../utils/geo';
import { EnvelopeLetterStop } from './stops/EnvelopeLetterStop';
import { PolaroidGalleryStop } from './stops/PolaroidGalleryStop';
import { CakeBoxStop } from './stops/CakeBoxStop';
import { UnfoldLetterStop } from './stops/UnfoldLetterStop';
import { FutureStarsStop } from './stops/FutureStarsStop';
import { FinalReveal } from './final/FinalReveal';
import { StopPrelude } from './StopPrelude';
import { WelcomeMemoriesStop } from './stops/WelcomeMemoriesStop';
import { googleMapsDirectionsTo } from '../utils/maps';

interface StopModalProps {
  stop: StopData;
  nextStop: StopData | null;
  isUnlocked: boolean;
  isCompleted: boolean;
  homeMode: boolean;
  distanceMeters: number | null;
  isWithinRadius: boolean;
  isGeolocationActive: boolean;
  onRequestGeolocation: () => void;
  onManualArrival: (stopId: string) => void;
  onCompleteStop: (stopId: string) => void;
  onClose: () => void;
}

export function StopModal({
  stop,
  nextStop,
  isUnlocked,
  isCompleted,
  homeMode,
  distanceMeters,
  isWithinRadius,
  isGeolocationActive,
  onRequestGeolocation,
  onManualArrival,
  onCompleteStop,
  onClose,
}: StopModalProps) {
  const [preludeDone, setPreludeDone] = useState(false);

  useEffect(() => {
    setPreludeDone(false);
  }, [stop.id]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const canViewSurprise = homeMode || isUnlocked || isWithinRadius;
  const radius = CHRISTMAS_CONFIG.unlockOptions.unlockRadiusMeters;

  const nextDirectionsUrl = nextStop
    ? googleMapsDirectionsTo(nextStop.coordinates, nextStop.placeName)
    : null;
  const arriveHereUrl = googleMapsDirectionsTo(
    stop.coordinates,
    stop.placeName
  );

  const renderStopExperience = () => {
    switch (stop.interactionType) {
      case 'welcome-memories':
        return <WelcomeMemoriesStop stop={stop} />;
      case 'envelope-letter':
        return <EnvelopeLetterStop stop={stop} />;
      case 'polaroid-gallery':
        return <PolaroidGalleryStop stop={stop} />;
      case 'cake-box':
        return <CakeBoxStop stop={stop} />;
      case 'unfold-letter':
        return <UnfoldLetterStop stop={stop} />;
      case 'future-stars':
        return <FutureStarsStop stop={stop} />;
      default:
        return null;
    }
  };

  if (stop.finalGift && canViewSurprise && preludeDone) {
    return (
      <FinalReveal
        stop={stop}
        gift={stop.finalGift}
        onComplete={onCompleteStop}
        onClose={onClose}
      />
    );
  }

  const showPrelude = canViewSurprise && stop.prelude && !preludeDone;
  const showExperience =
    canViewSurprise && (!stop.prelude || preludeDone) && !stop.finalGift;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[1000] flex items-end justify-center bg-[#4E3B33]/45 p-0 backdrop-blur-[2px] sm:items-center sm:p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="stop-modal-title"
    >
      <motion.div
        initial={{ y: '100%', opacity: 0.8 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: '100%', opacity: 0 }}
        transition={{ type: 'spring', damping: 28, stiffness: 260 }}
        onClick={(e) => e.stopPropagation()}
        className="paper-texture relative flex max-h-[92dvh] w-full max-w-2xl flex-col overflow-hidden rounded-t-[30px] border border-[#D9B68F]/70 shadow-2xl sm:rounded-[30px]"
      >
        {/* Cabecera fija */}
        <header className="flex items-start justify-between gap-3 border-b border-[#D9B68F]/45 bg-[#FFFDF8]/90 px-5 pt-5 pb-4 sm:px-7">
          <div className="flex items-center gap-3.5">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[#D9B68F]/60 bg-[#FBF5E9] p-1.5 shadow-xs">
              <img
                src={stop.illustration}
                alt={stop.illustrationAlt}
                className="h-full w-full object-contain"
              />
            </div>
            <div>
              <p className="text-[11px] font-medium tracking-[0.2em] text-[#AD3B49] uppercase">
                Parada {stop.order} · {stop.placeName}
              </p>
              <h2
                id="stop-modal-title"
                className="font-serif-vintage text-2xl leading-tight font-semibold text-[#795F53] sm:text-3xl"
              >
                {stop.title}
              </h2>
              <p className="text-xs text-[#977D70]">{stop.subtitle}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar parada"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#D9B68F]/50 bg-[#FBF5E9] text-[#795F53] transition-colors hover:bg-[#EAC8C7]/40 hover:text-[#AD3B49]"
          >
            <X className="h-5 w-5" />
          </button>
        </header>

        {/* Contenido scrollable */}
        <div
          className="flex-1 overflow-y-auto px-5 py-5 sm:px-7 sm:py-6"
          style={{ paddingBottom: 'max(1.5rem, var(--safe-bottom))' }}
        >
          {/* Barra de ubicación y Google Maps */}
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2.5 rounded-2xl border border-[#D9B68F]/50 bg-[#FFFDF8] px-4 py-3 text-xs text-[#795F53]">
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 shrink-0 text-[#AD3B49]" />
              <span>{stop.address}</span>
            </div>

            <div className="flex items-center gap-2">
              {distanceMeters !== null && (
                <span
                  className={`rounded-full px-2.5 py-1 font-medium ${
                    isWithinRadius
                      ? 'bg-[#A9B59B]/30 text-[#59684B]'
                      : 'bg-[#F4E9D5] text-[#795F53]'
                  }`}
                >
                  A {formatDistance(distanceMeters)}
                </span>
              )}

              {canViewSurprise && nextDirectionsUrl ? (
                <a
                  href={nextDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[34px] items-center gap-1.5 rounded-full bg-[#AD3B49] px-3 py-1 font-medium text-[#FBF5E9] transition-colors hover:bg-[#8B2B37]"
                >
                  <span>Cómo llegar</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              ) : (
                <a
                  href={stop.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[34px] items-center gap-1.5 rounded-full bg-[#FBF5E9] px-3 py-1 font-medium text-[#AD3B49] ring-1 ring-[#AD3B49]/30 transition-colors hover:bg-[#EAC8C7]/35"
                >
                  <span>Ver en Maps</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </div>

          {/* Estado bloqueado vs desbloqueado */}
          {!canViewSurprise ? (
            <div className="scrapbook-card mx-auto max-w-md rounded-3xl p-6 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#EAC8C7]/45 text-[#AD3B49]">
                <Lock className="h-5 w-5" />
              </div>
              <h3 className="font-serif-vintage mt-3 text-2xl font-semibold text-[#795F53]">
                Esta sorpresa te espera aquí
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#795F53]">
                Completa la parada anterior o acércate a menos de{' '}
                <strong>{radius} metros</strong> de {stop.placeName} para
                desbloquearla automáticamente.
              </p>

              <div className="mt-5 flex flex-col gap-2.5">
                {!isGeolocationActive && (
                  <button
                    type="button"
                    onClick={onRequestGeolocation}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#AD3B49] px-5 py-2.5 text-sm font-medium text-[#FBF5E9] transition-colors hover:bg-[#8B2B37]"
                  >
                    <Navigation className="h-4 w-4" />
                    <span>Comprobar mi cercanía con GPS</span>
                  </button>
                )}

                {CHRISTMAS_CONFIG.unlockOptions.allowManualUnlock && (
                  <button
                    type="button"
                    onClick={() => onManualArrival(stop.id)}
                    className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-[#AD3B49]/40 bg-[#FBF5E9] px-5 py-2.5 text-sm font-medium text-[#AD3B49] transition-colors hover:bg-[#EAC8C7]/35"
                  >
                    Ya llegué · Abrir manualmente
                  </button>
                )}

                <a
                  href={arriveHereUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#AD3B49] px-5 py-2.5 text-sm font-medium text-[#FBF5E9] transition-colors hover:bg-[#8B2B37]"
                >
                  <MapPin className="h-4 w-4" />
                  Cómo llegar aquí
                </a>
              </div>
            </div>
          ) : showPrelude && stop.prelude ? (
            <div className="space-y-6">
              <StopPrelude prelude={stop.prelude} />
              <div className="border-t border-[#D9B68F]/45 pt-5 text-center">
                <button
                  type="button"
                  onClick={() => setPreludeDone(true)}
                  className="font-serif-vintage inline-flex min-h-[48px] items-center justify-center rounded-full bg-[#AD3B49] px-8 text-xl font-semibold text-[#FBF5E9] shadow-sm transition-colors hover:bg-[#8B2B37]"
                >
                  Ver mi sorpresa
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              {showExperience && renderStopExperience()}

              {/* Acción de completar parada */}
              <div className="border-t border-[#D9B68F]/45 pt-5 text-center">
                {isCompleted ? (
                  <div className="inline-flex items-center gap-2 rounded-full bg-[#A9B59B]/25 px-5 py-2.5 text-sm font-medium text-[#556347]">
                    <CheckCircle2 className="h-4 w-4" />
                    <span>
                      {stop.order < CHRISTMAS_CONFIG.stops.length
                        ? 'Parada completada · Siguiente parada desbloqueada'
                        : 'Recorrido completado · Feliz Navidad'}
                    </span>
                  </div>
                ) : showExperience ? (
                  <button
                    type="button"
                    onClick={() => onCompleteStop(stop.id)}
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#A9B59B] px-7 py-3 font-serif-vintage text-xl font-semibold text-[#FFFDF8] shadow-sm transition-colors hover:bg-[#7F8E6F] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7F8E6F]"
                  >
                    <CheckCircle2 className="h-5 w-5" />
                    <span>
                      {stop.order < CHRISTMAS_CONFIG.stops.length
                        ? 'Completar parada y desbloquear la siguiente'
                        : 'Guardar este recuerdo navideño'}
                    </span>
                  </button>
                ) : null}
              </div>
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}
