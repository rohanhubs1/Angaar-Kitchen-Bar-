/**
 * Central asset registry for Angaar Kitchen & Bar.
 * Drop your real media files into:
 *   - /src/assets/images/<filename>
 *   - /src/assets/videos/<filename>
 *
 * Until a file exists on disk, the <MediaFrame /> component automatically
 * renders a warm, editorial dark placeholder displaying the exact filename
 * and aspect context so the layout remains cohesive and ready for photography.
 */

export const IMAGES = {
  // Navigation & Brand
  navPreviewHome: 'nav-preview-ember.jpg',
  navPreviewMenu: 'nav-preview-thali.jpg',
  navPreviewReserve: 'nav-preview-dining.jpg',
  navPreviewStory: 'nav-preview-chef.jpg',
  navPreviewEvents: 'nav-preview-private-room.jpg',
  navPreviewContact: 'nav-preview-facade.jpg',

  // Home Story Pinned Sequence
  storyEmbers: 'story-charcoal-embers.jpg',
  storySpices: 'story-roasted-spices.jpg',
  storyPlating: 'story-copper-plating.jpg',

  // Signature & Menu Dishes
  dishSmokedBurrata: 'dish-smoked-burrata-chaat.jpg',
  dishCharredLamb: 'dish-charred-lamb-chops.jpg',
  dishBlackDal: 'dish-24h-black-dal.jpg',
  dishGheeRoast: 'dish-ghee-roast-prawns.jpg',
  dishJackfruitHaleem: 'dish-jackfruit-haleem.jpg',
  dishTandooriBroccoli: 'dish-malai-charred-broccoli.jpg',
  dishNalliNihari: 'dish-nalli-nihari.jpg',
  dishTruffleKulcha: 'dish-black-truffle-kulcha.jpg',
  dishKesarRasmalai: 'dish-burnt-kesar-rasmalai.jpg',
  dishSaffronRaan: 'dish-saffron-raan.jpg',
  dishKokumSour: 'dish-smoked-kokum-sour.jpg',
  dishPistaKulfi: 'dish-pistachio-kulfi-tart.jpg',
  dishBiryaniPot: 'dish-awadhi-dum-biryani.jpg',
  dishMurghMakhani: 'dish-heirloom-murgh-makhani.jpg',
  dishWarqiParatha: 'dish-warqi-paratha.jpg',
  dishSattuChaat: 'dish-crispy-lotus-stem.jpg',
  dishJaggeryOldFashioned: 'dish-jaggery-old-fashioned.jpg',
  dishTamarindFizz: 'dish-tamarind-gondhoraj-fizz.jpg',

  // Ambience Masonry Gallery
  ambienceBar: 'ambience-brass-bar.jpg',
  ambienceTable: 'ambience-candlelit-table.jpg',
  ambienceTandoor: 'ambience-open-kitchen.jpg',
  ambienceCourtyard: 'ambience-courtyard-evening.jpg',
  ambienceCocktails: 'ambience-craft-pour.jpg',
  ambienceDetails: 'ambience-terracotta-wall.jpg',

  // Story / Chef Page
  chefPortrait: 'chef-aarav-mehta-portrait.jpg',
  chefKitchenAction: 'chef-plating-pass.jpg',
  sourcingSpices: 'sourcing-whole-spices.jpg',
  sourcingPottery: 'sourcing-clay-vessels.jpg',

  // Events & Private Dining
  eventPrivateRoom: 'event-private-vault.jpg',
  eventCelebration: 'event-chefs-table.jpg',
  eventCorporate: 'event-courtyard-buyout.jpg',
  eventWeeklySpecial: 'event-sunday-dum.jpg',
};

export const VIDEOS = {
  heroFlame: 'hero-open-fire.mp4',
  reelTandoor: 'reel-tandoor-spark.mp4',
  reelTadka: 'reel-ghee-tadka.mp4',
  reelCocktail: 'reel-smoked-cocktail.mp4',
  reelPlating: 'reel-final-garnish.mp4',
  storyFilm: 'story-kitchen-craft.mp4',
};
