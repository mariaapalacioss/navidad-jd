/** Destinos para Google Maps Directions (solo a pie, sin origin). */
export interface WalkingNavigationTarget {
  /** Texto legible; obligatorio si hay destination_place_id. */
  destination: string;
  destinationLatLng: { lat: number; lng: number };
  destinationPlaceId?: string;
  /** Dirección o "lat,lng" para rutas intermedias. */
  waypoints?: string[];
}

/** Coordenadas para mapa, GPS y enlaces de Maps (mismo punto por parada). */
export const STOP_COORDINATES = {
  laCampana: { lat: 37.38941, lng: -5.99514 },
  chokSagasta: { lat: 37.390155, lng: -5.993968 },
  plazaDelSalvador: { lat: 37.390022, lng: -5.993103 },
  plazaDeSanFrancisco: { lat: 37.388529, lng: -5.994063 },
  giralda: { lat: 37.386207, lng: -5.992556 },
  puenteDeTriana: { lat: 37.386278, lng: -6.002431 },
} as const;

function walkingNav(
  destination: string,
  coordKey: keyof typeof STOP_COORDINATES,
  extras?: Pick<WalkingNavigationTarget, 'destinationPlaceId' | 'waypoints'>
): WalkingNavigationTarget {
  return {
    destination,
    destinationLatLng: STOP_COORDINATES[coordKey],
    ...extras,
  };
}

/** Cadenas de destino alineadas con los enlaces de Google Maps acordados. */
export const WALKING_NAV = {
  laCampana: walkingNav(
    'Confiteria La Campana Calle Sierpes 1 Sevilla Espana',
    'laCampana'
  ),
  chokSagasta: walkingNav('Chok Sagasta 20 Sevilla', 'chokSagasta', {
    destinationPlaceId: 'ChIJXUCJsU5tEg0Rntw7sGhovOM',
  }),
  plazaDelSalvador: walkingNav(
    'Plaza del Salvador Sevilla Espana',
    'plazaDelSalvador'
  ),
  plazaDeSanFrancisco: walkingNav(
    'Plaza de San Francisco Sevilla Espana',
    'plazaDeSanFrancisco'
  ),
  giraldaPorConstitucion: walkingNav(
    'La Giralda Plaza Virgen de los Reyes Sevilla',
    'giralda',
    { waypoints: ['Avenida de la Constitucion Sevilla'] }
  ),
  puenteDeTriana: walkingNav(
    'Puente de Isabel II Sevilla Espana',
    'puenteDeTriana'
  ),
} as const satisfies Record<string, WalkingNavigationTarget>;