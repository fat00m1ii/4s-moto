// Central contact + link config for 4s.moto.
// To enable WhatsApp everywhere, set WHATSAPP_NUMBER to the full international
// number with no spaces or symbols (e.g. "9715XXXXXXXX"). While it is empty,
// WhatsApp buttons simply don't render — no dead links ship.
export const WHATSAPP_NUMBER = '';

export const IG_URL = 'https://www.instagram.com/4s.moto';
export const MAPS_URL = 'https://maps.app.goo.gl/9ApVX5s4npW2B1qd9';

export const WHATSAPP_MESSAGE =
  'Hi 4s.moto! I’d like to book a session — could you share availability?';

export const WHATSAPP_URL = WHATSAPP_NUMBER
  ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`
  : '';

export const HAS_WHATSAPP = Boolean(WHATSAPP_NUMBER);
