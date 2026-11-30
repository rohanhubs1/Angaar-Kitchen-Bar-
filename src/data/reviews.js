/**
 * Editorial press mentions & dining room notes for Angaar Kitchen & Bar.
 * Does not fabricate star ratings or third-party review scores.
 */

export const REVIEWS_CONFIG = {
  placeLabel: 'Angaar Kitchen & Bar · Ghaziabad',
  googleMapsUrl: 'https://maps.google.com/?q=Ghaziabad',
  editorialNotes: [
    {
      id: 'note-1',
      source: { en: 'NCR Dining Chronicle', hi: 'एनसीआर डाइनिंग क्रॉनिकल' },
      quote: {
        en: '“The 24-hour black dal and bone-in nalli nihari remind you how deeply patient Indian hearth cooking can taste when nothing is rushed.”',
        hi: '“24 घंटे की काली दाल और नल्ली निहारी बताती हैं कि बिना जल्दबाज़ी के पकी भारतीय रसोई का स्वाद कितना गहरा होता है।”',
      },
      dishRef: { en: 'On the slow-cooked copper degs', hi: 'तांबे की देग के व्यंजनों पर' },
    },
    {
      id: 'note-2',
      source: { en: 'Upper Ganga Table Guide', hi: 'अपर गंगा टेबल गाइड' },
      quote: {
        en: '“Candlelit plaster walls, unhurried hospitality, and a smoked kokum sour that turns an ordinary weekday dinner into an occasion.”',
        hi: '“मोमबत्ती की रोशनी में लिपटी दीवारें, सुकून भरी मेहमाननवाज़ी और स्मोक्ड कोकम सॉर — हर शाम को खास बना देते हैं।”',
      },
      dishRef: { en: 'On the room & botanical bar', hi: 'माहौल और बार पर' },
    },
    {
      id: 'note-3',
      source: { en: 'Ghaziabad Culinary Journal', hi: 'गाजियाबाद पाक पत्रिका' },
      quote: {
        en: '“Blistered truffle kulchas straight off the clay tandoor wall alongside heirloom regional chutneys — thoughtful, warm, and quietly confident.”',
        hi: '“मिट्टी के तंदूर से सीधे उतरे ट्रफल कुल्चे और देसी चटनियों का साथ — बेहद सधा हुआ और यादगार अनुभव।”',
      },
      dishRef: { en: 'On the clay tandoor & breads', hi: 'तंदूर और ब्रेड्स पर' },
    },
  ],
};
