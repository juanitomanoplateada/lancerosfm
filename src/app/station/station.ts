import stationJson from '../../../public/station.json';

/**
 * Datos de la emisora: única fuente de verdad para el sitio y la app móvil.
 *
 * Los valores viven en `public/station.json`. El sitio los importa aquí al
 * compilar, y el mismo archivo se publica en `/station.json`, de donde los lee
 * la app: un teléfono, una red o la URL del stream se cambian en un solo lugar
 * y llegan a los dos.
 *
 * Por eso el archivo es un contrato. Se pueden cambiar valores y agregar
 * campos, pero no quitar ni renombrar los que hay: las apps ya instaladas los
 * siguen pidiendo. `station.spec.ts` revisa lo que la app necesita.
 *
 * Sobre las URL del stream: son fijas y públicas —el navegador de cada oyente
 * las necesita para reproducir, así que no son un secreto—. La URL corta de
 * Zeno redirige a un servidor con token firmado y renovado en cada petición, de
 * modo que nunca caduca.
 *
 * `origin` tiene que ser el dominio principal de Vercel, el único que no
 * redirige. Si cambia, hay que cambiarlo también en `public/sitemap.xml` y
 * `public/robots.txt`, que no leen este valor.
 *
 * Las coordenadas son las del pin de la emisora en Google Maps (el mismo de
 * `mapsUrl`), no las del centro del municipio: son las que cruza Google para la
 * búsqueda local.
 */
export interface StationData {
  /** Versión del formato. Solo sube si un cambio rompe a las apps instaladas. */
  readonly version: number;
  readonly name: string;
  readonly frequency: string;
  readonly fullName: string;
  readonly tagline: string;
  readonly motto: string;
  readonly slogan: string;
  readonly origin: string;
  readonly stream: { readonly audio: string; readonly metadata: string };
  readonly address: {
    readonly street: string;
    readonly city: string;
    readonly region: string;
    readonly postalCode: string;
    readonly country: string;
    readonly countryName: string;
    readonly latitude: number;
    readonly longitude: number;
    readonly mapsUrl: string;
  };
  readonly contact: {
    readonly phone: string;
    readonly phoneDisplay: string;
    readonly email: string;
    readonly whatsapp: string;
    readonly whatsappMessage: string;
  };
  readonly social: {
    readonly facebook: string;
    readonly instagram: string;
    readonly tiktok: string;
  };
}

export const STATION: StationData = stationJson;

/** Enlace que abre el WhatsApp de la emisora con un mensaje ya escrito. */
export function whatsappLink(message: string): string {
  return `https://wa.me/${STATION.contact.whatsapp}?text=${encodeURIComponent(message)}`;
}

/** Enlace de WhatsApp con el comienzo de la petición ya escrito. */
export const WHATSAPP_URL = whatsappLink(STATION.contact.whatsappMessage);

/** Lista plana para `sameAs` de los datos estructurados. */
export const SOCIAL_PROFILES: readonly string[] = Object.values(STATION.social);
