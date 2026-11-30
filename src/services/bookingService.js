import { BASE_TIME_SLOTS, INITIAL_MOCK_BOOKINGS } from '../data/bookingsMock';

/**
 * Reservation Service Layer
 * -------------------------
 * Currently backed by localStorage + /src/data/bookingsMock.js.
 *
 * HOW TO PLUG IN A REAL BOOKING / CALENDAR PROVIDER (NO API KEYS IN CLIENT CODE):
 * 1. Serverless Function (Vercel / Netlify / Cloudflare Worker):
 *    Create `/api/slots.js` and `/api/book.js` on your server.
 *    Keep secrets (Google Calendar service account JSON, Resy/SevenRooms token,
 *    or Resend/EmailJS private key) inside server environment variables.
 *
 * 2. Replace `getAvailableSlots(dateISO)`:
 *    `const res = await fetch(\`/api/slots?date=\${encodeURIComponent(dateISO)}\`);`
 *    `return await res.json();`
 *
 * 3. Replace `createBooking(data)`:
 *    - Google Calendar API: Your serverless function creates an event with attendee
 *      and checks FreeBusy slots before returning `{ bookingRef, ... }`.
 *    - Formspree / EmailJS: Forward the confirmed booking payload from your
 *      serverless route (or public Formspree endpoint) to notify your host desk.
 */

const STORAGE_KEY = 'angaar_mock_bookings_v1';

function loadBookingsStore() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...INITIAL_MOCK_BOOKINGS };
    return JSON.parse(raw);
  } catch {
    return { ...INITIAL_MOCK_BOOKINGS };
  }
}

function saveBookingsStore(store) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
  } catch {
    // Ignore storage quota errors in private browsing
  }
}

function isMonday(dateISO) {
  const [y, m, d] = dateISO.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  return dt.getDay() === 1;
}

/**
 * Deterministic mock occupancy so each date feels realistic without random flickering.
 */
function seededBookedCount(dateISO, slotTime) {
  let hash = 0;
  const seed = `${dateISO}-${slotTime}`;
  for (let i = 0; i < seed.length; i += 1) {
    hash = (hash * 31 + seed.charCodeAt(i)) % 997;
  }
  return hash % 7; // 0..6 guests pre-booked as mock baseline
}

/**
 * Fetch available dining slots for a given YYYY-MM-DD date.
 * @param {string} dateISO
 * @returns {Promise<{ isClosedDay: boolean, slots: Array<{ time: string, label: string, service: string, remaining: number, capacity: number }> }>}
 */
export async function getAvailableSlots(dateISO) {
  // Brief async simulation so loading states behave like a real network call
  await new Promise((resolve) => setTimeout(resolve, 160));

  if (!dateISO || isMonday(dateISO)) {
    return { isClosedDay: true, slots: [] };
  }

  const store = loadBookingsStore();
  const dateBookings = store[dateISO] || {};

  const slots = BASE_TIME_SLOTS.map((slot) => {
    const mockBase = seededBookedCount(dateISO, slot.time);
    const userBooked = Number(dateBookings[slot.time] || 0);
    const remaining = Math.max(0, slot.capacity - mockBase - userBooked);
    return {
      time: slot.time,
      label: slot.label,
      service: slot.service,
      capacity: slot.capacity,
      remaining,
    };
  });

  return { isClosedDay: false, slots };
}

/**
 * Create a table booking and persist it to the mock store.
 * @param {object} data
 * @returns {Promise<{ ok: boolean, bookingRef: string, booking: object }>}
 */
export async function createBooking(data) {
  await new Promise((resolve) => setTimeout(resolve, 350));

  const store = loadBookingsStore();
  const dateBookings = store[data.date] || {};
  const currentCount = Number(dateBookings[data.time] || 0);

  store[data.date] = {
    ...dateBookings,
    [data.time]: currentCount + Number(data.guests || 2),
  };
  saveBookingsStore(store);

  const randomCode = Math.random().toString(36).substring(2, 6).toUpperCase();
  const bookingRef = `ANG-${data.date.replaceAll('-', '').slice(4)}-${randomCode}`;

  return {
    ok: true,
    bookingRef,
    booking: {
      ...data,
      bookingRef,
      createdAt: new Date().toISOString(),
    },
  };
}

/**
 * Helper to generate an .ics calendar file string for the confirmed reservation.
 */
export function buildIcsContent(booking, brandName, addressText) {
  const [y, m, d] = booking.date.split('-').map(Number);
  const [hh, mm] = booking.time.split(':').map(Number);
  const start = new Date(y, m - 1, d, hh, mm);
  const end = new Date(start.getTime() + 90 * 60 * 1000);

  const fmt = (dt) =>
    dt
      .toISOString()
      .replace(/[-:]/g, '')
      .replace(/\.\d{3}Z$/, 'Z');

  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Angaar Kitchen & Bar//Reservation//EN',
    'BEGIN:VEVENT',
    `UID:${booking.bookingRef}@angaarkitchen`,
    `DTSTAMP:${fmt(new Date())}`,
    `DTSTART:${fmt(start)}`,
    `DTEND:${fmt(end)}`,
    `SUMMARY:${brandName} — Table for ${booking.guests}`,
    `DESCRIPTION:Ref ${booking.bookingRef} | Seating: ${booking.seatingLabel} | Occasion: ${booking.occasionLabel}`,
    `LOCATION:${addressText}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');
}
