/**
 * Mock reservation slots & initial booked tables.
 * Used by /src/services/bookingService.js when no external API is connected.
 * All slot capacities and booked counts here are PLACEHOLDERS.
 */

export const BASE_TIME_SLOTS = [
  { time: '12:30', label: '12:30 PM', service: 'Lunch', capacity: 16 },
  { time: '13:30', label: '1:30 PM', service: 'Lunch', capacity: 16 },
  { time: '14:30', label: '2:30 PM', service: 'Lunch', capacity: 12 },
  { time: '19:00', label: '7:00 PM', service: 'Dinner', capacity: 20 },
  { time: '20:00', label: '8:00 PM', service: 'Dinner', capacity: 22 },
  { time: '21:00', label: '9:00 PM', service: 'Dinner', capacity: 22 },
  { time: '22:00', label: '10:00 PM', service: 'Late Dinner', capacity: 14 },
];

export const SEATING_OPTIONS = [
  { id: 'indoor', label: { en: 'Main Hearth Room (Indoor)', hi: 'मुख्य डाइनिंग हॉल (इनडोर)' } },
  { id: 'outdoor', label: { en: 'Lantern Courtyard (Outdoor)', hi: 'लालटेन आंगन (आउटडोर)' } },
  { id: 'window', label: { en: 'Fluted Glass Window Table', hi: 'खिड़की के पास टेबल' } },
  { id: 'private', label: { en: 'The Saffron Vault (Private)', hi: 'केसर कक्ष (प्राइवेट)' } },
];

export const OCCASION_OPTIONS = [
  { id: 'dinner', label: { en: 'Evening Dining', hi: 'सामान्य डिनर' } },
  { id: 'birthday', label: { en: 'Birthday Celebration', hi: 'जन्मदिन' } },
  { id: 'anniversary', label: { en: 'Anniversary', hi: 'सालगिरह' } },
  { id: 'business', label: { en: 'Business Dinner', hi: 'बिज़नेस डिनर' } },
  { id: 'tasting', label: { en: 'Chef’s Tasting Experience', hi: 'शेफ टेस्टिंग मेन्यू' } },
];

// Simulated existing bookings keyed by YYYY-MM-DD -> { [time]: bookedGuests }
export const INITIAL_MOCK_BOOKINGS = {};
