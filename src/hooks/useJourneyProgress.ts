import { useCallback, useEffect, useState } from 'react';
import { CHRISTMAS_CONFIG } from '../data/christmas';

const STORAGE_KEY = 'navidad-jd-progress-v2';

export interface JourneyProgress {
  hasOpenedWelcome: boolean;
  hasStartedJourney: boolean;
  unlockedStopIds: string[];
  completedStopIds: string[];
  homeMode: boolean;
  hasClosedFarewell: boolean;
}

function getInitialProgress(): JourneyProgress {
  const firstStopId = CHRISTMAS_CONFIG.stops[0]?.id;
  const defaultUnlocked =
    CHRISTMAS_CONFIG.unlockOptions.unlockFirstStopByDefault && firstStopId
      ? [firstStopId]
      : [];

  if (typeof window === 'undefined') {
    return {
      hasOpenedWelcome: false,
      hasStartedJourney: false,
      unlockedStopIds: defaultUnlocked,
      completedStopIds: [],
      homeMode: false,
      hasClosedFarewell: false,
    };
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return {
        hasOpenedWelcome: false,
        hasStartedJourney: false,
        unlockedStopIds: defaultUnlocked,
        completedStopIds: [],
        homeMode: false,
        hasClosedFarewell: false,
      };
    }

    const parsed = JSON.parse(raw) as Partial<JourneyProgress>;
    const validIds = new Set(CHRISTMAS_CONFIG.stops.map((s) => s.id));
    const unlocked = Array.isArray(parsed.unlockedStopIds)
      ? parsed.unlockedStopIds.filter((id) => validIds.has(id))
      : defaultUnlocked;

    if (firstStopId && !unlocked.includes(firstStopId)) {
      unlocked.unshift(firstStopId);
    }

    const completed = Array.isArray(parsed.completedStopIds)
      ? parsed.completedStopIds.filter((id) => validIds.has(id))
      : [];

    return {
      hasOpenedWelcome: Boolean(parsed.hasOpenedWelcome),
      hasStartedJourney: Boolean(parsed.hasStartedJourney),
      unlockedStopIds: unlocked,
      completedStopIds: completed,
      homeMode: Boolean(parsed.homeMode),
      hasClosedFarewell: Boolean(parsed.hasClosedFarewell),
    };
  } catch {
    return {
      hasOpenedWelcome: false,
      hasStartedJourney: false,
      unlockedStopIds: defaultUnlocked,
      completedStopIds: [],
      homeMode: false,
      hasClosedFarewell: false,
    };
  }
}

export function useJourneyProgress() {
  const [progress, setProgress] = useState<JourneyProgress>(getInitialProgress);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignora errores de cuota en Safari privado
    }
  }, [progress]);

  const openWelcome = useCallback(() => {
    setProgress((prev) => ({ ...prev, hasOpenedWelcome: true }));
  }, []);

  const startJourney = useCallback(() => {
    setProgress((prev) => ({ ...prev, hasStartedJourney: true }));
  }, []);

  const unlockStop = useCallback((stopId: string) => {
    setProgress((prev) => {
      if (prev.unlockedStopIds.includes(stopId)) {
        return prev;
      }
      return {
        ...prev,
        unlockedStopIds: [...prev.unlockedStopIds, stopId],
      };
    });
  }, []);

  const completeStop = useCallback((stopId: string) => {
    setProgress((prev) => {
      const completedStopIds = prev.completedStopIds.includes(stopId)
        ? prev.completedStopIds
        : [...prev.completedStopIds, stopId];

      const stopIndex = CHRISTMAS_CONFIG.stops.findIndex((s) => s.id === stopId);
      const nextStop =
        stopIndex >= 0 ? CHRISTMAS_CONFIG.stops[stopIndex + 1] : undefined;

      const unlockedSet = new Set(prev.unlockedStopIds);
      unlockedSet.add(stopId);
      if (nextStop) {
        unlockedSet.add(nextStop.id);
      }

      return {
        ...prev,
        completedStopIds,
        unlockedStopIds: Array.from(unlockedSet),
      };
    });
  }, []);

  const toggleHomeMode = useCallback(() => {
    setProgress((prev) => ({
      ...prev,
      homeMode: !prev.homeMode,
    }));
  }, []);

  const closeFarewell = useCallback(() => {
    setProgress((prev) => ({ ...prev, hasClosedFarewell: true }));
  }, []);

  const resetProgress = useCallback(() => {
    const firstStopId = CHRISTMAS_CONFIG.stops[0]?.id;
    const fresh: JourneyProgress = {
      hasOpenedWelcome: false,
      hasStartedJourney: false,
      unlockedStopIds: firstStopId ? [firstStopId] : [],
      completedStopIds: [],
      homeMode: false,
      hasClosedFarewell: false,
    };
    setProgress(fresh);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignora si no está disponible
    }
  }, []);

  const allStopsCompleted =
    progress.completedStopIds.length >= CHRISTMAS_CONFIG.stops.length;

  return {
    progress,
    allStopsCompleted,
    openWelcome,
    startJourney,
    unlockStop,
    completeStop,
    toggleHomeMode,
    closeFarewell,
    resetProgress,
  };
}