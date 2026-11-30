import { IMAGES } from './assets';

/**
 * Events, Private Dining, and Weekly Specials.
 * NOTE: Dates, capacities, and pricing notes are PLACEHOLDERS.
 */

export const UPCOMING_CALENDAR = [
  {
    id: 'cal-1',
    dateISO: '2026-12-04',
    dayLabel: '04',
    monthLabel: { en: 'DEC', hi: 'दिसं' },
    weekday: { en: 'FRI', hi: 'शुक्र' },
    title: { en: 'Ghazal & Ember Night', hi: 'ग़ज़ल और अंगार संध्या' },
    time: '8:00 PM – 11:00 PM',
    tag: { en: 'Live Acoustic', hi: 'लाइव संगीत' },
  },
  {
    id: 'cal-2',
    dateISO: '2026-12-06',
    dayLabel: '06',
    monthLabel: { en: 'DEC', hi: 'दिसं' },
    weekday: { en: 'SUN', hi: 'रवि' },
    title: { en: 'Sunday Copper-Deg Dum Lunch', hi: 'रविवार तांबे की देग दम लंच' },
    time: '12:30 PM – 3:30 PM',
    tag: { en: 'Weekly Ritual', hi: 'साप्ताहिक विशेष' },
  },
  {
    id: 'cal-3',
    dateISO: '2026-12-12',
    dayLabel: '12',
    monthLabel: { en: 'DEC', hi: 'दिसं' },
    weekday: { en: 'SAT', hi: 'शनि' },
    title: { en: 'Chef’s 7-Course Winter Hearth', hi: 'शेफ का 7-कोर्स विंटर मेन्यू' },
    time: '7:30 PM Seating',
    tag: { en: 'Limited 16 Seats', hi: 'केवल 16 सीटें' },
  },
  {
    id: 'cal-4',
    dateISO: '2026-12-18',
    dayLabel: '18',
    monthLabel: { en: 'DEC', hi: 'दिसं' },
    weekday: { en: 'FRI', hi: 'शुक्र' },
    title: { en: 'Botanical Bitters & Smoke Workshop', hi: 'स्मोक और बॉटैनिकल कॉकटेल शाम' },
    time: '6:30 PM – 8:30 PM',
    tag: { en: 'Bar Counter', hi: 'बार काउंटर' },
  },
];

export const EVENT_OFFERINGS = [
  {
    id: 'private-dining',
    image: IMAGES.eventPrivateRoom,
    capacity: { en: '10 – 22 Guests', hi: '10 – 22 मेहमान' },
    category: { en: 'Private Dining', hi: 'प्राइवेट डाइनिंग' },
    title: { en: 'The Saffron Vault', hi: 'केसर कक्ष (प्राइवेट रूम)' },
    description: {
      en: 'An intimate brass-and-walnut dining room tucked behind fluted glass, with a dedicated sommelier and bespoke tasting menu.',
      hi: 'अखरोट की लकड़ी और पीतल से सजा निजी डाइनिंग कक्ष, समर्पित सेवा और कस्टम टेस्टिंग मेन्यू के साथ।',
    },
    highlights: {
      en: ['Custom printed menus', 'Dedicated server & bartender', 'Custom floral & candle styling'],
      hi: ['कस्टम प्रिंटेड मेन्यू', 'समर्पित सर्वर और बारटेंडर', 'कस्टम कैंडल डेकोर'],
    },
  },
  {
    id: 'birthdays',
    image: IMAGES.eventCelebration,
    capacity: { en: '8 – 35 Guests', hi: '8 – 35 मेहमान' },
    category: { en: 'Milestones & Birthdays', hi: 'जन्मदिन और उत्सव' },
    title: { en: 'Candlelit Milestones', hi: 'खास जश्न और जन्मदिन' },
    description: {
      en: 'Celebrate anniversaries, proposals, and intimate birthdays with tableside flambéed courses and artisanal celebration mithai.',
      hi: 'सालगिरह और जन्मदिन के लिए टेबल के पास तैयार होने वाले व्यंजन और विशेष मिठाइयां।',
    },
    highlights: {
      en: ['Chef-crafted celebration dessert', 'Courtyard or indoor long table', 'Curated welcome pours'],
      hi: ['शेफ स्पेशल सेलिब्रेशन डेज़र्ट', 'लॉन्ग टेबल सेटअप', 'वेलकम ड्रिंक्स'],
    },
  },
  {
    id: 'corporate',
    image: IMAGES.eventCorporate,
    capacity: { en: '25 – 75 Guests', hi: '25 – 75 मेहमान' },
    category: { en: 'Corporate & Buyouts', hi: 'कॉर्पोरेट और फुल बुकिंग' },
    title: { en: 'Full Courtyard & Bar Buyout', hi: 'पूरा आंगन और बार इवेंट' },
    description: {
      en: 'Host executive dinners, brand launches, and NCR leadership gatherings with live tandoor stations and zero-proof pairings.',
      hi: 'एक्जीक्यूटिव डिनर और कॉर्पोरेट आयोजनों के लिए लाइव तंदूर स्टेशन और विशेष मेन्यू।',
    },
    highlights: {
      en: ['AV & discreet presentation support', 'Live chaat & kebab counters', 'Valet & tailored invoicing'],
      hi: ['ऑडियो-विजुअल सुविधा', 'लाइव चाट और कबाब काउंटर', 'वैलेट पार्किंग'],
    },
  },
  {
    id: 'weekly-specials',
    image: IMAGES.eventWeeklySpecial,
    capacity: { en: 'Every Sunday · 12:30 PM', hi: 'हर रविवार · 12:30 PM' },
    category: { en: 'Weekly Special', hi: 'साप्ताहिक विशेष' },
    title: { en: 'Sunday Clay-Pot Dum Ritual', hi: 'रविवार मिट्टी की हांडी और दम' },
    description: {
      en: 'Our slow-sealed Sunday lunch brings seasonal heirloom grains, charcoal-roasted game, and hand-churned matka kulfi.',
      hi: 'रविवार दोपहर की खास दावत — मौसमी अनाज, कोयले पर भुना मांस और हाथ से मथी मटका कुल्फी।',
    },
    highlights: {
      en: ['Three-hour relaxed seating', 'Family-style copper pots', 'Complimentary kahwa service'],
      hi: ['तीन घंटे की सुकून भरी बैठक', 'तांबे की हांडी में परोसना', 'कश्मीरी कहवा सेवा'],
    },
  },
];
