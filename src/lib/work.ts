import { film, image, local, localFilm, type Media } from "./media";

export type Industry = "food" | "edu" | "mkt" | "creative" | "fin" | "estate" | "arts" | "travel" | "flowers";
export type Service = "brand" | "web" | "motion" | "social";

export const INDUSTRIES: { value: Industry; label: string; menu: string }[] = [
  { value: "food", label: "Food and drink", menu: "food and drink" },
  { value: "edu", label: "Education and careers", menu: "education and careers" },
  { value: "mkt", label: "Marketing tech", menu: "marketing tech" },
  { value: "creative", label: "Creative services", menu: "creative services" },
  { value: "fin", label: "Finance", menu: "finance" },
  { value: "estate", label: "Real estate", menu: "real estate" },
  { value: "arts", label: "Arts and culture", menu: "arts and culture" },
  { value: "travel", label: "Hospitality and travel", menu: "hospitality and travel" },
  { value: "flowers", label: "Flowers and gifts", menu: "flowers and gifts" },
];

export const SERVICES: { value: Service; label: string; menu: string }[] = [
  { value: "brand", label: "Brand identity", menu: "brand identities" },
  { value: "web", label: "Websites", menu: "websites" },
  { value: "motion", label: "Film and motion", menu: "film and motion" },
  { value: "social", label: "Social and content", menu: "social and content" },
];

export const industryLabel = (v: Industry) => INDUSTRIES.find((i) => i.value === v)!.label;
export const serviceLabel = (v: Service) => SERVICES.find((s) => s.value === v)!.label;

export type WorkItem = {
  title: string;
  blurb: string;
  media: Media;
  thumb: string; // small image for the Index view (Cloudinary name, or a /path)
  wide: boolean; // 16:9 full row, otherwise a 4:5 half
  industry: Industry;
  service: Service;
  concept?: boolean; // studio concept, not a paying client
  caseStudy?: string; // slug under /work, only where a case study exists
  href?: string; // opens this instead of the case study (brand websites open the live site)
  year: number;
};

const T = (name: string, alt: string) => image(name, alt);

export const WORK: WorkItem[] = [
  {
    title: "Streep",
    blurb: "A Dutch flower brand for people who like the odd one, built on the striped tulips that once sent Holland mad.",
    media: local("/media/streep/shopfront.jpg", "A red Amsterdam shopfront with the Streep sign and a yellow window poster that says Nice flaw"),
    thumb: "/media/streep/shopfront.jpg",
    wide: true, industry: "flowers", service: "brand", concept: true, caseStudy: "streep", year: 2026,
  },
  {
    title: "Streep, website",
    blurb: "Scroll through the whole story, light up an old painting with your mouse, then type your name and grow a striped tulip that is only yours.",
    media: { kind: "image", src: "/sites/streep/preview-desktop.jpg", alt: "Streep website" },
    thumb: "/sites/streep/preview-desktop.jpg",
    wide: true, industry: "flowers", service: "web", concept: true, caseStudy: "streep", href: "/work/streep/site", year: 2026,
  },
  {
    title: "Sahl House",
    blurb: "A Doha hotel built around the hour the heat breaks. One drawn stroke for Arabic and Latin, six colours from dawn to night.",
    media: local("/media/sahl-house/twin-billboards.jpg", "Two Sahl House billboards: the house at 05:10 and at 17:05"),
    thumb: "/media/sahl-house/twin-billboards.jpg",
    wide: true, industry: "travel", service: "brand", concept: true, caseStudy: "sahl-house", year: 2026,
  },
  {
    title: "Sahl House website",
    blurb: "A hotel site that takes the colour of the hour in Doha right now.",
    media: { kind: "image", src: "/sites/sahl-house/preview-desktop.jpg", alt: "Sahl House website" },
    thumb: "/sites/sahl-house/preview-desktop.jpg",
    wide: true, industry: "travel", service: "web", concept: true, caseStudy: "sahl-house", href: "/work/sahl-house/site", year: 2026,
  },
  {
    title: "Sahl House room key",
    blurb: "Your key is the colour of the hour you checked in.",
    media: local("/media/sahl-house/room-key.jpg", "A Night room key held in a hand"),
    thumb: "/media/sahl-house/room-key.jpg",
    wide: false, industry: "travel", service: "brand", concept: true, caseStudy: "sahl-house", year: 2026,
  },
  {
    title: "Sahl House at night",
    blurb: "Dinner from sunset. The launch poster at a Doha bus stop.",
    media: local("/media/sahl-house/night-bus-stop.jpg", "Sahl House poster at a bus stop at night"),
    thumb: "/media/sahl-house/night-bus-stop.jpg",
    wide: false, industry: "travel", service: "brand", concept: true, caseStudy: "sahl-house", year: 2026,
  },
  {
    title: "Kola Roasters",
    blurb: "Coffee, offered like kola. A Lagos roaster with a two-ink folk print on every bag.",
    media: localFilm("/media/kola-roasters/launch.mp4", "/media/kola-roasters/launch-poster.jpg", "Kola Roasters product film"),
    thumb: "/media/kola-roasters/launch-poster.jpg",
    wide: true, industry: "food", service: "brand", concept: true, caseStudy: "kola-roasters", year: 2026,
  },
  {
    title: "Kola Roasters, website",
    blurb: "A shop, a café and a ritual. Prints stamp in as you scroll.",
    media: { kind: "image", src: "/sites/kola-roasters/preview-desktop.jpg", alt: "Kola Roasters website" },
    thumb: "/sites/kola-roasters/preview-desktop.jpg",
    wide: true, industry: "food", service: "web", concept: true, caseStudy: "kola-roasters", href: "/work/kola-roasters/site", year: 2026,
  },
  {
    title: "Kola Roasters, out in Yaba",
    blurb: "The cup goes where people go.",
    media: local("/media/kola-roasters/street.jpg", "A Kola cup carried down the street"),
    thumb: "/media/kola-roasters/street.jpg",
    wide: false, industry: "food", service: "brand", concept: true, caseStudy: "kola-roasters", year: 2026,
  },
  {
    title: "Kola Roasters, the shelf",
    blurb: "One step of the kola welcome on every bag.",
    media: local("/media/kola-roasters/shelf.jpg", "Kola Roasters bags on a shop shelf"),
    thumb: "/media/kola-roasters/shelf.jpg",
    wide: false, industry: "food", service: "brand", concept: true, caseStudy: "kola-roasters", year: 2026,
  },
  {
    title: "Wuta",
    blurb: "Suya by fire. A Lagos grill brand where every mark is burned in with a hot iron.",
    media: localFilm("/media/wuta/launch.mp4", "/media/wuta/launch-poster.jpg", "Wuta launch film"),
    thumb: "/media/wuta/launch-poster.jpg",
    wide: true, industry: "food", service: "brand", concept: true, caseStudy: "wuta", year: 2026,
  },
  {
    title: "Wuta, website",
    blurb: "The fire leaves its mark. Menu, packaging, the grills and the shop, on char and ember.",
    media: { kind: "image", src: "/sites/wuta/preview-desktop.jpg", alt: "Wuta website" },
    thumb: "/sites/wuta/preview-desktop.jpg",
    wide: true, industry: "food", service: "web", concept: true, caseStudy: "wuta", href: "/work/wuta/site", year: 2026,
  },
  {
    title: "Wuta, out of home",
    blurb: "Open till 2 a.m., lit up at the bus stop.",
    media: local("/media/wuta/busshelter.jpg", "Wuta poster in a bus shelter at night"),
    thumb: "/media/wuta/busshelter.jpg",
    wide: false, industry: "food", service: "brand", concept: true, caseStudy: "wuta", year: 2026,
  },
  {
    title: "Wuta, packaging",
    blurb: "Burned, not printed. The bag leaves the grill with the iron on it.",
    media: local("/media/wuta/bag.jpg", "Kraft bag burned with the Wuta wordmark"),
    thumb: "/media/wuta/bag.jpg",
    wide: false, industry: "food", service: "brand", concept: true, caseStudy: "wuta", year: 2026,
  },
  {
    title: "Ona Gallery",
    blurb: "A Lagos gallery whose logo is redrawn for every exhibition.",
    media: localFilm("/media/ona-gallery/launch.mp4", "/media/ona-gallery/launch-poster.jpg", "Ona Gallery launch film"),
    thumb: "/media/ona-gallery/launch-poster.jpg",
    wide: true, industry: "arts", service: "brand", concept: true, caseStudy: "ona-gallery", year: 2026,
  },
  {
    title: "Ona Gallery, website",
    blurb: "The logo repaints row by row. Shows, programme, the street posters and the shop.",
    media: { kind: "image", src: "/sites/ona-gallery/preview-desktop.jpg", alt: "Ona Gallery website" },
    thumb: "/sites/ona-gallery/preview-desktop.jpg",
    wide: true, industry: "arts", service: "web", concept: true, caseStudy: "ona-gallery", href: "/work/ona-gallery/site", year: 2026,
  },
  {
    title: "Ona Gallery, street posters",
    blurb: "The city gets the poster first.",
    media: local("/media/ona-gallery/wildposting.jpg", "Ona exhibition posters pasted on a street wall"),
    thumb: "/media/ona-gallery/wildposting.jpg",
    wide: false, industry: "arts", service: "brand", concept: true, caseStudy: "ona-gallery", year: 2026,
  },
  {
    title: "Ona Gallery, title wall",
    blurb: "Each show's logo, cut in vinyl, module by module.",
    media: local("/media/ona-gallery/gallery-vinyl.jpg", "Danfo Frequencies title wall in a white gallery"),
    thumb: "/media/ona-gallery/gallery-vinyl.jpg",
    wide: false, industry: "arts", service: "brand", concept: true, caseStudy: "ona-gallery", year: 2026,
  },
  {
    title: "Tej's Bakes",
    blurb: "A warm, grown-up identity for a cake and pastry kitchen. Made for the moment.",
    media: film("tejs-reel", "Tej's Bakes brand reel"),
    thumb: "tejs-reel-poster",
    wide: true, industry: "food", service: "brand", caseStudy: "tejs-bakes", year: 2026,
  },
  {
    title: "Tej's Bakes, website",
    blurb: "The homepage. Pick a cake, see how ordering works and send the order form.",
    media: { kind: "image", src: "/sites/tejs-bakes/preview-desktop.jpg", alt: "Tej's Bakes website" },
    thumb: "/sites/tejs-bakes/preview-desktop.jpg",
    wide: true, industry: "food", service: "web", caseStudy: "tejs-bakes", href: "/work/tejs-bakes/site", year: 2026,
  },
  {
    title: "Afriment",
    blurb: "Rebrand for a platform that turns trained talent into hired talent.",
    media: T("afriment-cover", "Afriment"),
    thumb: "afriment-cover",
    wide: false, industry: "edu", service: "brand", caseStudy: "afriment", year: 2026,
  },
  {
    title: "Tandari",
    blurb: "An AI creator marketing studio, branded loud and local.",
    media: T("tandari-cover", "Tandari"),
    thumb: "tandari-cover",
    wide: false, industry: "mkt", service: "brand", concept: true, caseStudy: "tandari", year: 2026,
  },
  {
    title: "Daniekeys Studios",
    blurb: "Our own rebrand. Two values, one grey and the arrow-key d.",
    media: T("daniekeys-cover", "Daniekeys Studios"),
    thumb: "daniekeys-cover",
    wide: true, industry: "creative", service: "brand", caseStudy: "daniekeys-studios", year: 2026,
  },
  {
    title: "Tej's Bakes, launch posts",
    blurb: "Five posts for launch week.",
    media: T("tejs-launch-posts", "Tej's Bakes, launch posts"),
    thumb: "tejs-launch-posts",
    wide: false, industry: "food", service: "social", caseStudy: "tejs-bakes", year: 2026,
  },
  {
    title: "Tandari, product screens",
    blurb: "The brief writer and creator match on mobile.",
    media: T("tandari-product-screens", "Tandari, product screens"),
    thumb: "tandari-product-screens",
    wide: false, industry: "mkt", service: "web", concept: true, caseStudy: "tandari", year: 2026,
  },
  {
    title: "Afriment, website",
    blurb: "A homepage that speaks to talent and to hiring teams.",
    media: T("afriment-website", "Afriment, website"),
    thumb: "afriment-website",
    wide: true, industry: "edu", service: "web", caseStudy: "afriment", year: 2026,
  },
  {
    title: "Tej's Bakes, stationery",
    blurb: "The cover on card stock, ready for every order.",
    media: T("tejs-stationery", "Tej's Bakes, stationery"),
    thumb: "tejs-stationery",
    wide: false, industry: "food", service: "brand", caseStudy: "tejs-bakes", year: 2026,
  },
  {
    title: "Daniekeys Studios, out of home",
    blurb: "The ambition line, lit up at night.",
    media: T("daniekeys-ooh", "Daniekeys Studios, out of home"),
    thumb: "daniekeys-ooh",
    wide: false, industry: "creative", service: "brand", caseStudy: "daniekeys-studios", year: 2026,
  },
  {
    title: "Tandari, brand film",
    blurb: "Bring your people. A loud, local launch film.",
    media: film("tandari-film", "Tandari, brand film"),
    thumb: "tandari-film-poster",
    wide: true, industry: "mkt", service: "motion", concept: true, caseStudy: "tandari", year: 2026,
  },
  {
    title: "Tandari, website",
    blurb: "The live landing page. Type what you're launching and watch it work.",
    media: { kind: "image", src: "/sites/tandari/preview-desktop.jpg", alt: "Tandari website" },
    thumb: "/sites/tandari/preview-desktop.jpg",
    wide: true, industry: "mkt", service: "web", concept: true, caseStudy: "tandari", href: "/work/tandari/site", year: 2026,
  },
  {
    title: "Afriment, social",
    blurb: "A simple three-step story for every cohort.",
    media: T("afriment-social", "Afriment, social"),
    thumb: "afriment-social",
    wide: false, industry: "edu", service: "social", caseStudy: "afriment", year: 2026,
  },
  {
    title: "Tej's Bakes, how to order",
    blurb: "Three steps, one DM.",
    media: T("tejs-how-to-order", "Tej's Bakes, how to order"),
    thumb: "tejs-how-to-order",
    wide: false, industry: "food", service: "social", caseStudy: "tejs-bakes", year: 2026,
  },
  {
    title: "Daniekeys Studios, merch",
    blurb: "The mark, small and quiet, on black.",
    media: T("daniekeys-merch", "Daniekeys Studios, merch"),
    thumb: "daniekeys-merch",
    wide: false, industry: "creative", service: "brand", caseStudy: "daniekeys-studios", year: 2026,
  },
  {
    title: "Tandari, launch posts",
    blurb: "Pidgin first, bright and fast.",
    media: T("tandari-launch-posts", "Tandari, launch posts"),
    thumb: "tandari-launch-posts",
    wide: false, industry: "mkt", service: "social", concept: true, caseStudy: "tandari", year: 2026,
  },
  {
    title: "Ire, launch film",
    blurb: "Good money moves. A Lagos money app, launched with a 40-second brand film.",
    media: film("ire-launch", "Ire, launch film"),
    thumb: "ire-launch-poster",
    wide: true, industry: "fin", service: "motion", concept: true, caseStudy: "ire", year: 2026,
  },
  {
    title: "Ire, product film",
    blurb: "Tap. Paid. A dark, cinematic app launch film for the Ire money app.",
    media: film("ire-product", "Ire, product film"),
    thumb: "ire-product-poster",
    wide: true, industry: "fin", service: "motion", concept: true, caseStudy: "ire", year: 2026,
  },
  {
    title: "Ire, website",
    blurb: "The live launch site, with the striped mark in 3D. Open it and scroll.",
    media: { kind: "image", src: "/sites/ire/preview-desktop.jpg", alt: "Ire website" },
    thumb: "/sites/ire/preview-desktop.jpg",
    wide: true, industry: "fin", service: "web", concept: true, caseStudy: "ire", href: "/work/ire/site", year: 2026,
  },
  {
    title: "Zaharyn Residences",
    blurb: "Sea-view residences in Lusail, branded around a doorway and the Gulf at first light.",
    media: film("zaharyn-film", "Zaharyn Residences launch film"),
    thumb: "zaharyn-film-poster",
    wide: true, industry: "estate", service: "brand", concept: true, caseStudy: "zaharyn", year: 2026,
  },
  {
    title: "Zaharyn, website",
    blurb: "The door opens, first light or after dark, and one window lights up for you.",
    media: { kind: "image", src: "/sites/zaharyn/preview-desktop.jpg", alt: "Zaharyn Residences website" },
    thumb: "/sites/zaharyn/preview-desktop.jpg",
    wide: true, industry: "estate", service: "web", concept: true, caseStudy: "zaharyn", href: "/work/zaharyn/site", year: 2026,
  },
  {
    title: "Zaharyn, out of home",
    blurb: "Come home to Lusail, glowing after dark.",
    media: T("zaharyn-bus-shelter", "Zaharyn bus shelter poster at night"),
    thumb: "zaharyn-bus-shelter",
    wide: false, industry: "estate", service: "brand", concept: true, caseStudy: "zaharyn", year: 2026,
  },
  {
    title: "Zaharyn, print",
    blurb: "One light on. Yours. For the sales gallery walls.",
    media: T("zaharyn-poster-night", "Zaharyn One Light On poster"),
    thumb: "zaharyn-poster-night",
    wide: false, industry: "estate", service: "brand", concept: true, caseStudy: "zaharyn", year: 2026,
  },
  {
    title: "Tej's Bakes, logo system",
    blurb: "Wordmark, seal and rosette, on every colour in the palette.",
    media: T("tejs-logo-system", "Tej's Bakes, logo system"),
    thumb: "tejs-logo-system",
    wide: true, industry: "food", service: "brand", caseStudy: "tejs-bakes", year: 2026,
  },
  {
    title: "Tej's Bakes, small chops",
    blurb: "The party starts here.",
    media: T("tejs-small-chops", "Tej's Bakes, small chops"),
    thumb: "tejs-small-chops",
    wide: false, industry: "food", service: "social", caseStudy: "tejs-bakes", year: 2026,
  },
  {
    title: "Tej's Bakes, wedding cakes",
    blurb: "Say yes to the cake.",
    media: T("tejs-wedding-cakes", "Tej's Bakes, wedding cakes"),
    thumb: "tejs-wedding-cakes",
    wide: false, industry: "food", service: "social", caseStudy: "tejs-bakes", year: 2026,
  },
];
