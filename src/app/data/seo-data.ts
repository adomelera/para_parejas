import { Article } from '../models/article.models';
import { WorkshopDate } from '../models/tantra.models';
import { isWorkshopDatePast } from '../utils/workshop-dates';
import { todayInMadrid } from './articles';
import { APP_CONFIG, FAQ_DATA, SESSIONS_DATA, WORKSHOP_DATA } from './tantra-data';

export const SITE_URL = 'https://tantraparaparejas.com';
const BUSINESS_ID = `${SITE_URL}/#negocio`;
const DEFAULT_IMAGE = '/images/for_all.jpg';

export interface PageSeo {
  title: string;
  description: string;
  image?: string;
  imageWidth?: number;
  imageHeight?: number;
  /** Permite dejar en noindex los artículos con fecha futura. */
  robots?: string;
  ogType?: 'website' | 'article';
  jsonLd?: unknown[];
}

/** Casa Lazar es la sede de las clases presenciales. */
const CASA_LAZAR_LOCATION = {
  '@type': 'Place',
  name: 'Casa Lazar',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'C/ Pere IV, 29, 7º 4ª Ático',
    addressLocality: 'Barcelona',
    addressRegion: 'Cataluña',
    postalCode: '08018',
    addressCountry: 'ES'
  }
};

/** Hora local de Madrid para una fecha ISO (19:00), con el desfase correcto. */
function madridOffset(day: string): string {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Europe/Madrid',
    timeZoneName: 'longOffset'
  }).formatToParts(new Date(`${day}T12:00:00Z`));
  const value = parts.find((part) => part.type === 'timeZoneName')?.value ?? '';
  const match = value.match(/GMT([+-]\d{2}:\d{2})/);
  return match ? match[1] : '+01:00';
}

function eventFor(date: WorkshopDate): unknown {
  const day = date.id.replace(/^d-/, '');
  const offset = madridOffset(day);

  return {
    '@context': 'https://schema.org',
    '@type': 'Event',
    name: WORKSHOP_DATA.title,
    description: WORKSHOP_DATA.description,
    startDate: `${day}T19:00:00${offset}`,
    endDate: `${day}T21:00:00${offset}`,
    eventStatus: 'https://schema.org/EventScheduled',
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    location: CASA_LAZAR_LOCATION,
    image: [`${SITE_URL}${APP_CONFIG.images.workshop}`],
    organizer: { '@id': BUSINESS_ID },
    performer: { '@type': 'Person', name: 'Ado Melera' },
    offers: {
      '@type': 'Offer',
      name: `Plaza para la clase del ${date.dateStr}`,
      price: WORKSHOP_DATA.price,
      priceCurrency: 'EUR',
      availability: 'https://schema.org/InStock',
      url: `${SITE_URL}/reservar?service=taller-mensual&date=${date.id}`
    }
  };
}

function upcomingEvents(limit = 3): unknown[] {
  return WORKSHOP_DATA.dates
    .filter((date) => !isWorkshopDatePast(date))
    .slice(0, limit)
    .map(eventFor);
}

const FAQ_PAGE = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQ_DATA.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer
    }
  }))
};

const SERVICES: unknown[] = SESSIONS_DATA.map((session) => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: session.title,
  description: session.description,
  serviceType: session.categoryTag,
  provider: { '@id': BUSINESS_ID },
  areaServed: [
    { '@type': 'City', name: 'Barcelona' },
    { '@type': 'City', name: 'Molins de Rei' },
    { '@type': 'AdministrativeArea', name: 'Cataluña' }
  ],
  offers: {
    '@type': 'Offer',
    price: session.price,
    priceCurrency: 'EUR',
    url: `${SITE_URL}/reservar?service=${session.id}`
  }
}));

export const PAGE_SEO = {
  home: {
    title: 'Tantra para Parejas en Barcelona | Clases y Terapia',
    description:
      'Clases de tantra para parejas en Barcelona y terapia de vínculo online. Presencia, respiración y contacto acordado, sin dogmas y LGTBIQ+ afirmativo. Grupos de ocho parejas.',
    image: DEFAULT_IMAGE,
    imageWidth: 1264,
    imageHeight: 848,
    jsonLd: [FAQ_PAGE]
  } satisfies PageSeo,

  talleres: {
    title: 'Clases de Tantra para Parejas en Barcelona | Casa Lazar',
    description:
      'Clases mensuales de tantra para parejas en Barcelona: 2 horas en Casa Lazar (metro Bogatell), 40 € por pareja. Respiración y tacto consciente.',
    image: '/images/workshop.jpg',
    imageWidth: 512,
    imageHeight: 286,
    jsonLd: upcomingEvents()
  } satisfies PageSeo,

  sesiones: {
    title: 'Terapia de Pareja Online y Sesiones Privadas | Barcelona',
    description:
      'Terapia de pareja online o a domicilio en Barcelona, sesiones individuales y masaje tántrico somático en Molins de Rei. Desde 60 €, 100% confidencial.',
    image: '/images/private_sessions.jpg',
    imageWidth: 512,
    imageHeight: 382,
    jsonLd: SERVICES
  } satisfies PageSeo,

  articulos: {
    title: 'Artículos sobre Tantra, Vínculo y Deseo | Tantra para Parejas',
    description:
      'Lecturas sobre tantra para parejas, vínculo, deseo y tacto consciente. Textos sin dogmas para entender qué ocurre en el cuerpo y en la relación.',
    image: '/images/couple_walking.jpg',
    imageWidth: 1408,
    imageHeight: 768
  } satisfies PageSeo,

  espacio: {
    title: 'Espacio y Filosofía | Tantra para Parejas Barcelona',
    description:
      'Casa Lazar en Poblenou: sala de 80 m² con luz natural y terraza al mar. Consulta en Molins de Rei y sesiones online. Marco ético y consentimiento.',
    image: '/images/somatic_touch.jpg',
    imageWidth: 512,
    imageHeight: 382
  } satisfies PageSeo,

  reservar: {
    title: 'Reservar Clase o Sesión | Tantra para Parejas Barcelona',
    description:
      'Reserva tu plaza en las clases de parejas en Barcelona o solicita una sesión de terapia online. Respuesta en menos de 24 horas y total confidencialidad.',
    image: '/images/couple_walking.jpg',
    imageWidth: 1408,
    imageHeight: 768
  } satisfies PageSeo,

  avisoLegal: {
    title: 'Aviso legal | Tantra para Parejas Barcelona',
    description:
      'Titular, actividad y condiciones de uso de tantraparaparejas.com, conforme al artículo 10 de la LSSI.',
    image: DEFAULT_IMAGE,
    imageWidth: 1264,
    imageHeight: 848
  } satisfies PageSeo,

  privacidad: {
    title: 'Política de privacidad | Tantra para Parejas',
    description:
      'Qué datos recoge la web, con qué finalidad, quién los trata y cómo ejercer tus derechos conforme al RGPD.',
    image: DEFAULT_IMAGE,
    imageWidth: 1264,
    imageHeight: 848
  } satisfies PageSeo,

  cookies: {
    title: 'Política de cookies | Tantra para Parejas',
    description:
      'Cookies y almacenamiento que usa la web, para qué sirven y cómo aceptarlas, rechazarlas o cambiar tu decisión.',
    image: DEFAULT_IMAGE,
    imageWidth: 1264,
    imageHeight: 848
  } satisfies PageSeo
};

/** SEO y datos estructurados de un artículo del blog. */
export function articleSeo(article: Article): PageSeo {
  const url = `${SITE_URL}/articulos/${article.slug}`;
  const isPublished = article.publishedAt <= todayInMadrid();

  const blogPosting = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: article.title,
    description: article.description,
    image: [`${SITE_URL}${article.image}`],
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    inLanguage: 'es-ES',
    keywords: article.keyword,
    author: { '@type': 'Person', name: 'Ado Melera', url: SITE_URL },
    publisher: { '@id': BUSINESS_ID },
    mainEntityOfPage: { '@type': 'WebPage', '@id': url }
  };

  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Inicio', item: `${SITE_URL}/` },
      { '@type': 'ListItem', position: 2, name: 'Artículos', item: `${SITE_URL}/articulos` },
      { '@type': 'ListItem', position: 3, name: article.title, item: url }
    ]
  };

  const jsonLd: unknown[] = [blogPosting, breadcrumb];

  if (article.faqs.length > 0) {
    jsonLd.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: article.faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: { '@type': 'Answer', text: faq.answer }
      }))
    });
  }

  return {
    title: `${article.title} | Tantra para Parejas`,
    description: article.description,
    image: article.image,
    ogType: 'article',
    robots: isPublished
      ? undefined
      : 'noindex, follow',
    jsonLd
  };
}
