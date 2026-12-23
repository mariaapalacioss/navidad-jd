/** Destinos para Google Maps Directions (solo a pie, sin origin). */
export interface WalkingNavigationTarget {
  destination: string;
  destinationPlaceId?: string;
  waypoints?: string[];
}

export const WALKING_NAV = {
  laCampana: {
    destination: 'Confitería La Campana, Calle Sierpes 1-3, Sevilla, España',
  },
  chokSagasta: {
    destination: 'Chök Sagasta, Calle Sagasta 20, Sevilla, España',
    destinationPlaceId: 'ChIJXUCJsU5tEg0Rntw7sGhovOM',
  },
  plazaDelSalvador: {
    destination: 'Plaza del Salvador, Sevilla, España',
  },
  plazaDeSanFrancisco: {
    destination: 'Plaza de San Francisco, Sevilla, España',
  },
  giraldaPorConstitucion: {
    destination: 'La Giralda, Plaza Virgen de los Reyes, Sevilla, España',
    waypoints: ['Avenida de la Constitución, Sevilla, España'],
  },
  puenteDeTriana: {
    destination: 'Puente de Isabel II (Puente de Triana), Sevilla, España',
  },
} as const satisfies Record<string, WalkingNavigationTarget>;

/** Coordenadas para mapa y GPS (alineadas con los destinos). */
export const STOP_COORDINATES = {
  laCampana: { lat: 37.38941, lng: -5.99514 },
  chokSagasta: { lat: 37.390155, lng: -5.993968 },
  plazaDelSalvador: { lat: 37.390022, lng: -5.993103 },
  plazaDeSanFrancisco: { lat: 37.388529, lng: -5.994063 },
  giralda: { lat: 37.386207, lng: -5.992556 },
  puenteDeTriana: { lat: 37.386278, lng: -6.002431 },
} as const;