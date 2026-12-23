import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import {
  Check,
  Home,
  Lock,
  Navigation,
  RotateCcw,
} from 'lucide-react';
import { CHRISTMAS_CONFIG, type StopData } from './data/christmas';
import { useJourneyProgress } from './hooks/useJourneyProgress';
import { useGeolocation } from './hooks/useGeolocation';
import { formatDistance, getDistanceInMeters } from './utils/geo';
import { WelcomeCard } from './components/WelcomeCard';
import { DepartureScreen } from './components/DepartureScreen';
import { JourneyFarewell } from './components/JourneyFarewell';
import { SevillaMap } from './components/SevillaMap';
import { StopModal } from './components/StopModal';
import { getNextStop } from './utils/maps';

export function App() {
  const {
    progress,
    openWelcome,
    startJourney,
    unlockStop,
    completeStop,
    toggleHomeMode,
    closeFarewell,
    allStopsCompleted,
    resetProgress,
  } = useJourneyProgress();

  const geo = useGeolocation();
  const [selectedStop, setSelectedStop] = useState<StopData | null>(null);

  // Calcular distancia actual a cada parada si el GPS está activo
  const distancesByStopId = useMemo(() => {
    const result: Record<string, number> = {};
    if (!geo.position) {
      return result;
    }
    CHRISTMAS_CONFIG.stops.forEach((stop) => {
      result[stop.id] = getDistanceInMeters(geo.position!, stop.coordinates);
    });
    return result;
  }, [geo.position]);

  // Desbloqueo automático al acercarse dentro del radio configurado (por defecto 100m)
  useEffect(() => {
    if (!geo.position) {
      return;
    }
    const radius = CHRISTMAS_CONFIG.unlockOptions.unlockRadiusMeters;
    CHRISTMAS_CONFIG.stops.forEach((stop) => {
      const distance = distancesByStopId[stop.id];
      if (
        typeof distance === 'number' &&
        distance <= radius &&
        !progress.unlockedStopIds.includes(stop.id)
      ) {
        unlockStop(stop.id);
      }
    });
  }, [geo.position, distancesByStopId, progress.unlockedStopIds, unlockStop]);

  const completedCount = progress.completedStopIds.length;
  const totalStops = CHRISTMAS_CONFIG.stops.length;

  const handleReset = () => {
    const confirmed = window.confirm(
      '¿Quieres reiniciar tu recorrido navideño desde el principio?'
    );
    if (confirmed) {
      setSelectedStop(null);
      geo.stopTracking();
      resetProgress();
    }
  };

  const showFarewell =
    allStopsCompleted &&
    !progress.hasClosedFarewell &&
    progress.hasStartedJourney;

  const selectedNextStop = selectedStop ? getNextStop(selectedStop) ?? null : null;

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence mode="wait">
        {!progress.hasOpenedWelcome ? (
          <WelcomeCard key="welcome" onOpenGift={openWelcome} />
        ) : !progress.hasStartedJourney ? (
          <DepartureScreen key="departure" onBeginJourney={startJourney} />
        ) : (
          <motion.div
            key="journey-map"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="paper-texture relative flex h-[100dvh] w-full flex-col overflow-hidden"
          >
            {/* Cabecera superior compacta */}
            <header
              className="z-20 border-b border-[#D9B68F]/55 bg-[#FFFDF8]/95 px-4 py-3 backdrop-blur-sm sm:px-6"
              style={{ paddingTop: 'max(0.75rem, var(--safe-top))' }}
            >
              <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-2.5">
                <div className="flex items-center gap-2.5">
                  <img
                    src="/assets/illustrations/red-bow.svg"
                    alt=""
                    aria-hidden="true"
                    className="h-9 w-9 object-contain"
                  />
                  <div>
                    <h1 className="font-serif-vintage text-xl leading-none font-semibold text-[#AD3B49] sm:text-2xl">
                      {CHRISTMAS_CONFIG.experienceName}
                    </h1>
                    <p className="mt-0.5 text-xs text-[#977D70]">
                      {completedCount} de {totalStops} paradas · Inicio sugerido{' '}
                      {CHRISTMAS_CONFIG.departure.suggestedStartTime}
                    </p>
                  </div>
                </div>

                {/* Controles: GPS, Modo desde casa, Reiniciar */}
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={
                      geo.status === 'active'
                        ? geo.stopTracking
                        : geo.startTracking
                    }
                    className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                      geo.status === 'active'
                        ? 'bg-[#A9B59B] text-[#FFFDF8]'
                        : 'border border-[#D9B68F] bg-[#FBF5E9] text-[#795F53] hover:border-[#AD3B49] hover:text-[#AD3B49]'
                    }`}
                  >
                    <Navigation className="h-3.5 w-3.5" />
                    <span>
                      {geo.status === 'active'
                        ? 'GPS activo'
                        : geo.status === 'requesting'
                          ? 'Ubicando…'
                          : 'Activar GPS'}
                    </span>
                  </button>

                  {CHRISTMAS_CONFIG.unlockOptions.allowHomeMode && (
                    <button
                      type="button"
                      onClick={toggleHomeMode}
                      aria-pressed={progress.homeMode}
                      aria-label="Modo desde casa"
                      title="Modo desde casa"
                      className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                        progress.homeMode
                          ? 'bg-[#AD3B49] text-[#FBF5E9]'
                          : 'border border-[#D9B68F] bg-[#FBF5E9] text-[#795F53] hover:border-[#AD3B49] hover:text-[#AD3B49]'
                      }`}
                    >
                      <Home className="h-3.5 w-3.5" />
                      <span className="hidden sm:inline">Desde casa</span>
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={handleReset}
                    title="Reiniciar recorrido"
                    aria-label="Reiniciar recorrido"
                    className="flex h-[38px] w-[38px] items-center justify-center rounded-full border border-[#D9B68F]/70 bg-[#FBF5E9] text-[#977D70] transition-colors hover:border-[#AD3B49] hover:text-[#AD3B49]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              {geo.errorMessage && (
                <p className="mx-auto mt-2 max-w-5xl rounded-xl bg-[#EAC8C7]/35 px-3 py-1.5 text-xs text-[#795F53]">
                  {geo.errorMessage}
                </p>
              )}
            </header>

            {/* Mapa interactivo de Sevilla */}
            <main className="relative flex-1">
              <SevillaMap
                stops={CHRISTMAS_CONFIG.stops}
                unlockedStopIds={progress.unlockedStopIds}
                completedStopIds={progress.completedStopIds}
                homeMode={progress.homeMode}
                userPosition={geo.position}
                userAccuracy={geo.accuracy}
                onSelectStop={setSelectedStop}
              />

              {/* Banner sutil cuando el modo desde casa está activo */}
              {progress.homeMode && (
                <div className="pointer-events-none absolute top-3 left-1/2 z-[450] -translate-x-1/2 rounded-full border border-[#D9B68F] bg-[#FFFDF8]/95 px-4 py-1.5 text-xs font-medium text-[#AD3B49] shadow-sm">
                  Modo desde casa activo · Todas las paradas disponibles
                </div>
              )}
            </main>

            {/* Carrusel inferior de paradas (navegación mobile-first) */}
            <nav
              aria-label="Lista de paradas del recorrido"
              className="z-20 border-t border-[#D9B68F]/55 bg-[#FFFDF8]/96 px-3 pt-3 pb-3 backdrop-blur-sm"
              style={{ paddingBottom: 'max(0.75rem, var(--safe-bottom))' }}
            >
              <div className="mx-auto flex max-w-5xl gap-2.5 overflow-x-auto pb-1">
                {CHRISTMAS_CONFIG.stops.map((stop) => {
                  const isCompleted = progress.completedStopIds.includes(stop.id);
                  const isUnlocked =
                    progress.homeMode ||
                    progress.unlockedStopIds.includes(stop.id);
                  const distance = distancesByStopId[stop.id];

                  return (
                    <button
                      key={stop.id}
                      type="button"
                      onClick={() => setSelectedStop(stop)}
                      className={`flex min-w-[190px] shrink-0 items-center gap-3 rounded-2xl border px-3 py-2.5 text-left transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#AD3B49] ${
                        isCompleted
                          ? 'border-[#A9B59B] bg-[#F7FAF4]'
                          : isUnlocked
                            ? 'border-[#AD3B49]/60 bg-[#FFFDF8] shadow-xs'
                            : 'border-[#D9B68F]/50 bg-[#FBF5E9]/75 opacity-80'
                      }`}
                    >
                      <div className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FBF5E9] p-1">
                        <img
                          src={stop.illustration}
                          alt=""
                          aria-hidden="true"
                          className="h-full w-full object-contain"
                        />
                        <span
                          className={`absolute -top-1.5 -right-1.5 flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-bold text-[#FFFDF8] ${
                            isCompleted
                              ? 'bg-[#A9B59B]'
                              : isUnlocked
                                ? 'bg-[#AD3B49]'
                                : 'bg-[#D9B68F]'
                          }`}
                        >
                          {isCompleted ? (
                            <Check className="h-3 w-3" />
                          ) : isUnlocked ? (
                            stop.order
                          ) : (
                            <Lock className="h-2.5 w-2.5" />
                          )}
                        </span>
                      </div>

                      <div className="min-w-0">
                        <p className="truncate font-serif-vintage text-base font-semibold text-[#795F53]">
                          {stop.placeName}
                        </p>
                        <p className="truncate text-[11px] text-[#977D70]">
                          {typeof distance === 'number'
                            ? `A ${formatDistance(distance)}`
                            : isCompleted
                              ? 'Completada'
                              : isUnlocked
                                ? 'Lista para abrir'
                                : 'Bloqueada'}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </nav>

            {/* Modal de parada */}
            <AnimatePresence>
              {selectedStop && (
                <StopModal
                  stop={selectedStop}
                  nextStop={selectedNextStop}
                  isUnlocked={progress.unlockedStopIds.includes(selectedStop.id)}
                  isCompleted={progress.completedStopIds.includes(selectedStop.id)}
                  homeMode={progress.homeMode}
                  distanceMeters={distancesByStopId[selectedStop.id] ?? null}
                  isWithinRadius={
                    typeof distancesByStopId[selectedStop.id] === 'number' &&
                    distancesByStopId[selectedStop.id] <=
                      CHRISTMAS_CONFIG.unlockOptions.unlockRadiusMeters
                  }
                  isGeolocationActive={geo.status === 'active'}
                  onRequestGeolocation={geo.startTracking}
                  onManualArrival={(stopId) => unlockStop(stopId)}
                  onCompleteStop={completeStop}
                  onClose={() => setSelectedStop(null)}
                />
              )}
            </AnimatePresence>

            <AnimatePresence>
              {showFarewell && (
                <JourneyFarewell
                  key="farewell"
                  onCloseDate={() => {
                    closeFarewell();
                    setSelectedStop(null);
                  }}
                />
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}

export default App;
