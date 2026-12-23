import { useCallback, useEffect, useRef, useState } from 'react';

interface PlaybackState {
  isPaused: boolean;
  position: number;
  duration: number;
}

interface SpotifyController {
  play: () => void;
  pause: () => void;
  destroy: () => void;
  addListener: (
    event: 'ready' | 'playback_update',
    callback: (event: { data: PlaybackState }) => void
  ) => void;
}

interface SpotifyIframeApi {
  createController: (
    element: HTMLElement,
    options: { uri: string; width: string; height: string; startAt?: number },
    callback: (controller: SpotifyController) => void
  ) => void;
}

declare global {
  interface Window {
    onSpotifyIframeApiReady?: (api: SpotifyIframeApi) => void;
  }
}

let apiPromise: Promise<SpotifyIframeApi> | null = null;

function loadSpotifyApi(): Promise<SpotifyIframeApi> {
  apiPromise ??= new Promise((resolve, reject) => {
    window.onSpotifyIframeApiReady = resolve;
    const script = document.createElement('script');
    script.src = 'https://open.spotify.com/embed/iframe-api/v1';
    script.async = true;
    script.onerror = () => {
      apiPromise = null;
      reject(new Error('No se pudo cargar Spotify'));
    };
    document.head.appendChild(script);
  });
  return apiPromise;
}

/**
 * Reproductor oficial de Spotify.
 * Usa la pista del álbum (preview ~30 s = intro). Con Premium, pausa en introOnlyStopMs.
 */
export function useSpotifySong(trackId: string, introOnlyStopMs: number) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const controllerRef = useRef<SpotifyController | null>(null);
  const isReadyRef = useRef(false);
  const wantsToPlayRef = useRef(false);
  const introStoppedRef = useRef(false);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount || !trackId) {
      return;
    }
    let isCancelled = false;
    const target = document.createElement('div');
    mount.appendChild(target);

    loadSpotifyApi()
      .then((api) => {
        if (isCancelled) {
          return;
        }
        api.createController(
          target,
          {
            uri: `spotify:track:${trackId}`,
            width: '100%',
            height: '80',
            startAt: 0,
          },
          (controller) => {
            if (isCancelled) {
              controller.destroy();
              return;
            }
            controllerRef.current = controller;
            introStoppedRef.current = false;

            controller.addListener('ready', () => {
              isReadyRef.current = true;
              if (wantsToPlayRef.current) {
                controller.play();
              }
            });

            controller.addListener('playback_update', ({ data }) => {
              setIsPlaying(!data.isPaused && data.position > 0);

              if (
                !introStoppedRef.current &&
                !data.isPaused &&
                data.position >= introOnlyStopMs
              ) {
                introStoppedRef.current = true;
                controller.pause();
                setIsPlaying(false);
              }
            });
          }
        );
      })
      .catch(() => undefined);

    return () => {
      isCancelled = true;
      isReadyRef.current = false;
      controllerRef.current?.destroy();
      controllerRef.current = null;
      mount.replaceChildren();
    };
  }, [trackId, introOnlyStopMs]);

  const play = useCallback(() => {
    introStoppedRef.current = false;
    wantsToPlayRef.current = true;
    if (isReadyRef.current) {
      controllerRef.current?.play();
    }
  }, []);

  return { mountRef, isPlaying, play };
}