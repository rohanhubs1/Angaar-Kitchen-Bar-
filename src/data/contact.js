/**
 * Restaurant contact, address, hours, and map coordinates.
 * NOTE: Coordinates, phone numbers, and street address below are PLACEHOLDERS.
 * Replace with verified venue details before launching.
 */

export const CONTACT_INFO = {
  brandName: 'Angaar Kitchen & Bar',
  shortName: 'ANGAAR',
  city: 'Ghaziabad',
  tagline: 'Fire. Spice. Memory.',

  // Venue address
  address: {
    line1: '14, Raj Nagar District Centre',
    line2: 'Raj Nagar, Ghaziabad, Uttar Pradesh 201002',
    landmark: 'Near Central Courtyard Pavilion',
  },

  // Sample contact channels — replace with your verified business phone & WhatsApp digits
  phone: '+91 00000 00000',
  phoneHref: '',
  whatsappNumber: '', // Add your business digits (e.g. '9198XXXXXXXX') to message directly
  email: 'reservations@angaarkitchen.example',

  // Placeholder opening hours
  isPlaceholderHours: true,
  hours: [
    { daysKey: 'tueSun', time: '12:30 PM – 3:30 PM · 6:30 PM – 11:30 PM' },
    { daysKey: 'mon', timeKey: 'closed' },
  ],

  // Placeholder Ghaziabad coordinates for Google Maps embed
  coordinates: {
    lat: 28.6692,
    lng: 77.4538,
    zoom: 15,
  },

  socials: [
    { label: 'Instagram', handle: '@angaarkitchen.gzb', url: 'https://instagram.com' },
    { label: 'Facebook', handle: 'Angaar Ghaziabad', url: 'https://facebook.com' },
  ],
};

/**
 * Builds a WhatsApp link. When whatsappNumber is blank, uses wa.me/?text=...
 * so no unintended recipient is messaged until your real business number is set.
 */
export function buildWhatsAppUrl(message) {
  const num = (CONTACT_INFO.whatsappNumber || '').replace(/\D/g, '');
  const encoded = encodeURIComponent(message || '');
  return num ? `https://wa.me/${num}?text=${encoded}` : `https://wa.me/?text=${encoded}`;
}
