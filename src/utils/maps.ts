import { CHRISTMAS_CONFIG, type StopData } from '../data/christmas';
import type { WalkingNavigationTarget } from '../data/mapDestinations';

const DIRECTIONS_BASE = 'https://www.google.com/maps/dir/?';

function formatLatLng({ lat, lng }: { lat: number; lng: number }): string {
  return `${lat},${lng}`;
}

/** URL universal de Google Maps: origen = ubicación actual del usuario. */
export function buildWalkingDirectionsUrl(
  target: WalkingNavigationTarget
): string {
  const params = new URLSearchParams();
  params.set('api', '1');
  params.set('travelmode', 'walking');

  if (target.destinationPlaceId) {
    params.set('destination', target.destination);
    params.set('destination_place_id', target.destinationPlaceId);
  } else {
    params.set('destination', formatLatLng(target.destinationLatLng));
  }

  if (target.waypoints?.length) {
    params.set('waypoints', target.waypoints.join('|'));
  }

  return `${DIRECTIONS_BASE}${params.toString()}`;
}

export function getNextStop(current: StopData): StopData | undefined {
  const index = CHRISTMAS_CONFIG.stops.findIndex((s) => s.id === current.id);
  if (index < 0 || index >= CHRISTMAS_CONFIG.stops.length - 1) {
    return undefined;
  }
  return CHRISTMAS_CONFIG.stops[index + 1];
}

export function getNextStopDirectionsUrl(
  current: StopData
): string | undefined {
  const next = getNextStop(current);
  if (!next) {
    return undefined;
  }
  return buildWalkingDirectionsUrl(next.navigation);
}

export function getArriveHereDirectionsUrl(stop: StopData): string {
  return buildWalkingDirectionsUrl(stop.navigation);
}

/** Parada 0 / bienvenida → primera parada del recorrido. */
export function getFirstStopDirectionsUrl(): string {
  const first = CHRISTMAS_CONFIG.stops[0];
  return buildWalkingDirectionsUrl(first.navigation);
}