import { IMAGES } from './assets';

/**
 * Story, Chef Bio, Timeline, and Sourcing philosophy.
 * NOTE: Placeholder narrative and timeline for Angaar Kitchen & Bar.
 */

export const CHEF_PROFILE = {
  name: { en: 'Chef Aarav Mehta', hi: 'शेफ आरव मेहता' },
  role: { en: 'Chef-Founder & Fire Keeper', hi: 'शेफ-फाउंडर' },
  portrait: IMAGES.chefPortrait,
  kitchenAction: IMAGES.chefKitchenAction,
  pullQuote: {
    en: '“Smoke is not a garnish. In an Indian kitchen, fire is an ingredient with memory.”',
    hi: '“धुआं सिर्फ सजावट नहीं है। भारतीय रसोई में आग खुद एक मसाला है, जिसकी अपनी यादें हैं।”',
  },
  bio: {
    en: [
      'Born between the spice lanes of Old Delhi and winter hearths in western Uttar Pradesh, Aarav spent fourteen years cooking across heritage kitchens in Lucknow, Mumbai, and London before returning to Ghaziabad with a singular obsession: patience over live flame.',
      'At Angaar, nothing is rushed. Black lentils rest over dying babul embers for twenty-four hours. Whole spices are hand-pounded in small morning batches. Classic regional recipes are stripped of heavy cream and rebuilt around brightness, char, and texture.',
    ],
    hi: [
      'पुरानी दिल्ली की मसाला गलियों और पश्चिमी उत्तर प्रदेश के सर्द चूल्हों के बीच पले-बढ़े आरव ने लखनऊ, मुंबई और लंदन की रसोइयों में चौदह साल काम किया। फिर वे गाजियाबाद लौटे एक ही जुनून के साथ — खुली आग पर सब्र से पकाना।',
      'अंगार में कुछ भी जल्दबाज़ी में नहीं बनता। काली दाल बुझते बबूल के अंगारों पर चौबीस घंटे पकती है। साबुत मसाले रोज़ सुबह ताज़ा कूटे जाते हैं। पारंपरिक व्यंजनों को भारी क्रीम की जगह ताज़गी और धुएं के स्वाद से निखारा जाता है।',
    ],
  },
};

export const RESTAURANT_TIMELINE = [
  {
    year: '2018',
    title: { en: 'The Notebook', hi: 'पहली डायरी' },
    text: {
      en: 'A collection of heirloom recipes from grandmothers across Awadh, Mewar, and Old Delhi begins in a soot-stained kitchen journal.',
      hi: 'अवध, मेवाड़ और पुरानी दिल्ली की दादी-नानी की रसोइयों से सहेजी गई रेसिपीज़ की शुरुआत।',
    },
  },
  {
    year: '2021',
    title: { en: 'The Clay Tandoor Experiments', hi: 'मिट्टी और अंगार के प्रयोग' },
    text: {
      en: 'Custom-cured terracotta pits built with Jaipur potters to balance radiant heat with babul and neem wood smoke.',
      hi: 'जयपुर के कुम्हारों के साथ बबूल और नीम की लकड़ी के धुएं के लिए खास मिट्टी के तंदूर बनाए गए।',
    },
  },
  {
    year: '2024',
    title: { en: 'Angaar Opens in Ghaziabad', hi: 'गाजियाबाद में अंगार की शुरुआत' },
    text: {
      en: 'A 58-seat dining room of charred timber, hand-troweled lime plaster, and an open hearth opens in Raj Nagar.',
      hi: 'राज नगर में भुनी लकड़ी, चूने की दीवारों और खुली भट्ठी के साथ 58 सीटों वाला डाइनिंग स्पेस खुला।',
    },
  },
  {
    year: '2026',
    title: { en: 'The Seasonal Tasting Table', hi: 'मौसमी टेस्टिंग टेबल' },
    text: {
      en: 'Introducing five-course micro-seasonal tasting menus sourced from family farms along the Upper Ganga belt.',
      hi: 'ऊपरी गंगा बेल्ट के किसानों से सीधे आए मौसमी अनाज और मसालों के साथ पांच-कोर्स टेस्टिंग मेन्यू।',
    },
  },
];

export const SOURCING_PILLARS = [
  {
    id: 'spices',
    image: IMAGES.sourcingSpices,
    label: { en: '01 · Single-Origin Spices', hi: '01 · शुद्ध क्षेत्रीय मसाले' },
    title: { en: 'Pampore Saffron & Byadgi Chillies', hi: 'पम्पोर केसर और ब्यादगी मिर्च' },
    detail: {
      en: 'We never buy pre-ground spice blends. Whole peppercorns, saffron, and dried chillies arrive straight from harvest cooperatives and are stone-milled weekly.',
      hi: 'हम कभी पिसे हुए मसाले नहीं खरीदते। काली मिर्च, केसर और साबुत मिर्च सीधे खेतों से आकर हर हफ्ते पत्थर की चक्की में पिसी जाती हैं।',
    },
  },
  {
    id: 'vessels',
    image: IMAGES.sourcingPottery,
    label: { en: '02 · Living Vessels', hi: '02 · मिट्टी और तांबे के बर्तन' },
    title: { en: 'Hand-Tinned Copper & Black Clay', hi: 'कलई किया तांबा और काली मिट्टी' },
    detail: {
      en: 'Slow curries simmer in kalai-lined copper degs, while broths and kulfis rest in unglazed black clay vessels from Azamgarh.',
      hi: 'दाल और निहारी कलईदार तांबे की देग में पकती हैं, जबकि शोरबा और कुल्फी आज़मगढ़ की काली मिट्टी के बर्तनों में परोसे जाते हैं।',
    },
  },
];
