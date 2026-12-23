import type { StopData } from '../../data/christmas';
import { CHRISTMAS_CONFIG } from '../../data/christmas';
import { PolaroidGalleryStop } from './PolaroidGalleryStop';

interface WelcomeMemoriesStopProps {
  stop: StopData;
}

/** Parada 1: bienvenida al recorrido + galería Polaroid (sin reutilizar la carta del Salvador). */
export function WelcomeMemoriesStop({ stop }: WelcomeMemoriesStopProps) {
  return (
    <div className="space-y-6">
      <div className="scrapbook-card rounded-3xl border border-[#D9B68F]/50 px-5 py-5 text-center">
        <p className="font-handwriting text-2xl text-[#AD3B49]">
          {CHRISTMAS_CONFIG.welcome.subtitle}
        </p>
        <p className="mt-3 text-sm leading-relaxed text-[#795F53]">
          {CHRISTMAS_CONFIG.welcome.message}
        </p>
      </div>
      {stop.galleryIntro && (
        <p className="text-center text-sm leading-relaxed text-[#795F53]">
          {stop.galleryIntro}
        </p>
      )}
      <PolaroidGalleryStop stop={stop} hideIntro />
    </div>
  );
}