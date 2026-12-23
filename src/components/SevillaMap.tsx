import { useEffect, useRef } from 'react';
import L from 'leaflet';
import { CHRISTMAS_CONFIG, type StopData } from '../data/christmas';
import type { Coordinates } from '../utils/geo';

interface SevillaMapProps {
  stops: StopData[];
  unlockedStopIds: string[];
  completedStopIds: string[];
  homeMode: boolean;
  userPosition: Coordinates | null;
  userAccuracy: number | null;
  onSelectStop: (stop: StopData) => void;
}

export function SevillaMap({
  stops,
  unlockedStopIds,
  completedStopIds,
  homeMode,
  userPosition,
  userAccuracy,
  onSelectStop,
}: SevillaMapProps) {
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const markersRef = useRef<L.LayerGroup | null>(null);
  const userLayerRef = useRef<L.LayerGroup | null>(null);

  // Inicializar mapa Leaflet una sola vez
  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) {
      return;
    }

    const map = L.map(mapContainerRef.current, {
      center: [
        CHRISTMAS_CONFIG.map.center.lat,
        CHRISTMAS_CONFIG.map.center.lng,
      ],
      zoom: CHRISTMAS_CONFIG.map.defaultZoom,
      zoomControl: true,
      scrollWheelZoom: true,
    });

    // Tiles de OpenStreetMap con filtro CSS vintage cálido
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      maxZoom: 19,
    }).addTo(map);

    const routeLatLngs =
      CHRISTMAS_CONFIG.walkingRoute.length > 0
        ? CHRISTMAS_CONFIG.walkingRoute.map(
            (point) => [point.lat, point.lng] as [number, number]
          )
        : stops.map(
            (stop) =>
              [stop.coordinates.lat, stop.coordinates.lng] as [number, number]
          );

    L.polyline(routeLatLngs, {
      color: '#AD3B49',
      weight: 3.5,
      opacity: 0.78,
      dashArray: '8, 10',
      lineCap: 'round',
      lineJoin: 'round',
    }).addTo(map);

    // Ajustar vista para ver las 6 paradas cómodamente
    const bounds = L.latLngBounds(routeLatLngs);
    map.fitBounds(bounds, { padding: [46, 46] });

    markersRef.current = L.layerGroup().addTo(map);
    userLayerRef.current = L.layerGroup().addTo(map);
    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
      markersRef.current = null;
      userLayerRef.current = null;
    };
  }, [stops]);

  // Actualizar marcadores personalizados según estado de progreso
  useEffect(() => {
    const layerGroup = markersRef.current;
    if (!layerGroup) {
      return;
    }
    layerGroup.clearLayers();

    stops.forEach((stop) => {
      const isCompleted = completedStopIds.includes(stop.id);
      const isUnlocked = homeMode || unlockedStopIds.includes(stop.id);
      const isActive = isUnlocked && !isCompleted;

      const stateClass = isCompleted
        ? 'is-completed'
        : isActive
          ? 'is-active'
          : 'is-locked';

      const badgeBg = isCompleted
        ? '#A9B59B'
        : isActive
          ? '#AD3B49'
          : '#D9B68F';

      const badgeText = isCompleted ? '✓' : String(stop.order);

      const iconHtml = `
        <div class="christmas-marker-pin ${stateClass}" aria-label="Parada ${stop.order}: ${stop.placeName}">
          <img
            src="${stop.illustration}"
            alt="${stop.illustrationAlt}"
            style="width: 36px; height: 36px; object-fit: contain;"
          />
          <span class="christmas-marker-badge" style="background: ${badgeBg};">
            ${badgeText}
          </span>
        </div>
      `;

      const icon = L.divIcon({
        html: iconHtml,
        className: 'christmas-marker-wrapper',
        iconSize: [54, 54],
        iconAnchor: [27, 27],
      });

      const marker = L.marker([stop.coordinates.lat, stop.coordinates.lng], {
        icon,
        title: `${stop.order}. ${stop.placeName}`,
      });

      marker.on('click', () => {
        onSelectStop(stop);
      });

      marker.addTo(layerGroup);
    });
  }, [stops, unlockedStopIds, completedStopIds, homeMode, onSelectStop]);

  // Mostrar posición de José si activó el GPS
  useEffect(() => {
    const userGroup = userLayerRef.current;
    if (!userGroup) {
      return;
    }
    userGroup.clearLayers();

    if (!userPosition) {
      return;
    }

    if (userAccuracy && userAccuracy < 500) {
      L.circle([userPosition.lat, userPosition.lng], {
        radius: userAccuracy,
        color: '#AD3B49',
        fillColor: '#EAC8C7',
        fillOpacity: 0.25,
        weight: 1,
      }).addTo(userGroup);
    }

    L.circleMarker([userPosition.lat, userPosition.lng], {
      radius: 8,
      color: '#FFFDF8',
      fillColor: '#AD3B49',
      fillOpacity: 1,
      weight: 3,
    })
      .bindTooltip('Estás aquí', { direction: 'top', offset: [0, -8] })
      .addTo(userGroup);
  }, [userPosition, userAccuracy]);

  return (
    <div
      ref={mapContainerRef}
      className="vintage-map h-full w-full"
      role="region"
      aria-label="Mapa interactivo de Sevilla con las seis paradas navideñas"
    />
  );
}
