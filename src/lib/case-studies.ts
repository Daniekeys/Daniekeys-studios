import { film, image, local, localFilm, type Media } from "./media";

// A case study page. Add a new project as a new entry here; /work/[slug]
// builds it with the same layout. Point its WORK items at it with caseStudy.
//
// Gallery blocks render top to bottom: "full" is one 16:10 frame, "pair" two
// 4:5 frames, "trio" three 4:5 frames (each can take its own ratio; "narrow"
// centres a very tall full image), "posts" a grid of 4:5 social posts,
// "screens" a row of phone screens, "line" a big centred sentence, "section"
// a label and a line that starts a new part of the page, "site" the brand
// website in a browser and phone frame (see src/lib/sites.ts).
export type Block =
  | { type: "full"; media: Media; ratio?: string; narrow?: boolean }
  | { type: "pair"; media: [Media, Media]; ratio?: string }
  | { type: "trio"; media: [Media, Media, Media]; ratio?: string }
  | { type: "posts"; media: Media[] }
  | { type: "screens"; media: Media[] }
  | { type: "line"; text: string }
  | { type: "section"; label: string; text: string }
  | { type: "video"; src: string; poster: string; alt: string; ratio?: string }
  | { type: "site"; slug: string };

export type CaseStudy = {
  slug: string;
  title: string;
  kind: "Client" | "Studio concept" | "Own brand";
  industry: string;
  year: number;
  intro: string;
  hero: Media;
  heroBg: string;
  services: string;
  team: string;
  why?: { label: string; text: string };
  brief: string;
  challenge: string;
  approach: string;
  // The selling: who buys, why the work makes them buy, and what we'd track.
  buyer?: string;
  whySells?: string;
  measure?: string;
  // Only real results, and only once the client has said yes. Left out until then.
  result?: string;
  gallery: Block[];
  credits: { role: string; name: string }[];
  next: { title: string; href: string; media: Media };
};

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "tejs-bakes",
    title: "Tej's Bakes",
    kind: "Client",
    industry: "Food and drink",
    year: 2026,
    intro:
      "A warm, grown-up identity for a cake and pastry kitchen, built to look as good on a wedding table as it does in a DM.",
    hero: film("tejs-reel", "Tej's Bakes brand reel"),
    heroBg: "#3A1E1A",
    services: "Strategy, brand identity, website, social, brand reel",
    team: "Daniel Ayeni",
    brief:
      "Tej's makes cakes for birthdays, weddings and every small win in between, plus pastries and small chops. The business had grown on word of mouth and needed a brand that felt as special as the cakes.",
    challenge:
      "Bakery branding is crowded with the same pastel script logos. Tej needed something warm and personal that still looked like a proper business, from the WhatsApp catalogue to the box on the table.",
    approach:
      "We built it around the moment itself. A warm serif wordmark with a rosette and a candle flame tucked into the j, a scalloped seal, a chocolate drip that frames posts and packaging, and a palette named after the table: Zobo Red, Cocoa, Vanilla Cream, Butter, Chin Chin Gold and Icing Blush. One line holds it together: Made for the moment.",
    buyer:
      "People ordering a cake for a moment that matters: a birthday, a wedding, a graduation. Most hear about Tej from a friend, then check her Instagram or WhatsApp before they trust her with the day.",
    whySells:
      "That check is where orders are won or lost. A wedding cake is a big risk, so the brand has to look like a business that won't let you down. A proper identity, a clear menu and three steps to order answer the two questions every buyer asks before paying: can I trust her, and how do I order? The chocolate drip and the seal make every post easy to recognise when it gets shared, so each happy customer advertises the next order.",
    measure:
      "Orders each month through the website form and WhatsApp, how many first-time buyers came from a share or a referral, and how many customers come back for the next birthday.",
    gallery: [
      { type: "full", media: image("tejs-cover", "Tej's Bakes cover: wordmark and scalloped shapes") },
      {
        type: "pair",
        media: [
          image("tejs-stationery", "Tej's card on a kraft envelope"),
          image("tejs-wedding-cakes", "Post: Say yes to the cake"),
        ],
      },
      { type: "line", text: "Made for the moment." },
      { type: "full", media: image("tejs-logo-system", "Tej's logo versions") },
      { type: "full", media: image("tejs-palette", "Tej's colour palette") },
      {
        type: "trio",
        media: [
          image("tejs-launch-posts", "Post: Another year, sweeter"),
          image("tejs-small-chops", "Post: The party starts here"),
          image("tejs-how-to-order", "Post: Ordering is easy as cake"),
        ],
      },
      { type: "section", label: "The website", text: "A homepage that sells the moment: the cake menu, small chops, three steps to order and an order form, all in the brand." },
      { type: "site", slug: "tejs-bakes" },
    ],
    credits: [
      { role: "Strategy, design and motion", name: "Daniel Ayeni" },
      { role: "Made with", name: "Figma, Claude" },
    ],
    next: { title: "Afriment", href: "/work/afriment", media: image("afriment-wordmark", "Afriment wordmark") },
  },
  {
    slug: "afriment",
    title: "Afriment",
    kind: "Client",
    industry: "Education and careers",
    year: 2026,
    intro: "A rebrand for a platform that turns trained talent into hired talent, without losing the blue people already know.",
    hero: image("afriment-wordmark", "Afriment wordmark with the constellation of linked points"),
    heroBg: "#F4F3EF",
    services: "Brand identity, website, social",
    team: "Daniekeys Studios",
    brief:
      "Afriment takes people from training to internships to real jobs. It needed one brand that speaks to the talent and to the teams hiring them.",
    challenge:
      "People already knew Afriment by its blue. The new brand had to feel sharper and ready for hiring teams, without throwing that away.",
    approach:
      "We kept the blue and gave it a system. A clean wordmark with an orange full stop, and a constellation of linked points for people connecting to work. The story fits in three steps, Learn, Intern, Get hired, and it runs from the bus shelter to the homepage. The first round explored four routes in new colours before the final brand settled on the blue.",
    buyer:
      "Two buyers at once. Graduates and career switchers who want a job, not another certificate, and hiring teams who need people who can do the work from day one.",
    whySells:
      "Each side asks a different question. Talent asks, will this actually get me hired? Employers ask, are these people ready? Learn, Intern, Get hired answers both in three words, because it shows the path ends in a job. Keeping the blue protects the trust Afriment had already earned, and the sharper system makes it credible enough for a hiring manager to take the call.",
    measure:
      "Cohort sign-ups, how many trainees move into internships and jobs, and how many companies come back to hire from the next cohort.",
    gallery: [
      {
        type: "pair",
        media: [
          image("afriment-cover", "Afriment poster in a bus shelter: From trained to hired"),
          image("afriment-social", "Afriment post: Learn. Intern. Get hired."),
        ],
      },
      { type: "line", text: "From trained to hired." },
      { type: "full", media: image("afriment-website", "Afriment homepage on a laptop: Talent, ready for work") },
      { type: "full", media: image("afriment-logo-round-1", "Afriment logo, round 1: four routes") },
    ],
    credits: [{ role: "Studio", name: "Daniekeys Studios" }],
    next: { title: "Tandari", href: "/work/tandari", media: image("tandari-cover", "Tandari billboard at dusk") },
  },
  {
    slug: "tandari",
    title: "Tandari",
    kind: "Studio concept",
    industry: "Marketing tech",
    year: 2026,
    intro:
      "An AI creator marketing studio, branded loud and local. A studio concept: we wrote the brief ourselves, and the brands, names and amounts in it are samples.",
    hero: film("tandari-film", "Tandari brand film: Bring your people"),
    heroBg: "#2B2FD9",
    services: "Brand identity, product design, brand film, social",
    team: "Daniekeys Studios",
    brief:
      "Tandari is a platform where brands post briefs, get matched with the right creators, and creators get paid on time. We wanted to see what a Nigerian creator platform could look like if it felt as loud as the culture it serves.",
    challenge:
      "Creator platforms tend to look like generic tech. Tandari had to feel local and full of life, and still be clear enough to trust with a brief and a payment.",
    approach:
      "The mark is the bead T. Five beads, like the resist dots in Adire cloth or people coming together, line up into a T, and one bead is the AI spark. The palette is named after home: Danfo yellow, Adire indigo, Zobo pink and Palm green. The voice goes Pidgin first, and the film says it in three words: Bring your people.",
    buyer:
      "Marketing managers at Nigerian brands who want creator campaigns without chasing influencers in their DMs, and creators who want steady briefs and to be paid on time.",
    whySells:
      "On both sides the real objection is trust. Brands worry about wasted budget, and creators worry about not getting paid. A platform that looks like generic tech feels like it could disappear tomorrow. Tandari's loud, local brand shows it understands this market, and the product screens and brief box show how it works before anyone signs up. The copy speaks Pidgin first, in the creators' own voice, so they share it with each other.",
    measure:
      "Brand briefs posted, creator sign-ups, how fast a brief gets matched, and on-time payouts, which is the number creators will talk about most.",
    gallery: [
      { type: "full", media: image("tandari-identity", "Tandari identity overview"), ratio: "1600/1100" },
      { type: "full", media: image("tandari-brand-in-the-world", "Tandari creator kit, merch and moments"), ratio: "1600/1240" },
      { type: "section", label: "The logo", text: "Round one had four routes. The bead T is the one that stuck." },
      { type: "full", media: image("tandari-logo-round-1", "Tandari logo, round 1: four ways to say brands meet creators") },
      { type: "full", media: image("tandari-bead-t", "The bead T: people gathering into one") },
      { type: "pair", media: [image("tandari-book-03-logo", "The Tandari logo"), image("tandari-book-04-construction", "Logo construction")], ratio: "16/10" },
      { type: "full", media: image("tandari-book-05-logo-versions", "Tandari logo versions") },
      { type: "line", text: "Brands meet the right creators." },
      { type: "section", label: "Brand book", text: "Seventeen pages: colour, type, shapes and pattern, then the product, the merch and the brand out in the wild." },
      { type: "pair", media: [image("tandari-book-01-cover", "Brand book cover"), image("tandari-book-02-introduction", "Every brand needs a voice people trust")], ratio: "16/10" },
      { type: "pair", media: [image("tandari-book-06-colour", "Colour palette: loud like a danfo, calm like a good brief"), image("tandari-book-07-typography", "Typography")], ratio: "16/10" },
      { type: "pair", media: [image("tandari-book-08-shapes", "Shape system: everything comes from the logo"), image("tandari-book-09-pattern", "Pattern in two colourways")], ratio: "16/10" },
      { type: "pair", media: [image("tandari-book-10-creator-app", "Creator app: one app for every deal"), image("tandari-book-11-dashboard", "Brand dashboard: type one line, get a campaign")], ratio: "16/11" },
      { type: "pair", media: [image("tandari-book-12-in-the-wild", "Where the deals happen"), image("tandari-book-13-stationery", "Stationery and stickers")], ratio: "16/10" },
      { type: "pair", media: [image("tandari-book-14-pop-up", "Pop-up stand and backdrop"), image("tandari-book-15-social", "Social posts")], ratio: "16/10" },
      { type: "pair", media: [image("tandari-book-16-hoodies-caps", "Merch: hoodies and caps"), image("tandari-book-17-polos-tote", "Merch: polos and tote")], ratio: "16/10" },
      { type: "section", label: "Amplified toolkit", text: "The kit for campaigns: named colourways, app icons, the header highlighter, the bead path, stickers, photography and templates." },
      { type: "full", media: image("tandari-kit-a10-toolkit", "The amplified toolkit") },
      { type: "pair", media: [image("tandari-kit-a04-voice", "Voice in action"), image("tandari-kit-a05-colourways", "Named colourways")], ratio: "16/10" },
      { type: "pair", media: [image("tandari-kit-a06-app-icons", "Pick your icon: app icon colourways"), image("tandari-kit-a07-type", "Type specimen")], ratio: "16/10" },
      { type: "pair", media: [image("tandari-kit-a08-highlighter", "Header highlighter"), image("tandari-kit-a09-bead-path", "The bead T as a window")], ratio: "16/10" },
      { type: "pair", media: [image("tandari-kit-a11-photography", "Photography: real people, real places"), image("tandari-kit-a13-stickers", "Sticker library")], ratio: "16/10" },
      { type: "pair", media: [image("tandari-kit-a15-in-hand", "In their hands"), image("tandari-kit-a16-campaign-cards", "Open briefs, styled like tickets")], ratio: "16/10" },
      { type: "pair", media: [image("tandari-kit-a17-social", "Social templates"), image("tandari-kit-a18-poster-wall", "Poster wall")], ratio: "16/10" },
      { type: "pair", media: [image("tandari-kit-a19-merch", "More merch: things people actually keep"), image("tandari-kit-a20-sign-off", "Sign-off: see you on the timeline")], ratio: "16/10" },
      { type: "section", label: "The website", text: "A live landing page for brands and creators. Open it, scroll it, type in the brief box." },
      { type: "site", slug: "tandari" },
      { type: "section", label: "Out in the world", text: "Billboards, walls, the commute, the website and the phone in your hand." },
      { type: "full", media: image("tandari-ooh-skyline", "Tandari billboards over the skyline") },
      { type: "pair", media: [image("tandari-ooh-drive-in", "Drive-in billboard"), image("tandari-ooh-mural", "Street wall mural")], ratio: "16/10" },
      { type: "pair", media: [image("tandari-ooh-commute", "On the commute"), image("tandari-ooh-roadside", "Roadside and street")], ratio: "16/10" },
      { type: "pair", media: [image("tandari-website", "The website"), image("tandari-in-their-hands", "In their hands")], ratio: "16/10" },
      { type: "pair", media: [image("tandari-desk-and-feed", "Desk and feed"), image("tandari-small-details", "Small details, big brand")], ratio: "16/10" },
      { type: "pair", media: [image("tandari-cover", "Tandari billboard at dusk"), image("tandari-launch-posts", "Tandari launch post: Get paid on time")] },
    ],
    credits: [{ role: "Studio", name: "Daniekeys Studios" }],
    next: { title: "Ire", href: "/work/ire", media: image("ire-launch-poster", "Ire wordmark and cards") },
  },
  {
    slug: "ire",
    title: "Ire",
    kind: "Studio concept",
    industry: "Finance",
    year: 2026,
    intro:
      "Good money moves. A brand and motion system for a Lagos money app, launched with two films. A studio concept, so the names and amounts are samples.",
    hero: film("ire-launch", "Ire launch film"),
    heroBg: "#241A33",
    services: "Brand identity, motion, launch film, product film",
    team: "Daniekeys Studios",
    brief:
      "Ire is a money app for Lagos. Every bill gets a Jar, Ajo lets friends save together, and there are insights and a dollar card. We set the brief ourselves: build the brand, then the films that would launch it.",
    challenge:
      "Money apps tend to look cold, or all the same shade of blue. Ire had to feel warm and confident, and each feature had to make sense in a few seconds of film.",
    approach:
      "We built a brand motion framework first: the ire wordmark and its striped mark, bold cards, and lime and lilac on a deep night purple. Then two films. The launch film walks through the system, from the cards to the website to the merch. The product film goes dark and cinematic: Money moves fast in Lagos. Your money, sorted.",
    buyer:
      "Young working Lagosians juggling rent, bills, ajo and side hustles. They already have a bank app, but they still run out before month end.",
    whySells:
      "Nobody switches money apps for a nicer colour. People switch when they believe a new app fixes a real problem. Each film shows one feature solving one Lagos problem in a few seconds, Jars for bills and Ajo for saving with friends, so the benefit lands before the viewer scrolls away. The warm brand feels trustworthy without looking like every other blue bank, and one feature per post gives every ad a clear reason why.",
    measure:
      "Downloads from each film and post, sign-ups completed, how many new users set up their first Jar or Ajo, and cost per install on paid ads.",
    gallery: [
      { type: "section", label: "Identity", text: "The ire wordmark and its striped mark, in every colourway, with the rules for using it." },
      { type: "full", media: image("ire-logo-variations", "Ire logo variations and usage"), ratio: "1600/1360" },
      { type: "full", media: image("ire-cards", "Ire cards") },
      { type: "section", label: "The website", text: "The launch site: the striped mark in 3D, Jars, Ajo and cards, told as you scroll." },
      { type: "site", slug: "ire" },
      { type: "section", label: "The app", text: "Six screens: home, Jars, Ajo, cards, a payment and insights." },
      {
        type: "screens",
        media: [
          image("ire-screen-home", "Ire app: Home"),
          image("ire-screen-jars", "Ire app: Jars"),
          image("ire-screen-ajo", "Ire app: Ajo"),
          image("ire-screen-cards", "Ire app: Cards"),
          image("ire-screen-paid", "Ire app: Payment done"),
          image("ire-screen-insights", "Ire app: Insights"),
        ],
      },
      { type: "full", media: image("ire-features", "Ire: Jars, Ajo, Insights, Bills, Cards and Dollar card in one place") },
      { type: "section", label: "The films", text: "Seven boards first: a title, a hook, the approach, then one feature at a time. Then the launch film and the product film." },
      { type: "full", media: image("ire-board-title", "Film board 1: Title"), ratio: "16/9" },
      { type: "pair", media: [image("ire-board-hook", "Film board 2: Light bill? Already sorted."), image("ire-board-approach", "Film board 3: Made for Lagos. Built as a system.")], ratio: "16/9" },
      { type: "pair", media: [image("ire-board-jars", "Film board 4: Every bill gets a Jar"), image("ire-board-cards", "Film board 5: Four colours. One wallet.")], ratio: "16/9" },
      { type: "pair", media: [image("ire-board-ajo", "Film board 6: Ajo with your people"), image("ire-board-end-card", "Film board 7: Good money moves")], ratio: "16/9" },
      { type: "line", text: "Good money moves." },
      { type: "full", media: film("ire-product", "Ire product film: Tap. Paid.") },
      { type: "full", media: image("ire-sorted", "Ire: Your money, sorted") },
      { type: "section", label: "Social", text: "Eight launch posts, one feature each." },
      {
        type: "posts",
        media: [
          image("ire-post-good-money-moves", "Ire post: Good money moves"),
          image("ire-post-bills-sorted", "Ire post: Bills sorted before they bite"),
          image("ire-post-landlord-who", "Ire post: Your rent Jar is 80% full. Landlord who?"),
          image("ire-post-owambe-fund", "Ire post: Aso ebi money? Locked in."),
          image("ire-post-ajo", "Ire post: Ajo with your people"),
          image("ire-post-cards", "Ire post: Pick a colour. Pay anywhere."),
          image("ire-post-good-fortune", "Ire post: Ire means good fortune"),
          image("ire-post-plot-twist", "Ire post: Plot twist"),
        ],
      },
      { type: "section", label: "Out in the world", text: "The website, the merch and the brand at full size." },
      { type: "full", media: image("ire-website", "Ire website: a site that moves like the app") },
      { type: "full", media: image("ire-merch", "Ire cap, embroidered") },
      { type: "full", media: image("ire-brand-at-scale", "Ire brand at scale: app, merch and people"), ratio: "1920/4288", narrow: true },
    ],
    credits: [{ role: "Studio", name: "Daniekeys Studios" }],
    next: { title: "Zaharyn Residences", href: "/work/zaharyn", media: image("zaharyn-tower-bluehour", "The Zaharyn tower at blue hour") },
  },
  {
    slug: "zaharyn",
    title: "Zaharyn Residences",
    kind: "Studio concept",
    industry: "Real estate",
    year: 2026,
    intro:
      "A brand, a launch film and a website for a tower of sea-view residences in Lusail Marina. A studio concept, so the development, the tower and every detail in it are samples.",
    hero: film("zaharyn-film", "Zaharyn Residences launch film"),
    heroBg: "#13233A",
    services: "Naming, brand identity, launch film, website",
    team: "Daniekeys Studios",
    brief:
      "A new address in Lusail needed a name, an identity and a launch kit that feel at home in Qatar and premium to buyers anywhere. We set the brief ourselves: sell a feeling, not square metres.",
    challenge:
      "Gulf property branding leans on black, gold and towers. Everything looks the same, and none of it says home.",
    approach:
      "We built the brand around one picture: your own doorway, with the sun coming up over the Gulf behind it. Both As in Zaharyn are redrawn as pointed arches, and a gold sun rests on the crossbar. Limestone by day, Gulf Night after dark, no black anywhere. Every image is seen through the arch, and the voice stays calm: Everything, minutes away.",
    buyer:
      "Expat professionals working in Doha, and GCC families buying a second home by the sea. They compare many towers, often from abroad, before they ever book a visit.",
    whySells:
      "When every tower is sold with the same black, gold and skyline, buyers can't tell them apart, so they decide on price. Zaharyn gives them one reason to remember it. The doorway and the one window lighting up sell the feeling of coming home, not square metres. The film and the website let a buyer abroad walk through the place before they fly in, and the private viewing at sunrise turns interest into a booked visit, which is where property actually gets sold.",
    measure:
      "Private viewings booked, cost per lead from the film and the website, how many enquiries come from abroad, and how many viewings turn into reservations.",
    gallery: [
      { type: "full", media: image("zaharyn-identity", "Zaharyn wordmark with the Doorway mark and the Arabic name"), ratio: "2000/1188" },
      { type: "full", media: image("zaharyn-billboard", "Zaharyn billboard against a dusk sky"), ratio: "2000/1135" },
      { type: "section", label: "The doorway", text: "An A that opens like a door. The crossbar becomes the transom, and the sun sits on it: first light over the Gulf, seen from your own front door." },
      { type: "full", media: image("zaharyn-doorway", "The Doorway mark and the gold wordmark on Gulf Night"), ratio: "2000/1671" },
      { type: "full", media: image("zaharyn-logo-family", "Zaharyn logo family on limestone, Gulf Night and dune"), ratio: "2000/988" },
      { type: "pair", media: [image("zaharyn-card", "Gulf Night card with the Doorway mark in gold foil"), image("zaharyn-invitation", "Private viewing invitation on a kraft envelope")], ratio: "4/3" },
      { type: "section", label: "Colour and type", text: "Limestone by day, Gulf Night after dark. Gold is the light, so it stays small. Bodoni Moda for the headlines, Jost for everything you read." },
      { type: "full", media: image("zaharyn-colour", "Zaharyn colour: limestone, Gulf Night, dune, Katara gold and Corniche"), ratio: "2000/1650" },
      { type: "full", media: image("zaharyn-type", "Zaharyn typography: Bodoni Moda, Jost and Noto Naskh Arabic"), ratio: "2000/940" },
      { type: "section", label: "First light windows", text: "The arch is the camera. Every image in the brand is seen through a doorway, and when there is no photo, the window holds the Gulf itself." },
      { type: "full", media: image("zaharyn-windows", "First light windows at dawn, dusk and one lit room"), ratio: "2000/1356" },
      { type: "section", label: "The film", text: "Sixty seconds from sunrise over the Gulf to one light on in the tower. Doha's dhows, Katara and the marina, then the tower itself, rendered with AI." },
      { type: "pair", media: [image("zaharyn-tower-dawn", "The Zaharyn tower at dawn"), image("zaharyn-tower-bluehour", "The Zaharyn tower at blue hour")], ratio: "16/9" },
      { type: "full", media: film("zaharyn-film-vertical", "Zaharyn launch film, vertical cut"), ratio: "9/16", narrow: true },
      { type: "section", label: "In the world", text: "A private viewing at sunrise, posters for the sales gallery walls, a bus shelter glowing after dark and a mobile site with one arch, one line and one button." },
      { type: "pair", media: [image("zaharyn-poster-palm", "First Light poster in a white frame beside a palm leaf"), image("zaharyn-poster-night", "One Light On poster in a wooden frame")], ratio: "3/2" },
      { type: "full", media: image("zaharyn-bus-shelter", "Come home to Lusail, on a bus shelter at night"), ratio: "3/4", narrow: true },
      { type: "full", media: image("zaharyn-mobile", "The Zaharyn mobile site on a phone"), ratio: "2000/1120" },
      { type: "line", text: "Everything, minutes away." },
      { type: "full", media: image("zaharyn-voice", "Zaharyn voice: few words about light, the sea and time"), ratio: "2000/1127" },
      { type: "section", label: "The website", text: "The door opens as the site loads. Switch between first light and after dark, walk through the arch into a residence, then watch the tower light up one window at a time." },
      { type: "site", slug: "zaharyn" },
    ],
    credits: [
      { role: "Brand, film and website", name: "Daniekeys Studios" },
      { role: "Made with", name: "Claude" },
    ],
    next: { title: "Ona Gallery", href: "/work/ona-gallery", media: local("/media/ona-gallery/gallery-wall.jpg", "Ona title wall") },
  },
  {
    slug: "ona-gallery",
    title: "Ona Gallery",
    kind: "Studio concept",
    industry: "Arts and culture",
    year: 2026,
    intro:
      "A contemporary art gallery in Lagos whose logo is redrawn for every exhibition. A studio concept, so the gallery, the artists and the shows are samples.",
    hero: localFilm("/media/ona-gallery/launch.mp4", "/media/ona-gallery/launch-poster.jpg", "Ona Gallery launch film"),
    heroBg: "#0E0E0E",
    services: "Naming, brand identity, motion, launch film, website, toolkit",
    team: "Daniekeys Studios",
    brief:
      "Ona shows contemporary art from Lagos and the wider continent, with a new exhibition every eight weeks. We set the brief ourselves: a gallery brand that makes room for the artists and still looks like nobody else in the city.",
    challenge:
      "Gallery brands usually go quiet and white so the art can speak. Ona needed that respect for the work, plus something Lagos would recognise on a poster wall from across the road.",
    approach:
      "Ọnà is Yoruba for art, design and pattern. The logo is drawn on a module grid, and every show gives us one new module taken from the work itself: okoto rings for an adire show, a breeze block for Lagos modernism, the danfo's two black bands for a sound piece about one bus route. One red module never moves. In motion the sign repaints row by row, like a painter changing it overnight.",
    gallery: [
      { type: "full", media: local("/media/ona-gallery/gallery-wall.jpg", "A white gallery wall with the Ona logo in breeze block modules and the Breeze Block title"), ratio: "3/2" },
      { type: "line", text: "Every exhibition redraws our logo." },
      { type: "full", media: localFilm("/media/ona-gallery/motion-loop.mp4", "/media/ona-gallery/motion-loop-poster.jpg", "The Ona logo repainting row by row for each show"), ratio: "16/9" },
      { type: "section", label: "The system", text: "One grid, one red module, and a new module for every show. Archivo condensed for the names, Courier for the labels on the wall." },
      { type: "full", media: local("/media/ona-gallery/identity.jpg", "Ona identity system: the grid, the modules and the type"), ratio: "1400/2012", narrow: true },
      { type: "full", media: local("/media/ona-gallery/routes.jpg", "Ona logo routes, round one"), ratio: "1360/530" },
      { type: "full", media: local("/media/ona-gallery/posters.jpg", "Three exhibition posters: Eleko, Breeze Block, Danfo Frequencies"), ratio: "1500/794" },
      { type: "section", label: "In the rooms", text: "The show's logo is cut in vinyl for the title wall and peeled off when the show closes. Every catalogue prints the module at full size." },
      { type: "pair", media: [local("/media/ona-gallery/gallery-vinyl.jpg", "Danfo Frequencies title wall, a visitor walking past"), local("/media/ona-gallery/catalogue.jpg", "A hand turning a page of catalogue 03")], ratio: "4/5" },
      { type: "pair", media: [local("/media/ona-gallery/facade.jpg", "The gallery facade with the logo in 51 steel modules, rendered"), local("/media/ona-gallery/catalogues-render.jpg", "Catalogues in light through a breeze block screen, rendered")], ratio: "16/11" },
      { type: "section", label: "On the street", text: "Every opening goes up on the street a week early: a board on the way into Victoria Island, the bus stops, and a wall of wheatpaste near the market." },
      { type: "full", media: local("/media/ona-gallery/wildposting.jpg", "Ona posters pasted on a street wall"), ratio: "3/4", narrow: true },
      { type: "pair", media: [local("/media/ona-gallery/billboard.jpg", "Billboard: Every exhibition redraws our logo"), local("/media/ona-gallery/busstop.jpg", "Bus stop poster for Danfo Frequencies")], ratio: "4/3" },
      { type: "section", label: "Things to keep", text: "A tote in the breeze block module and a tee with the house logo, sold at the desk and online." },
      { type: "pair", media: [local("/media/ona-gallery/tote.jpg", "Ona tote bag in the breeze block module"), local("/media/ona-gallery/tee.jpg", "Black tee with the white Ona house logo")], ratio: "3/2" },
      { type: "section", label: "Module maker", text: "A small tool for the team and for school visits: draw a module, roll the dice, then watch the logo repaint with it and check it still reads at 24 pixels." },
      { type: "full", media: local("/media/ona-gallery/module-maker.jpg", "The Ona module maker"), ratio: "1360/900" },
      { type: "section", label: "The website", text: "Pick a show and the logo repaints with its module. Then the rooms, the route, the programme, the street posters and the shop." },
      { type: "site", slug: "ona-gallery" },
    ],
    credits: [
      { role: "Brand, film and website", name: "Daniekeys Studios" },
      { role: "Made with", name: "Claude" },
      { role: "Street and room photography", name: "Unsplash, with the brand added by the studio" },
    ],
    next: { title: "Wuta", href: "/work/wuta", media: local("/media/wuta/billboard-sky.jpg", "Wuta billboard: Marked at the grill") },
  },
  {
    slug: "wuta",
    title: "Wuta",
    kind: "Studio concept",
    industry: "Food and drink",
    year: 2026,
    intro:
      "Suya by fire. A grill brand for Lagos, with London next, where every mark is burned in with a hot iron. A studio concept, so the grills, prices and places are samples.",
    hero: localFilm("/media/wuta/launch.mp4", "/media/wuta/launch-poster.jpg", "Wuta launch film"),
    heroBg: "#17110D",
    services: "Naming, brand identity, packaging, launch film, reels, website",
    team: "Daniekeys Studios",
    brief:
      "Wuta is Hausa for fire. It is a late-night suya grill with three spots in Lagos and one planned for Peckham. We set the brief ourselves: a food brand that tastes of smoke before you open the wrap.",
    challenge:
      "Suya is sold everywhere, mostly under hand-painted signs, and new food brands tend to go glossy and lose the street. Wuta had to feel like the grill at midnight and still work on a billboard and a London high street.",
    approach:
      "We don't print our logo, we burn it. The wordmark is bent like a branding iron, and a set of five irons, the Bar W, a yaji pepper, an onion ring, a flame and a skewer, marks every wrap, box and bag at the grill. Kraft and newsprint carry the burns, char and ember carry the type. The line: the fire leaves its mark.",
    gallery: [
      { type: "full", media: local("/media/wuta/billboard-sky.jpg", "Roadside billboard: Marked at the grill"), ratio: "3/2" },
      { type: "line", text: "The fire leaves its mark." },
      { type: "section", label: "The irons", text: "Five irons, burned in a grid like adire. Big Shoulders for the shouting, Bricolage Grotesque for everything you read." },
      { type: "full", media: local("/media/wuta/identity.jpg", "Wuta identity: logo suite, palette, type and the iron set"), ratio: "1400/1690", narrow: true },
      { type: "full", media: local("/media/wuta/routes.jpg", "Wuta logo routes, round one"), ratio: "1400/800" },
      { type: "section", label: "Marked at the grill", text: "No sticker printer, no stock of printed bags. The iron is the brand, so every pack comes out a little different, like the sticks inside." },
      { type: "pair", media: [local("/media/wuta/bag.jpg", "Kraft bag burned with the wordmark and the Bar W"), local("/media/wuta/box.jpg", "Takeaway box with a burnt newsprint order ticket")], ratio: "4/5" },
      { type: "full", media: local("/media/wuta/packaging.jpg", "Wrap burned with the iron grid and the box seared with the Bar W"), ratio: "1400/1000" },
      { type: "section", label: "At the grill", text: "The grill sits in the window, so the brand starts with the fire itself." },
      { type: "pair", media: [local("/media/wuta/grill.jpg", "Suya turned over open flames"), local("/media/wuta/grill-crew.jpg", "A grill cook working the coals at night")], ratio: "4/5" },
      { type: "full", media: local("/media/wuta/shopfront.jpg", "People queuing at night under the Wuta sign"), ratio: "3/2" },
      { type: "full", media: local("/media/wuta/menu-board.jpg", "Wuta menu board"), ratio: "1400/1000" },
      { type: "section", label: "Seen around Lagos", text: "Kraft and char by day, lit panels by night, always close to a grill." },
      { type: "pair", media: [local("/media/wuta/billboard-dusk.jpg", "Billboard at dusk: The fire leaves its mark"), local("/media/wuta/busshelter.jpg", "Bus shelter poster at night: Open till 2 a.m.")], ratio: "3/4" },
      { type: "full", media: local("/media/wuta/posts.jpg", "Wuta launch posts"), ratio: "1400/760" },
      { type: "full", media: local("/media/wuta/tee.jpg", "The grill crew tee"), ratio: "4/5", narrow: true },
      { type: "section", label: "The reels", text: "Three short reels, one per iron. Torch, coals, the grill, then the iron leaves its mark on a wrap, a box and a bag." },
      {
        type: "trio",
        media: [
          localFilm("/media/wuta/reel-1.mp4", "/media/wuta/reel-1-poster.jpg", "Wuta reel: the Bar W burned into a kraft wrap"),
          localFilm("/media/wuta/reel-2.mp4", "/media/wuta/reel-2-poster.jpg", "Wuta reel: the onion ring iron on a takeaway box"),
          localFilm("/media/wuta/reel-3.mp4", "/media/wuta/reel-3-poster.jpg", "Wuta reel: the pepper iron on a kraft bag"),
        ],
        ratio: "9/16",
      },
      { type: "section", label: "The website", text: "Big condensed type on char and ember bands. The burned ticket on the hero, the menu in naira, the packaging, the boards, the grills and the shop." },
      { type: "site", slug: "wuta" },
    ],
    credits: [
      { role: "Brand, film and website", name: "Daniekeys Studios" },
      { role: "Made with", name: "Claude" },
      { role: "Food and street photography", name: "Unsplash, with the brand added by the studio" },
    ],
    next: { title: "Daniekeys Studios", href: "/work/daniekeys-studios", media: image("daniekeys-billboard", "Daniekeys billboard at dusk") },
  },
  {
    slug: "sahl-house",
    title: "Sahl House",
    kind: "Studio concept",
    industry: "Hospitality and travel",
    year: 2026,
    intro:
      "The hotel built around the hour the heat breaks. A 32-room boutique hotel in Msheireb, Doha, whose identity changes colour from dawn to night. A studio concept, so the rooms, prices and places are samples.",
    hero: local("/media/sahl-house/twin-billboards.jpg", "Two Sahl House billboards: the house at 05:10 and the house at 17:05"),
    heroBg: "#221B16",
    services: "Naming, bilingual brand identity, custom Arabic and Latin wordmark, signage, print, launch campaign, website",
    team: "Daniekeys Studios",
    brief:
      "Sahl means level open land, and ease. The hotel is independent: no global flag, no loyalty scheme. It has to be remembered after one stay, fill rooms for short stopovers and bring Doha residents to the roof at sunset. We set the brief ourselves.",
    challenge:
      "Doha hotels tend to reach for the same shorthand: arches, mashrabiya, gold, and Arabic set as a translation beside the English. Every one of them looks the same at noon as at midnight. Sahl House had to own something the others don't.",
    approach:
      "In Doha the city comes outside after the heat breaks, so we built the brand around time. The wordmark is drawn, not typeset: the joining stroke of the Arabic سهل is pulled out until the Latin Sahl can stand on it, so both names share one stroke, and that stroke is a horizon. Above it, six flat hour colours, Dawn to Night, change through the day on keys, signs, amenities, posters and the website. The line: built around the hour the heat breaks.",
    gallery: [
      { type: "full", media: local("/media/sahl-house/billboard.jpg", "Highway billboard in Afternoon: Built around the hour the heat breaks"), ratio: "3/2" },
      { type: "line", text: "Built around the hour the heat breaks." },
      { type: "section", label: "One stroke, two scripts", text: "Arabic reads right to left, Latin left to right, and both sit on the same drawn line. Every stroke was placed by hand with a simulated broad pen." },
      { type: "full", media: local("/media/sahl-house/identity.jpg", "Sahl House identity: wordmark, mark, six hour colours and type"), ratio: "1400/1925", narrow: true },
      { type: "full", media: local("/media/sahl-house/routes.jpg", "Three routes: the horizon kashida, the sundial and the lattice"), ratio: "1360/530" },
      { type: "section", label: "Six hours", text: "Dawn, Forenoon, Midday, Afternoon, Sunset, Night. One hour per surface. Your room key is the colour of the hour you checked in." },
      { type: "pair", media: [local("/media/sahl-house/room-key.jpg", "A Night room key held in a hand"), local("/media/sahl-house/turndown.jpg", "Sunset turndown card on the pillow")], ratio: "4/5" },
      { type: "full", media: local("/media/sahl-house/room-keys.jpg", "Room keys in Dawn, Sunset and Night"), ratio: "1400/1000" },
      { type: "section", label: "In the house", text: "Bronze at the door, limestone signs in the corridors, linen for the staff and amenities for each hour." },
      { type: "full", media: local("/media/sahl-house/lift-lobby.jpg", "Lift lobby with the wordmark panel in Afternoon"), ratio: "4/3" },
      { type: "pair", media: [local("/media/sahl-house/entrance.jpg", "Bronze mark between two lamps on a stone wall"), local("/media/sahl-house/corridor-sign.jpg", "Level 1 wayfinding sign in a plaster corridor")], ratio: "4/5" },
      { type: "full", media: local("/media/sahl-house/amenities.jpg", "Amenities labelled Dawn, Sunset and Night"), ratio: "3/2" },
      { type: "pair", media: [local("/media/sahl-house/staff-uniform.jpg", "Staff linen shirt with the mark embroidered in Sunset thread"), local("/media/sahl-house/tote.jpg", "Guest tote printed in Sunset")], ratio: "4/5" },
      { type: "full", media: local("/media/sahl-house/signage.jpg", "Directional sign and room plate"), ratio: "1400/1000" },
      { type: "section", label: "Ghasaq", text: "The roof restaurant opens at 17:05, when the heat breaks. Its name means dusk." },
      { type: "pair", media: [local("/media/sahl-house/ghasaq-menu.jpg", "Ghasaq menu on a restaurant table"), local("/media/sahl-house/menu-flat.jpg", "Ghasaq menu cover and inside")], ratio: "4/5" },
      { type: "section", label: "Across Doha", text: "The launch campaign moves through the day too: Afternoon on the highway, Forenoon in the street, Night at the bus stop." },
      { type: "pair", media: [local("/media/sahl-house/street-poster.jpg", "Street poster in Forenoon: Take the hour slowly"), local("/media/sahl-house/night-bus-stop.jpg", "Bus stop poster at night: Dinner from sunset")], ratio: "3/4" },
      { type: "section", label: "The website", text: "The page takes the colour of the hour in Doha right now. Tap any hour to see the house in it." },
      { type: "site", slug: "sahl-house" },
    ],
    credits: [
      { role: "Brand, lettering, campaign and website", name: "Daniekeys Studios" },
      { role: "Made with", name: "Claude" },
      { role: "Arabic proofreading", name: "Native speaker review" },
      { role: "Interior and street photography", name: "Unsplash, with the brand added by the studio" },
    ],
    next: { title: "Daniekeys Studios", href: "/work/daniekeys-studios", media: image("daniekeys-billboard", "Daniekeys billboard at dusk") },
  },
  {
    slug: "kola-roasters",
    title: "Kola Roasters",
    kind: "Studio concept",
    industry: "Food and drink",
    year: 2026,
    intro:
      "Coffee, offered like kola. A Lagos roaster that borrows the welcome of breaking kola nut: offer, bless, break, share. A studio concept, so the prices, places and events are samples.",
    hero: localFilm("/media/kola-roasters/launch.mp4", "/media/kola-roasters/launch-poster.jpg", "Kola Roasters product film"),
    heroBg: "#1F3B2D",
    services: "Brand identity, packaging illustration, cups and merch, product film, website",
    team: "Daniekeys Studios",
    brief:
      "A specialty roaster in Yaba, buying from Nigerian and West African farms. It has to stand out on a shelf of imported bags, feel at home in Lagos, and give people a reason to come back to the café. We set the brief ourselves.",
    challenge:
      "Specialty coffee looks the same everywhere: white bags, thin type, a map pin and a tasting wheel. None of it says where you are. A Lagos roaster needed a story that Lagos already knows.",
    approach:
      "In much of Nigeria a guest is welcomed with kola nut. It is offered, blessed, broken and shared. We made coffee the same kind of welcome. Each bag carries a folk print of one of those steps, printed in two inks like a risograph, red first and green a touch off register. Young Serif for the voice, DM Mono for the facts.",
    gallery: [
      { type: "full", media: local("/media/kola-roasters/bag-label.jpg", "A cotton paper Kola Roasters bag with its folk print"), ratio: "3/2" },
      { type: "line", text: "First, it is offered." },
      { type: "section", label: "Two inks, four steps", text: "Offer, bless, break, share. One print per step, one step per bag, each printed red then green, slightly out of register on purpose." },
      { type: "full", media: local("/media/kola-roasters/identity.jpg", "Kola Roasters identity: wordmark, mark, two inks and type"), ratio: "1400/1560", narrow: true },
      { type: "full", media: local("/media/kola-roasters/routes.jpg", "Kola Roasters logo routes"), ratio: "1400/800" },
      { type: "full", media: local("/media/kola-roasters/bags.jpg", "Three Kola Roasters bags with folk prints"), ratio: "1400/1000" },
      { type: "section", label: "On the shelf", text: "Kraft and cotton paper bags, printed with the step that matches the roast." },
      { type: "full", media: local("/media/kola-roasters/bag-kraft.jpg", "A kraft Kola Roasters bag with its folk print"), ratio: "3/2" },
      { type: "full", media: local("/media/kola-roasters/shelf.jpg", "Kola Roasters bags on a shop shelf"), ratio: "3/2" },
      { type: "section", label: "Out in Yaba", text: "The cup goes where people go: down the street, to the office, out in the Harmattan sun." },
      { type: "full", media: local("/media/kola-roasters/street.jpg", "A Kola cup carried down the street"), ratio: "16/9" },
      { type: "pair", media: [local("/media/kola-roasters/iced.jpg", "Iced cold brew in a clear Kola cup"), local("/media/kola-roasters/bag-counter.jpg", "A Kola Roasters bag on a café counter")], ratio: "2/3" },
      { type: "section", label: "Carry the welcome", text: "A tee, a cap, the cup and a tote, out around town." },
      { type: "trio", media: [local("/media/kola-roasters/tee.jpg", "Kola tee worn"), local("/media/kola-roasters/cap.jpg", "Kola cap with the red embroidered wordmark"), local("/media/kola-roasters/cup.jpg", "A Kola cup held in hand")], ratio: "4/5" },
      { type: "full", media: local("/media/kola-roasters/tote.jpg", "Kola tote worn on the shoulder"), ratio: "3/2" },
      { type: "posts", media: [local("/media/kola-roasters/post-2.jpg", "Kola Instagram post"), local("/media/kola-roasters/post-4.jpg", "Kola Instagram post"), local("/media/kola-roasters/post-8.jpg", "Kola Instagram post")] },
      { type: "section", label: "The website", text: "A shop, a café and a ritual. Prints stamp in as you scroll, Roast Day Tuesdays, Harmattan specials and the next tasting." },
      { type: "site", slug: "kola-roasters" },
    ],
    credits: [
      { role: "Brand, illustration, film and website", name: "Daniekeys Studios" },
      { role: "Made with", name: "Claude" },
      { role: "Photography and footage", name: "Unsplash and Pexels, with the brand added by the studio" },
      { role: "Music", name: "Pixabay, Dancing in Abuja" },
    ],
    next: { title: "Sahl House", href: "/work/sahl-house", media: local("/media/sahl-house/twin-billboards.jpg", "Two Sahl House billboards") },
  },
  {
    slug: "daniekeys-studios",
    title: "Daniekeys Studios",
    kind: "Own brand",
    industry: "Creative services",
    year: 2026,
    intro: "Our own rebrand. Two values, one grey and the arrow-key d.",
    hero: image("daniekeys-cover", "Press forward poster with the arrow-key d"),
    heroBg: "#F4F3EF",
    services: "Brand identity",
    team: "Daniekeys Studios",
    brief: "We make brands for other people, so ours has to say what we believe without shouting. We rebuilt it from scratch, along with this site.",
    challenge:
      "The best studios let the work bring the colour. Our brand had to step back so client work could lead, and still be easy to spot on its own.",
    approach:
      "Two values and one grey: Paper, Ink and Stone. Newsreader Light for display, Geist for text and Geist Mono for labels. The mark is the arrow-key d, and the line is Press forward.",
    buyer:
      "Founders and marketing leads in Nigeria, the Gulf and the diaspora who want more customers, not just nicer design.",
    whySells:
      "A studio's own brand is the first piece of work a client judges. Ours stays quiet on purpose so the client work can do the selling, and every case study leads with who buys and why before it shows the visuals. Press forward is the promise: we move fast, and everything we make points at your next sale.",
    measure:
      "Enquiries from the website and our socials, how many become discovery calls, and how many calls become monthly retainers.",
    gallery: [
      { type: "pair", media: [image("daniekeys-ooh", "Daniekeys poster in a bus shelter at night"), image("daniekeys-merch", "Black hoodie with the small mark")] },
      { type: "line", text: "Press forward." },
      { type: "full", media: image("daniekeys-card", "Daniekeys business card in hand") },
      { type: "full", media: image("daniekeys-billboard", "Daniekeys billboard at dusk") },
      { type: "section", label: "Social", text: "Eight posts for our own feed, one idea each, from the ambition line to how we work." },
      {
        type: "posts",
        media: [
          image("daniekeys-post-ambition", "Post: We turn ambitious businesses into brands the world takes seriously"),
          image("daniekeys-post-own-rebrand", "Post: Two values, one grey and the arrow-key d"),
          image("daniekeys-post-what-we-do", "Post: Four ways we help brands get taken seriously"),
          image("daniekeys-post-built-to-be-seen", "Post: A good brand reads in one second"),
          image("daniekeys-post-how-we-think", "Post: Every project starts with one line"),
          image("daniekeys-post-how-we-work", "Post: Four steps. No guesswork."),
          image("daniekeys-post-every-place", "Post: A brand is every place your name shows up"),
          image("daniekeys-post-tell-us", "Post: Tell us what you are building"),
        ],
      },
    ],
    credits: [{ role: "Studio", name: "Daniekeys Studios" }],
    next: { title: "Tej's Bakes", href: "/work/tejs-bakes", media: image("tejs-cover", "Tej's Bakes cover") },
  },
  {
    slug: "streep",
    title: "Streep",
    kind: "Studio concept",
    industry: "Flowers and gifts",
    year: 2026,
    intro:
      "A Dutch flower brand for people who like the odd one, built on the striped tulips that once sent Holland mad. A studio concept, so the shop, the posters and the packaging are samples.",
    hero: local("/media/streep/shopfront.jpg", "A red Amsterdam shopfront with the Streep sign and a yellow window poster that says Nice flaw"),
    heroBg: "#2A0A18",
    services: "Naming, brand identity, logo system, packaging, signage, launch campaign, motion, brand film, website",
    team: "Daniekeys Studios",
    why: {
      label: "Why Streep",
      text: "We wanted a story that starts with a fact people think they already know. Everybody knows Dutch tulips. Few people know that the most wanted ones, back in the 1630s, had wild red stripes because they were sick. A virus made them. That is a rare gift for a brand: the flaw was the beautiful part.",
    },
    brief:
      "Build a flower brand from the Netherlands that nobody would mix up with another one. It has to work on a shop sign, on a sheet of wrapping paper and on a poster you pass on your bike. We set the brief ourselves.",
    challenge:
      "Flower brands tend to whisper. Soft pink, thin script, a neat bunch where every stem looks the same. Streep is about the one that came out different, so it had to look loud, a bit funny and proud of it, and still make you want the flower.",
    approach:
      "Streep is Dutch for stripe. In the 1600s growers said a plain tulip had broken when stripes suddenly showed up in it, so we broke the logo the same way. The letters stay fat and simple. The stripes grow in from the edges like flames on a petal, and they come out different every time. The flowers were painted almost four hundred years ago by Jacob Marrel, names included. We cut them out and gave each one a colour and a personality. The line says it all: nice flaw.",
    gallery: [
      { type: "full", media: local("/media/streep/wrapping-paper.jpg", "A hand holding a bouquet wrapped in paper with red Streep stripes"), ratio: "4/5", narrow: true },
      { type: "line", text: "The flaw was the beautiful part." },
      { type: "full", media: localFilm("/media/streep/motion-loop.mp4", "/media/streep/motion-loop-poster.jpg", "The Streep logo breaking into new stripes as one wavy stripe changes the colour"), ratio: "16/9" },
      { type: "section", label: "The logo", text: "One fat, friendly word, broken from the inside. On the painted tulips no two petals match, so no two logos do either. When it gets small, the stripes drop out and the name stays sharp." },
      { type: "full", media: local("/media/streep/identity.jpg", "Streep identity system: logo, mark, label, colour, type, stripe and pattern"), ratio: "1400/2370", narrow: true },
      { type: "full", media: local("/media/streep/never-twice.jpg", "Twelve Streep logos in twelve colour pairs, each with different stripes"), ratio: "1600/1170" },
      { type: "full", media: local("/media/streep/routes.jpg", "Three logo routes: the broken letters, chosen, then the tulip and the auction list, both rejected"), ratio: "1360/610" },
      { type: "section", label: "The colours", text: "Butter is for the Boter man, the yellowest name on the painter's sheet. Flame is the stripe itself. Petal and Stem keep it a flower. They run flat and loud, edge to edge, so one old painted tulip can sit on top and look brand new. Bagel Fat One does the shouting. Familjen Grotesk does the explaining." },
      { type: "section", label: "The four", text: "Butter Man, Nobleman, The Great Plumed One and With the Wind. Those are the names written on the 1600s sheet, put into English. Each has its own colour, its own temper and its own poster." },
      { type: "full", media: local("/media/streep/the-four.jpg", "The four painted tulips, each on its own colour"), ratio: "1600/1000" },
      { type: "full", media: local("/media/streep/posters.jpg", "Four posters: Leans a bit so do you, This flower is sick, Everyone else sent roses, Sorry no perfect ones"), ratio: "2520/1130" },
      { type: "section", label: "At the counter", text: "The stripes do the wrapping. One pattern runs over paper, bags and boxes, and every tag tells you which flower you are taking home. The box says it plainly: handle with some care." },
      { type: "pair", media: [local("/media/streep/flower-tags.jpg", "Three flower tags: Boter man, Joncker and Voorwint"), local("/media/streep/carrier-bag.jpg", "Pink carrier bag covered in red stripes")], ratio: "4/5" },
      { type: "pair", media: [local("/media/streep/flower-box.jpg", "Cardboard flower box with striped lid and the words Handle with some care"), local("/media/streep/card.jpg", "Red Streep card held in a hand")], ratio: "4/3" },
      { type: "full", media: local("/media/streep/shop-wall.jpg", "Six framed Streep prints above a yellow Streep bag"), ratio: "2000/2991", narrow: true },
      { type: "section", label: "On the street", text: "No offers and no hearts. Just one flower and one line, big enough to read from a bike." },
      { type: "full", media: local("/media/streep/billboard.jpg", "Billboard in a yellow frame: This flower is sick"), ratio: "3/2" },
      { type: "pair", media: [local("/media/streep/street-poster.jpg", "Street poster: Leans a bit. So do you."), local("/media/streep/poster-held.jpg", "Someone holding a red poster: Sorry, no perfect ones")], ratio: "4/3" },
      { type: "pair", media: [local("/media/streep/night-poster.jpg", "Poster lit up at night: Everyone else sent roses"), local("/media/streep/courier-bag.jpg", "Yellow Streep courier bag next to a bike")], ratio: "4/5" },
      { type: "full", media: local("/media/streep/van.jpg", "Butter yellow Streep van in front of a red brick building"), ratio: "2000/1180" },
      { type: "full", media: local("/media/streep/wall-sign.jpg", "Red Streep sign on a brick wall with leaf shadows"), ratio: "3/2" },
      { type: "section", label: "Things to keep", text: "A tote with the wind-blown one on it, and a tee that is basically a compliment." },
      { type: "pair", media: [local("/media/streep/tote.jpg", "Cream tote with the striped Streep logo and a painted tulip"), local("/media/streep/tee.jpg", "White tee that says Nice flaw")], ratio: "1/1" },
      { type: "section", label: "The film", text: "The brand film. Turn the sound on." },
      { type: "video", src: "/media/streep/brand-film.mp4", poster: "/media/streep/brand-film-poster.jpg", ratio: "16/9", alt: "Streep brand film" },
      { type: "section", label: "The website", text: "Scroll through the whole story, light up an old painting with your mouse, then type your name and grow a striped tulip that is only yours." },
      { type: "site", slug: "streep" },
      { type: "pair", media: [local("/media/streep/site-field.jpg", "Streep website: opening field"), local("/media/streep/site-price.jpg", "Streep website: tulip price history")], ratio: "16/10" },
      { type: "pair", media: [local("/media/streep/site-painting.jpg", "Streep website: interactive painting"), local("/media/streep/site-flaw.jpg", "Streep website: nice flaw section")], ratio: "16/10" },
      { type: "pair", media: [local("/media/streep/site-roses.jpg", "Streep website: plastic roses section"), local("/media/streep/site-four.jpg", "Streep website: the four tulips")], ratio: "16/10" },
      { type: "pair", media: [local("/media/streep/site-amsterdam.jpg", "Streep website: Amsterdam section"), local("/media/streep/site-grow.jpg", "Streep website: grow your own striped tulip")], ratio: "16/10" },
    ],
    credits: [
      { role: "Brand, campaign, film and website", name: "Daniekeys Studios" },
      { role: "Made with", name: "Claude" },
      { role: "Tulips", name: "Four Tulips, Jacob Marrel, about 1635 to 1645, The Met, public domain" },
      { role: "Street and product photography", name: "Pexels, with the brand added by the studio" },
      { role: "Typefaces", name: "Bagel Fat One and Familjen Grotesk, SIL Open Font License" },
    ],
    next: { title: "Sahl House", href: "/work/sahl-house", media: local("/media/sahl-house/twin-billboards.jpg", "Two Sahl House billboards") },
  },
];

export const getCaseStudy = (slug: string) => CASE_STUDIES.find((c) => c.slug === slug);
