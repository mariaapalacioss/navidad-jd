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

/** Punto intermedio en Avenida de la Constitución (hacia la Giralda por las luces). */
const AVENIDA_CONSTITUCION_WAYPOINT = '37.387052,-5.99234';

export const WALKING_NAV = {
  laCampana: walkingNav(
    'Confitería La Campana, Calle Sierpes 1-3, 41004 Sevilla, España',
    'laCampana'
  ),
  chokSagasta: walkingNav(
    'Chök Gluten Free, Calle Sagasta 20, 41003 Sevilla, España',
    'chokSagasta',
    { destinationPlaceId: 'ChIJXUCJsU5tEg0Rntw7sGhovOM' }
  ),
  plazaDelSalvador: walkingNav(
    'Plaza del Salvador, 41004 Sevilla, España',
    'plazaDelSalvador'
  ),
  plazaDeSanFrancisco: walkingNav(
    'Plaza de San Francisco, 41004 Sevilla, España',
    'plazaDeSanFrancisco'
  ),
  giraldaPorConstitucion: walkingNav(
    'Catedral de Sevilla y La Giralda, Plaza Virgen de los Reyes, Sevilla, España',
    'giralda',
    { waypoints: [AVENIDA_CONSTITUCION_WAYPOINT] }
  ),
  puenteDeTriana: walkingNav(
    'Puente de Isabel II (Puente de Triana), 41010 Sevilla, España',
    'puenteDeTriana'
  ),
} as const satisfies Record<string, WalkingNavigationTarget>;