import { describe, expect, it } from 'vitest';

import { STATION, whatsappLink } from './station';

/**
 * `public/station.json` es un contrato con la app móvil: lo descarga al abrir y
 * reemplaza sus datos con los que encuentre. Si un campo falta o una URL no es
 * https, la app descarta el archivo entero y se queda con los datos anteriores.
 * Estas pruebas detectan eso antes de publicar.
 */
describe('STATION (station.json)', () => {
  const https = /^https:\/\/\S+$/;

  it('declara la versión 1 del formato, la que entienden las apps instaladas', () => {
    expect(STATION.version).toBe(1);
  });

  it('trae los textos que muestra la app, ninguno vacío', () => {
    const texts = [
      STATION.name,
      STATION.frequency,
      STATION.fullName,
      STATION.tagline,
      STATION.slogan,
      STATION.address.street,
      STATION.address.city,
      STATION.address.region,
      STATION.address.countryName,
      STATION.contact.phoneDisplay,
      STATION.contact.email,
      STATION.contact.whatsappMessage,
    ];
    for (const text of texts) expect(text.trim()).not.toBe('');
  });

  it('todas las URL son https', () => {
    const urls = [
      STATION.origin,
      STATION.stream.audio,
      STATION.stream.metadata,
      STATION.address.mapsUrl,
      ...Object.values(STATION.social),
    ];
    for (const url of urls) expect(url).toMatch(https);
  });

  it('el origen va sin barra final, como lo arma la app', () => {
    expect(STATION.origin.endsWith('/')).toBe(false);
  });

  it('el teléfono va en formato internacional y el WhatsApp solo con dígitos', () => {
    expect(STATION.contact.phone).toMatch(/^\+\d{8,15}$/);
    expect(STATION.contact.whatsapp).toMatch(/^\d{8,15}$/);
    expect(whatsappLink('Hola')).toBe(`https://wa.me/${STATION.contact.whatsapp}?text=Hola`);
  });
});
