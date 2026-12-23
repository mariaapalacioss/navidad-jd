import { CHRISTMAS_CONFIG, type StopData } from '../data/christmas';

/** Abre Google Maps en modo a pie hacia un destino. */
export function googleMapsDirectionsTo(
  coordinates: { lat: number; lng: number },
  placeLabel?: string
): string {
  if (placeLabel) {
    return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(placeLabel)}&travelmode=walking`;
  }
  return `https://www.google.com/maps/dir/?api=1&destination=${coordinates.lat},${coordinates.lng}&travelmode=walking`;
}

export function getNextStop(current: StopData): StopData | undefined {
  const index = CHRISTMAS_CONFIG.stops.findIndex((s) => s.id === current.id);
  if (index < 0 || index >= CHRISTMAS_CONFIG.stops.length - 1) {
    return undefined;
  }
  return CHRISTMAS_CONFIG.stops[index + 1];
}