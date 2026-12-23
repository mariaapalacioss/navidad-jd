import {
  DREAMS_CONSTITUCION,
  DREAMS_INTRO,
  FINAL_SURPRISE,
  GALLERY_INTRO_SIERPES,
  LETTER_SALVADOR,
  LETTER_SAN_FRANCISCO,
  LETTER_TRIANA,
  POLAROIDS_SIERPES,
  STOP_PRELUDES,
} from './storyContent';
import type { StopPreludeContent } from './storyContent';

export type { StopPreludeContent };

export type StopInteractionType =
  | 'welcome-memories'
  | 'envelope-letter'
  | 'polaroid-gallery'
  | 'cake-box'
  | 'unfold-letter'
  | 'future-stars'
  | 'final-gift';

export interface LetterContent {
  salutation: string;
  paragraphs: string[];
  closing: string;
  signature: string;
}

export interface PolaroidMemory {
  id: string;
  imageUrl: string;
  caption: string;
  dateLabel: string;
  rotation: number;
  mediaType?: 'image' | 'video';
  /** Si mediaType es video, URL del archivo (imageUrl puede ser poster opcional) */
  videoUrl?: string;
  /** Polaroid vacía reservada para un encuentro futuro */
  isReserved?: boolean;
}

export interface FutureDream {
  id: string;
  category: string;
  title: string;
  note: string;
}

export interface PickupOrderInfo {
  shopName: string;
  address: string;
  orderDate: string;
  /** Ej. pedido por Uber Eats */
  fulfillmentMode: 'uber-eats';
  fulfillmentSummary: string;
  pickupInstructions: string[];
  orderReferencePlaceholder: string;
  /** @deprecated Usar orderDate */
  pickupDate?: string;
}

/** Posición de una llama sobre la imagen de la entrada, en porcentaje. */
export interface CandlePosition {
  x: number;
  y: number;
}

export interface FinalGift {
  envelopeNote: string;
  surpriseTeaser: string;
  surpriseButtonLabel: string;
  ticketMessage: string[];
  closingFooter: string;
  /** Imagen con fondo transparente que sale del sobre */
  ticketImageUrl: string;
  ticketAlt: string;
  /** Imagen que se guarda en el teléfono */
  ticketDownloadUrl: string;
  ticketFileName: string;
  candles: CandlePosition[];
  song: {
    title: string;
    artist: string;
    /**
     * TURiSTA del álbum DeBÍ TiRAR MáS FOToS (3:10).
     * Preview oficial ~30 s desde 0:00 = intro instrumental + arranque.
     * Evita 3zRr8fzBc3O3Y9JrjLdoIO (otra ficha, 3:53, preview distinto).
     */
    spotifyTrackId: string;
    /** Si José oye la canción completa (Premium), pausar aquí para dejar solo la intro (ms). */
    introOnlyStopMs: number;
  };
  /** Opcional: PDF oficial. Si está vacío no se muestra el enlace. */
  officialTicketPdfUrl: string;
}

export interface StopData {
  id: string;
  order: number;
  placeName: string;
  address: string;
  title: string;
  subtitle: string;
  illustration: string;
  illustrationAlt: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  googleMapsUrl: string;
  interactionType: StopInteractionType;
  introNote: string;
  /** Historia + mini carta antes de la sorpresa */
  prelude?: StopPreludeContent;
  /** Parada 3: texto introductorio de la galería */
  galleryIntro?: string;
  /** Parada 5: texto antes de las estrellas */
  dreamsIntro?: string;
  /** Parada 2: Galería Polaroid + reto fotográfico */
  polaroids?: PolaroidMemory[];
  photoChallenge?: {
    title: string;
    description: string;
  };
  /** Parada 2: recogida en tienda (Chök) */
  pickup?: PickupOrderInfo;
  /** @deprecated Alias de pickup para compatibilidad interna */
  cake?: PickupOrderInfo;
  /** Paradas 1 y 4: Carta personalizada */
  letter?: LetterContent;
  /** Parada 5: Sueños, planes futuros y canción especial */
  dreams?: FutureDream[];
  specialSong?: {
    title: string;
    artist: string;
    note: string;
    /** Enlace externo a Spotify, Apple Music o YouTube */
    externalUrl: string;
  };
  /** Parada 6: sobre con la entrada de Candlelight */
  finalGift?: FinalGift;
}

export interface ChristmasExperienceConfig {
  experienceName: string;
  recipientName: string;
  dateLabel: string;
  originLocation: string;
  destinationCity: string;
  welcome: {
    title: string;
    subtitle: string;
    message: string;
    ctaLabel: string;
    fromLabel: string;
  };
  /** Pantalla Parada 0 antes del mapa */
  departure: {
    title: string;
    message: string;
    routeNote: string;
    suggestedStartTime: string;
    walkingDistanceKm: string;
    firstStopLabel: string;
    ctaLabel: string;
  };
  journeyEnd: {
    title: string;
    message: string;
    signature: string;
    homeCtaLabel: string;
    homeDirectionsUrl: string;
    closeCtaLabel: string;
  };
  /** Puntos intermedios para dibujar la ruta a pie (~2,2 km) */
  walkingRoute: Array<{ lat: number; lng: number }>;
  unlockOptions: {
    /** Radio en metros para desbloquear automáticamente al llegar a una parada */
    unlockRadiusMeters: number;
    /** Permite confirmar llegada manualmente si el GPS falla o no se conceden permisos */
    allowManualUnlock: boolean;
    /** Permite activar el modo "Completar desde casa" */
    allowHomeMode: boolean;
    /** Si es true, inicialmente solo la Parada 1 está disponible */
    unlockFirstStopByDefault: boolean;
  };
  map: {
    center: {
      lat: number;
      lng: number;
    };
    defaultZoom: number;
  };
  stops: StopData[];
}

export const CHRISTMAS_CONFIG: ChristmasExperienceConfig = {
  experienceName: 'Esta Navidad, caminamos juntos',
  recipientName: 'José',
  dateLabel: '24 de diciembre de 2026',
  originLocation: 'Ecuador',
  destinationCity: 'Sevilla',

  welcome: {
    title: 'Esta Navidad, caminamos juntos',
    subtitle: 'Una pequeña aventura para mi persona favorita',
    message:
      'Este año no puedo caminar a tu lado, pero encontré una manera de acompañarte. Hoy, cada rincón de Sevilla guarda un pedacito de nosotros.',
    ctaLabel: 'Abrir mi regalo',
    fromLabel: 'Con todo mi amor, desde Ecuador hasta Sevilla',
  },

  departure: {
    title: 'Tu aventura comienza aquí',
    message:
      'Mi amor, abrígate, ponte guapo y prepárate para nuestra cita de Navidad. Aunque hoy esté lejos, esta noche quiero acompañarte en cada paso. Yo me encargo de todo.',
    routeNote:
      'Ve hasta La Campana y empieza sobre las 17:30; así llegas a Chök a tiempo para recoger tu sorpresa (18:00–18:30).',
    suggestedStartTime: '17:30',
    walkingDistanceKm: '2,2',
    firstStopLabel: 'Primera parada: La Campana y calle Sierpes',
    ctaLabel: 'Empezar a caminar',
  },

  journeyEnd: {
    title: 'Nuestra cita puede descansar aquí',
    message:
      'Gracias por caminar conmigo esta noche, por cada foto, cada carta y cada paso. Cuando quieras volver a casa, abre Maps y cierra este regalo con un poquito de paz en el corazón.',
    signature: 'Te amo, tu María Ángel.',
    homeCtaLabel: 'Cómo llegar a casa',
    homeDirectionsUrl:
      'https://www.google.com/maps/dir/?api=1&travelmode=driving',
    closeCtaLabel: 'Cerrar nuestra cita navideña',
  },

  walkingRoute: [
    { lat: 37.38965, lng: -5.99475 },
    { lat: 37.38985, lng: -5.99435 },
    { lat: 37.39005, lng: -5.99405 },
    { lat: 37.39016, lng: -5.99397 },
    { lat: 37.39012, lng: -5.99355 },
    { lat: 37.39002, lng: -5.9931 },
    { lat: 37.38945, lng: -5.99335 },
    { lat: 37.38853, lng: -5.99406 },
    { lat: 37.38775, lng: -5.99335 },
    { lat: 37.38675, lng: -5.99285 },
    { lat: 37.38621, lng: -5.99256 },
    { lat: 37.38635, lng: -5.9955 },
    { lat: 37.38645, lng: -5.9985 },
    { lat: 37.38632, lng: -6.0012 },
    { lat: 37.38628, lng: -6.00243 },
  ],

  unlockOptions: {
    unlockRadiusMeters: 100,
    allowManualUnlock: true,
    allowHomeMode: true,
    unlockFirstStopByDefault: true,
  },

  map: {
    center: {
      lat: 37.3886,
      lng: -5.9942,
    },
    defaultZoom: 15,
  },

  stops: [
    {
      id: 'la-campana-sierpes',
      order: 1,
      placeName: 'La Campana y calle Sierpes',
      address: 'La Campana y Calle Sierpes, Casco Antiguo, 41001 Sevilla',
      title: 'Bienvenida y recuerdos de nosotros',
      subtitle: 'Capítulo I · Donde empieza nuestra cita',
      illustration: '/assets/illustrations/vintage-camera.svg',
      illustrationAlt: 'Cámara vintage ilustrada',
      coordinates: {
        lat: 37.38965,
        lng: -5.99475,
      },
      googleMapsUrl:
        'https://www.google.com/maps/search/?api=1&query=La+Campana+Sevilla',
      interactionType: 'welcome-memories',
      introNote: 'Toca cada fotografía para revelarla y leer lo que guardo en cada una.',
      prelude: STOP_PRELUDES['la-campana-sierpes'],
      galleryIntro: GALLERY_INTRO_SIERPES,
      polaroids: POLAROIDS_SIERPES,
      photoChallenge: {
        title: 'Pequeña misión navideña',
        description:
          'Antes de seguir caminando, toma una fotografía de las luces de Sierpes o Tetuán y mándamela. Así guardaremos también un recuerdo de hoy.',
      },
    },
    {
      id: 'chok-sagasta',
      order: 2,
      placeName: 'Chök Sagasta',
      address: 'Calle Sagasta, 20, Casco Antiguo, 41001 Sevilla',
      title: 'Algo dulce para mi amor',
      subtitle: 'Capítulo II · Tu sorpresa dulce en Chök',
      illustration: '/assets/illustrations/cheesecake.svg',
      illustrationAlt: 'Dulce en acuarela',
      coordinates: {
        lat: 37.390155,
        lng: -5.993968,
      },
      googleMapsUrl:
        'https://www.google.com/maps/search/?api=1&query=Chok+Sagasta+20+Sevilla',
      interactionType: 'cake-box',
      introNote:
        'Tu sorpresa en Chök ya está lista de mi parte. Aquí te cuento cómo recogerla en Sagasta.',
      prelude: STOP_PRELUDES['chok-sagasta'],
      pickup: {
        shopName: 'Chök Gluten Free',
        address: 'Calle Sagasta, 20, 41001 Sevilla',
        orderDate: 'Jueves, 24 de diciembre de 2026',
        fulfillmentMode: 'uber-eats',
        fulfillmentSummary:
          'Yo ya hice tu pedido: recogida en Chök (Sagasta 20), 5 artículos, entre las 18:00 y las 18:30 del 24 de diciembre.',
        orderReferencePlaceholder: 'A nombre de José',
        pickupInstructions: [
          'Recogida en tienda — Calle Sagasta, 20.',
          'Llega en la franja de las 18:00 a 18:30.',
          'Incluye 5 artículos de Chök Gluten Free.',
          'Si en mostrador te preguntan algo, dí tu nombre; cualquier detalle extra te lo escribo por chat, mi amor.',
        ],
      },
    },
    {
      id: 'plaza-del-salvador',
      order: 3,
      placeName: 'Plaza del Salvador',
      address: 'Plaza del Salvador, Casco Antiguo, 41004 Sevilla',
      title: 'Una Navidad contigo, a mi manera',
      subtitle: 'Capítulo III · Carta de amor',
      illustration: '/assets/illustrations/red-bow.svg',
      illustrationAlt: 'Lazo rojo en acuarela',
      coordinates: {
        lat: 37.390022,
        lng: -5.993103,
      },
      googleMapsUrl:
        'https://www.google.com/maps/search/?api=1&query=37.390022,-5.993103',
      interactionType: 'envelope-letter',
      introNote:
        'Mira las luces de la plaza y abre este sobre cuando llegues.',
      prelude: STOP_PRELUDES['plaza-del-salvador'],
      letter: LETTER_SALVADOR,
    },
    {
      id: 'plaza-de-san-francisco',
      order: 4,
      placeName: 'Plaza de San Francisco',
      address: 'Plaza de San Francisco, Casco Antiguo, 41001 Sevilla',
      title: 'Por si algún día se te olvida lo mucho que te admiro',
      subtitle: 'Capítulo IV · Carta de admiración',
      illustration: '/assets/illustrations/heart-envelope.svg',
      illustrationAlt: 'Sobre con sello de corazón',
      coordinates: {
        lat: 37.388529,
        lng: -5.994063,
      },
      googleMapsUrl:
        'https://www.google.com/maps/search/?api=1&query=37.388529,-5.994063',
      interactionType: 'unfold-letter',
      introNote:
        'Busca un rincón tranquilo en la plaza, respira hondo y rompe el sello para leer despacio.',
      prelude: STOP_PRELUDES['plaza-de-san-francisco'],
      letter: LETTER_SAN_FRANCISCO,
    },
    {
      id: 'avenida-de-la-constitucion',
      order: 5,
      placeName: 'Avenida de la Constitución y la Giralda',
      address: 'Avenida de la Constitución y la Giralda, Casco Antiguo, 41004 Sevilla',
      title: 'Cuatro cosas que sueño contigo',
      subtitle: 'Capítulo V · Nuestros cuatro sueños',
      illustration: '/assets/illustrations/christmas-star.svg',
      illustrationAlt: 'Estrella navideña ilustrada',
      coordinates: {
        lat: 37.386207,
        lng: -5.992556,
      },
      googleMapsUrl:
        'https://www.google.com/maps/search/?api=1&query=Giralda+Sevilla',
      interactionType: 'future-stars',
      introNote: 'Toca cada estrella para descubrir un deseo que guardo para nosotros.',
      prelude: STOP_PRELUDES['avenida-de-la-constitucion'],
      dreamsIntro: DREAMS_INTRO,
      dreams: DREAMS_CONSTITUCION,
    },
    {
      id: 'puente-de-triana',
      order: 6,
      placeName: 'Puente de Triana',
      address: 'Puente de Isabel II, 41001 Sevilla',
      title: 'Si pudiera estar ahí contigo…',
      subtitle: 'Capítulo VI · Todo lo que significas y lo que soñamos',
      illustration: '/assets/illustrations/gift-box.svg',
      illustrationAlt: 'Regalo con lazo rojo',
      coordinates: {
        lat: 37.386278,
        lng: -6.002431,
      },
      googleMapsUrl:
        'https://www.google.com/maps/search/?api=1&query=37.386278,-6.002431',
      interactionType: 'final-gift',
      introNote:
        'Has llegado al Puente de Triana. Lee esta carta hasta el final; todavía queda una sorpresita.',
      prelude: STOP_PRELUDES['puente-de-triana'],
      letter: LETTER_TRIANA,
      finalGift: {
        envelopeNote: FINAL_SURPRISE.envelopeNote,
        surpriseTeaser: FINAL_SURPRISE.teaser,
        surpriseButtonLabel: FINAL_SURPRISE.buttonLabel,
        ticketMessage: FINAL_SURPRISE.ticketMessage,
        closingFooter: FINAL_SURPRISE.closingFooter,
        ticketImageUrl: '/assets/tickets/entrada-jose.webp',
        ticketAlt:
          'Entrada para José: Candlelight, Tributo a Bad Bunny. Sábado 30 de enero de 2027, 21:00 h, Global Omnium Auditorio, Sevilla. Con amor, María Ángel.',
        ticketDownloadUrl: '/assets/tickets/entrada-jose.jpg',
        ticketFileName: 'candlelight-para-jose.jpg',
        candles: [
          { x: 21.6, y: 51.6 },
          { x: 24.5, y: 52.0 },
          { x: 27.3, y: 54.1 },
          { x: 20.1, y: 60.0 },
          { x: 13.7, y: 62.4 },
          { x: 36.1, y: 60.3 },
          { x: 27.8, y: 62.8 },
          { x: 43.0, y: 59.1 },
          { x: 32.4, y: 66.5 },
          { x: 48.0, y: 55.2 },
          { x: 48.0, y: 58.2 },
          { x: 50.2, y: 57.4 },
          { x: 66.7, y: 60.3 },
          { x: 76.4, y: 59.8 },
          { x: 80.8, y: 61.8 },
          { x: 68.7, y: 64.8 },
          { x: 71.6, y: 56.3 },
          { x: 73.8, y: 54.7 },
          { x: 78.0, y: 57.4 },
          { x: 83.3, y: 55.2 },
        ],
        song: {
          title: 'TURiSTA',
          artist: 'Bad Bunny',
          spotifyTrackId: '7tCuCjhxzjX2XCz4JiiAsp',
          introOnlyStopMs: 15000,
        },
        officialTicketPdfUrl: '',
      },
    },
  ],
};
