import { IMAGES } from './assets';

/**
 * Menu & Tasting Catalogue data for Angaar Kitchen & Bar.
 * NOTE: All prices (₹) and approximate calorie estimates (kcal) are PLACEHOLDERS
 * for demonstration and easy editing. Do not treat placeholder estimates as certified nutrition data.
 *
 * Categories match the sticky rail & catalogue chapters:
 *   starters | tandoor | mains | breads | rice | desserts | drinks
 */

export const MENU_CATEGORIES = [
  'starters',
  'tandoor',
  'mains',
  'breads',
  'rice',
  'desserts',
  'drinks',
];

export const MENU_ITEMS = [
  {
    id: 'smoked-burrata-chaat',
    category: 'starters',
    price: 545, // Placeholder price (₹)
    calories: 380, // Placeholder approx kcal
    servingSize: { en: '210 g · Individual plate', hi: '210 ग्राम · 1 व्यक्ति हेतु' },
    fireMethod: { en: 'Cloche Babul Smoke · Cold Finish', hi: 'बबूल धुआं · ठंडी प्लेटिंग' },
    spiceLevel: 1,
    pairingId: 'smoked-kokum-sour',
    image: IMAGES.dishSmokedBurrata,
    isVeg: true,
    isSpicy: false,
    isChefsPick: true,
    isGlutenAware: true,
    isSignature: true,
    name: {
      en: 'Coal-Smoked Burrata Chaat',
      hi: 'कोयला-स्मोक्ड बुर्राटा चाट',
    },
    description: {
      en: 'Heirloom tomato chutney, crisp amaranth, tamarind glaze, and toasted cumin oil.',
      hi: 'देसी टमाटर की चटनी, कुरकुरा चौलाई दाना, इमली ग्लेज़ और भुने जीरे का तेल।',
    },
    storyNote: {
      en: 'Inspired by Old Delhi winter street chaat, cooled with creamy burrata and lifted under a smoked glass dome.',
      hi: 'पुरानी दिल्ली की सर्दियों की चाट से प्रेरित, क्रीमी बुर्राटा और हल्के कोयले के धुएं के साथ।',
    },
    ingredients: {
      en: ['Artisanal burrata', 'Charred heirloom tomatoes', 'Aged tamarind', 'Puffed amaranth', 'Black salt', 'Cold-pressed mustard oil'],
      hi: ['ताज़ा बुर्राटा', 'भुने हुए टमाटर', 'इमली की चटनी', 'फूला चौलाई दाना', 'काला नमक', 'सरसों का तेल'],
    },
    allergens: {
      en: 'Dairy',
      hi: 'डेयरी',
    },
  },
  {
    id: 'crispy-lotus-stem',
    category: 'starters',
    price: 465, // Placeholder price (₹)
    calories: 310, // Placeholder approx kcal
    servingSize: { en: '190 g · Shareable starter', hi: '190 ग्राम · साझा करने योग्य' },
    fireMethod: { en: 'Flash Crisp · Iron Kadhai Toss', hi: 'लोहे की कढ़ाई में कुरकुरा तड़का' },
    spiceLevel: 3,
    pairingId: 'smoked-kokum-sour',
    image: IMAGES.dishSattuChaat,
    isVeg: true,
    isSpicy: true,
    isChefsPick: false,
    isGlutenAware: true,
    isSignature: false,
    name: {
      en: 'Kamal Kakdi & Green Chilli Crisp',
      hi: 'कुरकुरी कमल ककड़ी और हरी मिर्च',
    },
    description: {
      en: 'Paper-thin lotus stem tossed with burnt garlic, curry leaf dust, and jaggery.',
      hi: 'पतली कमल ककड़ी, भुना लहसुन, करी पत्ते का पाउडर और गुड़ का तड़का।',
    },
    storyNote: {
      en: 'Shaved on a mandoline and dusted with sun-dried curry leaf ash and palm jaggery.',
      hi: 'धूप में सुखाए करी पत्ते की राख और ताड़ के गुड़ के संतुलन के साथ।',
    },
    ingredients: {
      en: ['Kashmiri lotus stem', 'Byadgi chilli', 'Curry leaf ash', 'Palm jaggery', 'Toasted sesame'],
      hi: ['कश्मीरी कमल ककड़ी', 'ब्यादगी मिर्च', 'करी पत्ता', 'ताड़ का गुड़', 'भुने तिल'],
    },
    allergens: {
      en: 'Sesame',
      hi: 'तिल',
    },
  },
  {
    id: 'jackfruit-haleem',
    category: 'starters',
    price: 495, // Placeholder price (₹)
    calories: 410, // Placeholder approx kcal
    servingSize: { en: '220 g · 3 Galouti medallions', hi: '220 ग्राम · 3 गलौटी कबाब' },
    fireMethod: { en: 'Cast-Iron Mahi Tawa · Rose Smoke', hi: 'लोहे के तवे पर धीमी सिकाई' },
    spiceLevel: 2,
    pairingId: 'warqi-paratha',
    image: IMAGES.dishJackfruitHaleem,
    isVeg: true,
    isSpicy: false,
    isChefsPick: true,
    isGlutenAware: false,
    isSignature: true,
    name: {
      en: 'Smoked Kathal Galouti',
      hi: 'स्मोक्ड कटहल गलौटी',
    },
    description: {
      en: 'Slow-pounded young jackfruit, rose-petal garam masala, crisp saffron warqi.',
      hi: 'धीमी आंच पर पका कच्चा कटहल, गुलाब-पत्ती गरम मसाला और केसर वरक़ी पराठा।',
    },
    storyNote: {
      en: 'Slow-cooked for four hours with roasted chana dal and perfumed with Kannauj rosewater.',
      hi: 'भुनी चना दाल के साथ चार घंटे धीमी आंच पर और कन्नौज के गुलाब जल की खुशबू।',
    },
    ingredients: {
      en: ['Tender jackfruit', 'Rosewater', 'Kewra essence', 'Ghee', 'Whole wheat warqi', 'Mint chutney'],
      hi: ['कच्चा कटहल', 'गुलाब जल', 'केवड़ा', 'देसी घी', 'वरक़ी पराठा', 'पुदीना चटनी'],
    },
    allergens: {
      en: 'Dairy, Gluten',
      hi: 'डेयरी, ग्लूटेन',
    },
  },
  {
    id: 'charred-lamb-chops',
    category: 'tandoor',
    price: 985, // Placeholder price (₹)
    calories: 640, // Placeholder approx kcal
    servingSize: { en: '320 g · 4 Double-cut chops', hi: '320 ग्राम · 4 डबल-कट चॉप्स' },
    fireMethod: { en: 'Clay Tandoor · 420°C Babul Ember', hi: 'मिट्टी का तंदूर · बबूल अंगार' },
    spiceLevel: 3,
    pairingId: 'jaggery-old-fashioned',
    image: IMAGES.dishCharredLamb,
    isVeg: false,
    isSpicy: true,
    isChefsPick: true,
    isGlutenAware: true,
    isSignature: true,
    name: {
      en: 'Angaar Kashmiri Lamb Chops',
      hi: 'अंगार कश्मीरी लैम्ब चॉप्स',
    },
    description: {
      en: '24-hour hung curd & royal cumin marinade, seared over white-hot babul charcoal.',
      hi: '24 घंटे दही और शाही जीरे में मैरिनेट, बबूल के अंगारों पर सेकी हुई चाप।',
    },
    storyNote: {
      en: 'Rested twice between sear and serve so the bone marrow stays warm and the edges blister.',
      hi: 'दो बार भट्ठी और आराम के बीच पकाया गया, ताकि अंदर से नरम और बाहर से करारी रहे।',
    },
    ingredients: {
      en: ['Prime lamb rack', 'Hung curd', 'Kashmiri red chilli', 'Mace & nutmeg', 'Babul wood smoke'],
      hi: ['लैम्ब चॉप्स', 'टंगा दही', 'कश्मीरी लाल मिर्च', 'जावित्री-जायफल', 'बबूल का धुआं'],
    },
    allergens: {
      en: 'Dairy',
      hi: 'डेयरी',
    },
  },
  {
    id: 'malai-charred-broccoli',
    category: 'tandoor',
    price: 525, // Placeholder price (₹)
    calories: 360, // Placeholder approx kcal
    servingSize: { en: '240 g · Clay-oven florets', hi: '240 ग्राम · तंदूरी फ्लोरेट्स' },
    fireMethod: { en: 'Clay Tandoor · Cardamom Glaze', hi: 'मिट्टी का तंदूर · इलायची ग्लेज़' },
    spiceLevel: 1,
    pairingId: 'smoked-kokum-sour',
    image: IMAGES.dishTandooriBroccoli,
    isVeg: true,
    isSpicy: false,
    isChefsPick: false,
    isGlutenAware: true,
    isSignature: false,
    name: {
      en: 'Charred Malai Broccoli & Pine Nut',
      hi: 'भुनी मलाई ब्रोकली और चिलगोज़ा',
    },
    description: {
      en: 'Aged cheddar & green cardamom marinade, blistered in the clay tandoor.',
      hi: 'हरी इलायची और चीज़ में मैरिनेट, मिट्टी के तंदूर में सुनहरी भुनी हुई।',
    },
    storyNote: {
      en: 'Finished with toasted Kinnaur chilgoza pine nuts and freshly grated lime zest.',
      hi: 'किन्नौर के भुने चिलगोज़े और ताज़े नींबू के छिलके के साथ।',
    },
    ingredients: {
      en: ['Tenderstem broccoli', 'Cashew cream', 'Green cardamom', 'Chilgoza pine nuts', 'Lime zest'],
      hi: ['ब्रोकली', 'काजू क्रीम', 'हरी इलायची', 'चिलगोज़ा', 'नींबू का छिलका'],
    },
    allergens: {
      en: 'Dairy, Tree nuts',
      hi: 'डेयरी, सूखे मेवे',
    },
  },
  {
    id: 'ghee-roast-prawns',
    category: 'tandoor',
    price: 895, // Placeholder price (₹)
    calories: 440, // Placeholder approx kcal
    servingSize: { en: '250 g · 6 Wild tiger prawns', hi: '250 ग्राम · 6 टाइगर प्रॉन्स' },
    fireMethod: { en: 'Live Charcoal Grill · Ghee Baste', hi: 'कोयला ग्रिल · देसी घी लेप' },
    spiceLevel: 4,
    pairingId: 'warqi-paratha',
    image: IMAGES.dishGheeRoast,
    isVeg: false,
    isSpicy: true,
    isChefsPick: true,
    isGlutenAware: true,
    isSignature: true,
    name: {
      en: 'Kundapur Ghee-Roast Prawns',
      hi: 'कुंदापुर घी-रोस्ट प्रॉन्स',
    },
    description: {
      en: 'Wild tiger prawns glazed in stone-ground Byadgi chilli butter and curry leaves.',
      hi: 'ब्यादगी मिर्च के मक्खन और करी पत्ते में भुने हुए ताज़ा टाइगर प्रॉन्स।',
    },
    storyNote: {
      en: 'Coastal Karnataka masala paste roasted in cultured cow ghee until deeply brick-red and aromatic.',
      hi: 'कर्नाटक के तटीय मसालों को देसी गाय के घी में धीमे-धीमे भूनकर तैयार।',
    },
    ingredients: {
      en: ['Wild tiger prawns', 'Cultured cow ghee', 'Byadgi chillies', 'Fenugreek seeds', 'Tamarind pulp'],
      hi: ['टाइगर प्रॉन्स', 'देसी गाय का घी', 'ब्यादगी मिर्च', 'मेथी दाना', 'इमली'],
    },
    allergens: {
      en: 'Shellfish, Dairy',
      hi: 'शेलफिश, डेयरी',
    },
  },
  {
    id: '24h-black-dal',
    category: 'mains',
    price: 625, // Placeholder price (₹)
    calories: 540, // Placeholder approx kcal
    servingSize: { en: '350 g · Copper handi', hi: '350 ग्राम · तांबे की हांडी' },
    fireMethod: { en: '24-Hour Dying Ember Simmer', hi: '24 घंटे बुझते अंगारों पर' },
    spiceLevel: 1,
    pairingId: 'black-truffle-kulcha',
    image: IMAGES.dishBlackDal,
    isVeg: true,
    isSpicy: false,
    isChefsPick: true,
    isGlutenAware: true,
    isSignature: true,
    name: {
      en: '24-Hour Coal-Simmered Black Dal',
      hi: '24 घंटे धीमी आंच की काली दाल',
    },
    description: {
      en: 'Whole urad simmered overnight on dying embers, finished with white butter and smoked garlic.',
      hi: 'रात भर बुझते कोयलों पर पकी साबुत उड़द दाल, सफ़ेद मक्खन और भुने लहसुन के साथ।',
    },
    storyNote: {
      en: 'Placed on the cooling tandoor at midnight and stirred at dawn before receiving a smoked garlic tadka.',
      hi: 'आधी रात को धीमे होते तंदूर पर रखी जाती है और सुबह भुने लहसुन के तड़के से पूर्ण होती है।',
    },
    ingredients: {
      en: ['Whole black urad', 'Sun-dried tomato puree', 'Churned white butter', 'Kasuri methi', 'Ginger juliennes'],
      hi: ['साबुत काली उड़द', 'टमाटर प्यूरी', 'सफ़ेद मक्खन', 'कसूरी मेथी', 'अदरक'],
    },
    allergens: {
      en: 'Dairy',
      hi: 'डेयरी',
    },
  },
  {
    id: 'nalli-nihari',
    category: 'mains',
    price: 895, // Placeholder price (₹)
    calories: 690, // Placeholder approx kcal
    servingSize: { en: '420 g · Whole braised shank', hi: '420 ग्राम · साबुत नल्ली' },
    fireMethod: { en: '6-Hour Sealed Copper Deg', hi: '6 घंटे बंद तांबे की देग में' },
    spiceLevel: 3,
    pairingId: 'warqi-paratha',
    image: IMAGES.dishNalliNihari,
    isVeg: false,
    isSpicy: true,
    isChefsPick: true,
    isGlutenAware: true,
    isSignature: true,
    name: {
      en: 'Old Delhi Nalli Nihari',
      hi: 'पुरानी दिल्ली नल्ली निहारी',
    },
    description: {
      en: 'Six-hour braised lamb shank in a velvety long-pepper and saffron bone broth.',
      hi: 'छह घंटे तक पिपली और केसर के शोरबे में पकी हुई मखमली नल्ली निहारी।',
    },
    storyNote: {
      en: 'Thickened naturally with roasted Bengal gram flour and spiced with long pepper (pipli) and dry ginger.',
      hi: 'भुने चने के आटे से गाढ़ा किया हुआ शोरबा, पिपली और सोंठ की गर्माहट के साथ।',
    },
    ingredients: {
      en: ['Lamb shank', 'Long pepper (pipli)', 'Dry ginger', 'Saffron threads', 'Browned shallots', 'Fresh coriander'],
      hi: ['लैम्ब शैंक', 'पिपली', 'सोंठ', 'केसर', 'भुना प्याज', 'हरा धनिया'],
    },
    allergens: {
      en: 'None declared (contains slow-cooked bone broth)',
      hi: 'कोई प्रमुख एलर्जी नहीं',
    },
  },
  {
    id: 'heirloom-murgh-makhani',
    category: 'mains',
    price: 745, // Placeholder price (₹)
    calories: 610, // Placeholder approx kcal
    servingSize: { en: '360 g · Copper bowl', hi: '360 ग्राम · तांबे का कटोरा' },
    fireMethod: { en: 'Tandoor Roast + Charred Tomato', hi: 'तंदूर सिकाई और भुने टमाटर' },
    spiceLevel: 2,
    pairingId: 'black-truffle-kulcha',
    image: IMAGES.dishMurghMakhani,
    isVeg: false,
    isSpicy: false,
    isChefsPick: false,
    isGlutenAware: true,
    isSignature: false,
    name: {
      en: 'Charred Murgh Makhani 1968',
      hi: 'तंदूरी मुर्ग़ मखनी 1968',
    },
    description: {
      en: 'Tandoor-roasted chicken thigh simmered in smoky charred tomato gravy without refined sugar.',
      hi: 'बिना रिफाइंड चीनी के भुने टमाटर की मखमली ग्रेवी में तंदूरी चिकन।',
    },
    storyNote: {
      en: 'Sweetened only by blistered vine tomatoes and finished with toasted green cardamom and fenugreek.',
      hi: 'केवल भुने हुए टमाटरों की प्राकृतिक मिठास, इलायची और कसूरी मेथी के साथ।',
    },
    ingredients: {
      en: ['Free-range chicken thigh', 'Charred plum tomatoes', 'Fenugreek leaf', 'Green cardamom', 'Cultured butter'],
      hi: ['चिकन थाई', 'भुने टमाटर', 'कसूरी मेथी', 'हरी इलायची', 'मक्खन'],
    },
    allergens: {
      en: 'Dairy',
      hi: 'डेयरी',
    },
  },
  {
    id: 'black-truffle-kulcha',
    category: 'breads',
    price: 295, // Placeholder price (₹)
    calories: 340, // Placeholder approx kcal
    servingSize: { en: '165 g · 1 Hand-stretched kulcha', hi: '165 ग्राम · 1 तंदूरी कुल्चा' },
    fireMethod: { en: 'Clay Wall Blistered · 36h Ferment', hi: '36 घंटे खमीर · तंदूर दीवार' },
    spiceLevel: 1,
    pairingId: '24h-black-dal',
    image: IMAGES.dishTruffleKulcha,
    isVeg: true,
    isSpicy: false,
    isChefsPick: true,
    isGlutenAware: false,
    isSignature: false,
    name: {
      en: 'Wild Mushroom & Black Truffle Kulcha',
      hi: 'जंगली मशरूम और ट्रफल कुल्चा',
    },
    description: {
      en: 'Blistered sourdough kulcha stuffed with roasted chanterelles and truffle butter.',
      hi: 'खमीरी आटे का तंदूरी कुल्चा, भुने मशरूम और ट्रफल मक्खन से भरा।',
    },
    storyNote: {
      en: 'Cold-fermented for thirty-six hours before slapping onto the clay wall of our tandoor.',
      hi: '36 घंटे ठंडे खमीर के बाद तंदूर की गर्म दीवार पर सुनहरा सेंका जाता है।',
    },
    ingredients: {
      en: ['Fermented wheat dough', 'Morel & button mushrooms', 'Black truffle oil', 'Sea salt flakes'],
      hi: ['खमीरी मैदा', 'मशरूम', 'ब्लैक ट्रफल ऑयल', 'समुद्री नमक'],
    },
    allergens: {
      en: 'Gluten, Dairy',
      hi: 'ग्लूटेन, डेयरी',
    },
  },
  {
    id: 'warqi-paratha',
    category: 'breads',
    price: 175, // Placeholder price (₹)
    calories: 290, // Placeholder approx kcal
    servingSize: { en: '140 g · 1 Flaky layered bread', hi: '140 ग्राम · 1 परतदार पराठा' },
    fireMethod: { en: 'Laminated Dough · Iron Tawa', hi: 'हाथ से परतदार · लोहे का तवा' },
    spiceLevel: 1,
    pairingId: 'nalli-nihari',
    image: IMAGES.dishWarqiParatha,
    isVeg: true,
    isSpicy: false,
    isChefsPick: false,
    isGlutenAware: false,
    isSignature: false,
    name: {
      en: 'Flaky Saffron Warqi Paratha',
      hi: 'केसरिया वरक़ी पराठा',
    },
    description: {
      en: 'Multi-layered crisp bread brushed with saffron-infused ghee.',
      hi: 'केसरिया घी से परतदार और कुरकुरा पकाया गया लच्छेदार पराठा।',
    },
    storyNote: {
      en: 'Folded in twelve paper-thin sheets brushed with warm saffron ghee so every layer shatters.',
      hi: 'केसरिया घी की बारह पतली परतों में मोड़कर पकाया गया।',
    },
    ingredients: {
      en: ['Stone-milled flour', 'Saffron ghee', 'Ajwain', 'Flaky salt'],
      hi: ['गेहूँ का आटा', 'केसर घी', 'अजवाइन', 'नमक'],
    },
    allergens: {
      en: 'Gluten, Dairy',
      hi: 'ग्लूटेन, डेयरी',
    },
  },
  {
    id: 'awadhi-dum-biryani',
    category: 'rice',
    price: 795, // Placeholder price (₹)
    calories: 760, // Placeholder approx kcal
    servingSize: { en: '480 g · Sealed handi + Burhani', hi: '480 ग्राम · दम हांडी + रायता' },
    fireMethod: { en: 'Dough-Sealed Dum · Charcoal Top & Base', hi: 'आटे के पर्दे में दम पकाई' },
    spiceLevel: 3,
    pairingId: 'jaggery-old-fashioned',
    image: IMAGES.dishBiryaniPot,
    isVeg: false,
    isSpicy: true,
    isChefsPick: true,
    isGlutenAware: true,
    isSignature: true,
    name: {
      en: 'Awadhi Parda Dum Biryani',
      hi: 'अवधी पर्दा दम बिरयानी',
    },
    description: {
      en: 'Aged basmati sealed in dough with saffron-braised goat, served with roasted garlic burhani.',
      hi: 'आटे के पर्दे में दम की हुई केसरिया बिरयानी, भुने लहसुन के बुरहानी रायते के साथ।',
    },
    storyNote: {
      en: 'Opened tableside by slicing the crisp wheat crust so Pampore saffron steam fills the table.',
      hi: 'मेज़ पर आते ही सुनहरा आटे का पर्दा खोला जाता है, जिससे केसर और गुलाब की भाप फैल जाती है।',
    },
    ingredients: {
      en: ['2-year aged basmati', 'Tender goat shoulder', 'Pampore saffron', 'Rosewater', 'Crispy birista'],
      hi: ['पुराना बासमती चावल', 'मटन', 'पम्पोर केसर', 'गुलाब जल', 'भुना प्याज'],
    },
    allergens: {
      en: 'Dairy (Raita), Gluten (Parda crust)',
      hi: 'डेयरी, ग्लूटेन (पर्दा)',
    },
  },
  {
    id: 'burnt-kesar-rasmalai',
    category: 'desserts',
    price: 385, // Placeholder price (₹)
    calories: 330, // Placeholder approx kcal
    servingSize: { en: '180 g · 2 Warm medallions', hi: '180 ग्राम · 2 गरम रसमलाई' },
    fireMethod: { en: 'Flame-Torched Jaggery Crust', hi: 'आंच पर कैरामलाइज्ड गुड़ परत' },
    spiceLevel: 1,
    pairingId: 'jaggery-old-fashioned',
    image: IMAGES.dishKesarRasmalai,
    isVeg: true,
    isSpicy: false,
    isChefsPick: true,
    isGlutenAware: true,
    isSignature: false,
    name: {
      en: 'Brûléed Kesar Rasmalai',
      hi: 'कैरामलाइज्ड केसर रसमलाई',
    },
    description: {
      en: 'Warm milk dumplings torched with jaggery crust, pistachio praline, and cardamom foam.',
      hi: 'गुड़ की करारी परत के साथ केसर रसमलाई, पिस्ता प्रालीन और इलायची फोम।',
    },
    storyNote: {
      en: 'Served warm rather than chilled, cracking through caramelized cane jaggery into saffron milk.',
      hi: 'ठंडे की जगह गुनगुनी परोसी जाती है, जहाँ गुड़ की करारी परत केसर दूध से मिलती है।',
    },
    ingredients: {
      en: ['Fresh chenna', 'Saffron reduction', 'Roasted Iranian pistachio', 'Green cardamom', 'Organic jaggery'],
      hi: ['ताज़ा छेना', 'केसर रबड़ी', 'भुना पिस्ता', 'हरी इलायची', 'गुड़'],
    },
    allergens: {
      en: 'Dairy, Tree nuts',
      hi: 'डेयरी, सूखे मेवे',
    },
  },
  {
    id: 'pistachio-kulfi-tart',
    category: 'desserts',
    price: 345, // Placeholder price (₹)
    calories: 370, // Placeholder approx kcal
    servingSize: { en: '170 g · Hand-fired clay matka', hi: '170 ग्राम · मिट्टी का कुल्हड़' },
    fireMethod: { en: '4-Hour Milk Reduction · Clay Set', hi: '4 घंटे गाढ़ा दूध · मिट्टी मटका' },
    spiceLevel: 1,
    pairingId: 'smoked-kokum-sour',
    image: IMAGES.dishPistaKulfi,
    isVeg: true,
    isSpicy: false,
    isChefsPick: false,
    isGlutenAware: false,
    isSignature: false,
    name: {
      en: 'Matka Pista Kulfi & Fig',
      hi: 'मटका पिस्ता कुल्फी और अंजीर',
    },
    description: {
      en: 'Slow-reduced milk kulfi in hand-fired clay with poached black figs and rose crumble.',
      hi: 'मिट्टी के कुल्हड़ में धीमे दूध से बनी पिस्ता कुल्फी, अंजीर और गुलाब क्रम्बल।',
    },
    storyNote: {
      en: 'Set inside unglazed terracotta cups that lend a subtle rain-on-earth aroma.',
      hi: 'बिना पॉलिश वाले मिट्टी के कुल्हड़ में जमाई गई, जो सौंधी खुशबू देती है।',
    },
    ingredients: {
      en: ['Reduced buffalo milk', 'Salted pistachios', 'Black Mission figs', 'Gulkand'],
      hi: ['गाढ़ा दूध', 'नमकीन पिस्ता', 'अंजीर', 'गुलकंद'],
    },
    allergens: {
      en: 'Dairy, Tree nuts, Gluten',
      hi: 'डेयरी, सूखे मेवे, ग्लूटेन',
    },
  },
  {
    id: 'tamarind-gondhoraj-fizz',
    category: 'drinks',
    price: 365, // Placeholder price (₹)
    calories: 110, // Placeholder approx kcal
    servingSize: { en: '220 ml · Highball', hi: '220 मिली · हाईबॉल' },
    fireMethod: { en: 'Cold Botanical Steep · Zero-Proof', hi: 'ठंडा बॉटैनिकल अर्क · नॉन-अल्कोहलिक' },
    spiceLevel: 1,
    drinkLevel: 1,
    pairingId: 'crispy-lotus-stem',
    image: IMAGES.dishTamarindFizz,
    isVeg: true,
    isSpicy: false,
    isChefsPick: true,
    isGlutenAware: true,
    isSignature: false,
    name: {
      en: 'Smoked Tamarind & Gondhoraj Fizz',
      hi: 'स्मोक्ड इमली और गंधराज फ़िज़',
    },
    description: {
      en: 'Zero-proof roasted tamarind cordial, Bengal Gondhoraj lime leaf, toasted cumin soda.',
      hi: 'बिना अल्कोहल का भुनी इमली कॉर्डियल, गंधराज नींबू पत्ता और भुना जीरा सोडा।',
    },
    storyNote: {
      en: 'Distilled botanical hydrosol crafted in-house for guests seeking complexity without spirits.',
      hi: 'बिना किसी स्पिरिट के गहरे स्वाद के लिए रसोई में तैयार बॉटैनिकल ड्रिंक।',
    },
    ingredients: {
      en: ['Roasted tamarind', 'Gondhoraj lime', 'Toasted cumin distillate', 'Sparkling mineral water'],
      hi: ['भुनी इमली', 'गंधराज नींबू', 'भुना जीरा', 'स्पार्कलिंग पानी'],
    },
    allergens: {
      en: 'None declared (Zero-Proof)',
      hi: 'कोई प्रमुख एलर्जी नहीं (नॉन-अल्कोहलिक)',
    },
  },
  {
    id: 'smoked-kokum-sour',
    category: 'drinks',
    price: 545, // Placeholder price (₹)
    calories: 195, // Placeholder approx kcal
    servingSize: { en: '150 ml · Coupe / Smoked glass', hi: '150 मिली · स्मोक्ड ग्लास' },
    fireMethod: { en: 'Charred Cinnamon Smoke Infusion', hi: 'दालचीनी धुआं इन्फ्यूजन' },
    spiceLevel: 1,
    drinkLevel: 3,
    pairingId: 'smoked-burrata-chaat',
    image: IMAGES.dishKokumSour,
    isVeg: true,
    isSpicy: false,
    isChefsPick: true,
    isGlutenAware: true,
    isSignature: true,
    name: {
      en: 'Smoked Kokum & Bourbon Sour',
      hi: 'स्मोक्ड कोकम और बॉर्बन सॉर',
    },
    description: {
      en: 'Small-batch bourbon, Konkan kokum reduction, toasted coriander bitters, cinnamon smoke.',
      hi: 'कोंकण कोकम अर्क, भुने धनिये के बिटर्स और दालचीनी के धुएं के साथ।',
    },
    storyNote: {
      en: 'Available as a zero-proof botanical sour on request using smoked tea distillate.',
      hi: 'अनुरोध पर बिना अल्कोहल वाले बॉटैनिकल विकल्प में भी उपलब्ध।',
    },
    ingredients: {
      en: ['Small-batch bourbon', 'Wild kokum syrup', 'Coriander seed bitters', 'Cinnamon bark smoke'],
      hi: ['बॉर्बन', 'कोकम सिरप', 'धनिया बिटर्स', 'दालचीनी का धुआं'],
    },
    allergens: {
      en: 'Contains alcohol (zero-proof version available)',
      hi: 'अल्कोहल युक्त (नॉन-अल्कोहलिक विकल्प उपलब्ध)',
    },
  },
  {
    id: 'jaggery-old-fashioned',
    category: 'drinks',
    price: 595, // Placeholder price (₹)
    calories: 215, // Placeholder approx kcal
    servingSize: { en: '120 ml · Hand-cut ice block', hi: '120 मिली · क्रिस्टल आइस' },
    fireMethod: { en: 'A2 Ghee Fat-Wash · Torch Zest', hi: 'देसी घी वॉश · भुना संतरा' },
    spiceLevel: 1,
    drinkLevel: 5,
    pairingId: 'charred-lamb-chops',
    image: IMAGES.dishJaggeryOldFashioned,
    isVeg: true,
    isSpicy: false,
    isChefsPick: false,
    isGlutenAware: true,
    isSignature: false,
    name: {
      en: 'Ghee-Washed Jaggery Old Fashioned',
      hi: 'घी-वॉश्ड गुड़ ओल्ड फैशन्ड',
    },
    description: {
      en: 'Clarified cultured-ghee spirit, burnt palm jaggery, roasted orange peel.',
      hi: 'देसी घी में इन्फ्यूज्ड स्पिरिट, भुना ताड़ का गुड़ और संतरे का छिलका।',
    },
    storyNote: {
      en: 'Slow-chilled and clarified over 24 hours for a silky mouthfeel that complements charred meats.',
      hi: '24 घंटे धीमे ठंडा करके छानी गई, जो भुने व्यंजनों के साथ बेहतरीन लगती है।',
    },
    ingredients: {
      en: ['Single malt / Rye', 'A2 ghee fat-wash', 'Palm jaggery', 'Charred orange zest'],
      hi: ['सिंगल मॉल्ट', 'देसी घी', 'ताड़ का गुड़', 'भुना संतरा'],
    },
    allergens: {
      en: 'Trace dairy (ghee wash), Contains alcohol',
      hi: 'अल्कोहल युक्त',
    },
  },
];

export const TASTING_MENU = {
  pricePerGuest: 2850, // Placeholder price (₹)
  pairingPrice: 1450, // Placeholder pairing price (₹)
  courses: [
    {
      number: '01',
      title: { en: 'The First Spark', hi: 'पहली चिंगारी' },
      dish: { en: 'Charred Tamarind Rasam & Puffed Millet', hi: 'भुनी इमली रसम और बाजरा क्रिस्प' },
      note: { en: 'Served warm in hand-thrown stoneware to awaken the palate.', hi: 'स्वाद जगाने के लिए मिट्टी के प्याले में गरमागरम परोसा जाता है।' },
    },
    {
      number: '02',
      title: { en: 'Cold & Smoke', hi: 'ठंडक और धुआं' },
      dish: { en: 'Coal-Smoked Burrata Chaat', hi: 'कोयला-स्मोक्ड बुर्राटा चाट' },
      note: { en: 'Heirloom tomato relish, amaranth crunch, and aged tamarind.', hi: 'देसी टमाटर, चौलाई दाना और पुरानी इमली की मिठास।' },
    },
    {
      number: '03',
      title: { en: 'From the Pit', hi: 'तंदूर की भट्ठी से' },
      dish: { en: 'Angaar Kashmiri Lamb Chops or Smoked Kathal Galouti', hi: 'अंगार लैम्ब चॉप्स या स्मोक्ड कटहल गलौटी' },
      note: { en: 'Seared over white-hot babul embers with royal cumin.', hi: 'बबूल के सफेद अंगारों पर शाही जीरे की खुशबू के साथ।' },
    },
    {
      number: '04',
      title: { en: 'Patience in Copper', hi: 'तांबे की देग में सब्र' },
      dish: { en: '24-Hour Black Dal, Nalli Nihari & Black Truffle Kulcha', hi: '24 घंटे की काली दाल, नल्ली निहारी और ट्रफल कुल्चा' },
      note: { en: 'Slow-simmered overnight, served family-style with blistered breads.', hi: 'पूरी रात धीमी आंच पर पकी हुई, गरम तंदूरी रोटियों के साथ।' },
    },
    {
      number: '05',
      title: { en: 'Saffron Finale', hi: 'केसरिया समापन' },
      dish: { en: 'Brûléed Kesar Rasmalai & Smoked Cardamom Tea', hi: 'कैरामलाइज्ड केसर रसमलाई और इलायची कहवा' },
      note: { en: 'Torched jaggery crust paired with Kashmiri kahwa.', hi: 'गुड़ की करारी परत और कश्मीरी कहवे की गर्माहट।' },
    },
  ],
};

/**
 * Curated chapters for the Interactive Menu Catalogue ("The Angaar Folio").
 * Each page pairs left/right editorial chapters cleanly.
 */
export const CATALOGUE_PAGES = [
  {
    id: 'cover',
    type: 'cover',
    folioNumber: '00',
    shortTitle: { en: 'Cover', hi: 'मुखपृष्ठ' },
    title: { en: 'The Angaar Folio', hi: 'अंगार स्वाद ग्रंथ' },
    subtitle: {
      en: 'A printed culinary catalogue of open-fire plates, copper-deg classics, and smoked pours.',
      hi: 'खुली आंच के व्यंजनों, तांबे की देग और स्मोक्ड कॉकटेल्स का संकलित मेन्यू।',
    },
  },
  {
    id: 'starters',
    type: 'dishes',
    folioNumber: '01',
    categories: ['starters'],
    shortTitle: { en: 'Starters', hi: 'स्टार्टर्स' },
    title: { en: 'First Sparks & Cold Smoke', hi: 'पहली चिंगारी और चाट' },
    epigraph: {
      en: 'Crisp textures, tart tamarind, and subtle babul smoke to open the palate.',
      hi: 'कुरकुरापन, इमली की खटास और हल्के धुएं से स्वाद की शुरुआत।',
    },
  },
  {
    id: 'tandoor',
    type: 'dishes',
    folioNumber: '02',
    categories: ['tandoor'],
    shortTitle: { en: 'Tandoor', hi: 'तंदूर' },
    title: { en: 'From the Clay Pit', hi: 'मिट्टी के तंदूर से' },
    epigraph: {
      en: 'Seared at 420°C over white-hot charcoal and basted in cultured ghee.',
      hi: 'दहकते कोयलों पर तेज आंच और देसी घी की खुशबू।',
    },
  },
  {
    id: 'mains',
    type: 'dishes',
    folioNumber: '03',
    categories: ['mains'],
    shortTitle: { en: 'Mains', hi: 'मुख्य व्यंजन' },
    title: { en: 'Patience in Copper', hi: 'तांबे की देग में सब्र' },
    epigraph: {
      en: 'Overnight lentils and six-hour braises, cooked by ember rather than clock.',
      hi: 'पूरी रात पकने वाली दालें और धीमी आंच के शाही व्यंजन।',
    },
  },
  {
    id: 'breads-rice',
    type: 'dishes',
    folioNumber: '04',
    categories: ['breads', 'rice'],
    shortTitle: { en: 'Breads & Rice', hi: 'रोटी व चावल' },
    title: { en: 'Hearth Breads & Aged Grain', hi: 'तंदूरी रोटी और दम बिरयानी' },
    epigraph: {
      en: 'Thirty-six-hour fermented kulchas and two-year aged Pampore saffron basmati.',
      hi: 'खमीरी कुल्चे, लच्छेदार पराठे और केसरिया दम बिरयानी।',
    },
  },
  {
    id: 'desserts-drinks',
    type: 'dishes',
    folioNumber: '05',
    categories: ['desserts', 'drinks'],
    shortTitle: { en: 'Sweets & Bar', hi: 'मिठाइयां व बार' },
    title: { en: 'Saffron Sweets & Smoked Bar', hi: 'मिठाइयां और स्मोक्ड बार' },
    epigraph: {
      en: 'Caramelized milk reductions, clay-set kulfi, and botanical spirit infusions.',
      hi: 'केसर रसमलाई, मटका कुल्फी और क्राफ्ट कॉकटेल्स।',
    },
  },
  {
    id: 'tasting',
    type: 'tasting',
    folioNumber: '06',
    shortTitle: { en: 'Tasting Menu', hi: 'टेस्टिंग मेन्यू' },
    title: { en: 'Chef’s Five-Course Tasting', hi: 'शेफ का पांच-कोर्स टेस्टिंग मेन्यू' },
    epigraph: {
      en: 'A guided evening through every element of the Angaar hearth.',
      hi: 'अंगार रसोई की पूरी यात्रा, पांच विशेष चरणों में।',
    },
  },
];
