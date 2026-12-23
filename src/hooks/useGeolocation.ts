import { useCallback, useEffect, useRef, useState } from 'react';
import type { Coordinates } from '../utils/geo';

export type GeolocationStatus =
  | 'idle'
  | 'requesting'
  | 'active'
  | 'denied'
  | 'unavailable'
  | 'error';

export interface GeolocationState {
  status: GeolocationStatus;
  position: Coordinates | null;
  accuracy: number | null;
  errorMessage: string | null;
}

/**
 * Solicita permisos de ubicación únicamente cuando el usuario pulsa el botón.
 * No guarda ni envía la ubicación a ningún servidor ni a localStorage.
 */
export function useGeolocation() {
  const [state, setState] = useState<GeolocationState>({
    status: 'idle',
    position: null,
    accuracy: null,
    errorMessage: null,
  });

  const watchIdRef = useRef<number | null>(null);

  const stopTracking = useCallback(() => {
    if (watchIdRef.current !== null && 'geolocation' in navigator) {
      navigator.geolocation.clearWatch(watchIdRef.current);
      watchIdRef.current = null;
    }
    setState({
      status: 'idle',
      position: null,
      accuracy: null,
      errorMessage: null,
    });
  }, []);

  const startTracking = useCallback(() => {
    if (typeof navigator === 'undefined' || !('geolocation' in navigator)) {
      setState({
        status: 'unavailable',
        position: null,
        accuracy: null,
        errorMessage:
          'Este navegador no permite geolocalización. Puedes confirmar tu llegada manualmente en cada parada.',
      });
      return;
    }

    if (watchIdRef.current !== null) {
      navigator.geolocation.clearWatch(watchIdRef.current);
    }

    setState((prev) => ({
      ...prev,
      status: 'requesting',
      errorMessage: null,
    }));

    watchIdRef.current = navigator.geolocation.watchPosition(
      (pos) => {
        setState({
          status: 'active',
          position: {
            lat: pos.coords.latitude,
            lng: pos.coords.longitude,
          },
          accuracy: pos.coords.accuracy,
          errorMessage: null,
        });
      },
      (err) => {
        if (err.code === err.PERMISSION_DENIED) {
          setState({
            status: 'denied',
            position: null,
            accuracy: null,
            errorMessage:
              'No se concedió permiso de ubicación. No pasa nada: puedes confirmar tu llegada manualmente o activar el modo desde casa.',
          });
          return;
        }

        setState({
          status: 'error',
          position: null,
          accuracy: null,
          errorMessage:
            'No pudimos obtener tu ubicación en este momento. Puedes confirmar tu llegada manualmente.',
        });
      },
      {
        enableHighAccuracy: true,
        maximumAge: 10000,
        timeout: 15000,
      }
    );
  }, []);

  useEffect(() => {
    return () => {
      if (watchIdRef.current !== null && 'geolocation' in navigator) {
        navigator.geolocation.clearWatch(watchIdRef.current);
      }
    };
  }, []);

  return {
    ...state,
    startTracking,
    stopTracking,
  };
}
