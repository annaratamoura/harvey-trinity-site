/**
 * Harvey Trinity: copy and images for the Moncalisse-structured home.
 * Layout, CSS and colors are untouched; only words and image paths live here.
 * Image placeholders sit in /public/sites/moncalisse/ht/ with brand file names:
 * overwrite each file with the real photo, keeping the name, and the page updates.
 */
export const ASSET_BASE = "/sites/moncalisse";

/** Pages that do not exist yet point to anchors on the home. */
export const src = (path: string) => path;
export const asset = (path: string) => `${ASSET_BASE}${path}`;
const ht = (path: string) => asset(`/ht${path}`);

export const languages = [
  { code: "en", href: "/en", active: true },
  { code: "pt", href: "#", active: false },
  { code: "es", href: "#", active: false },
] as const;

export const menuItems = [
  {
    label: "The House",
    href: "#the-house",
    image: ht("/contents/the-ground-portrait_800.jpg"),
    text: "A house lives at the foot of the Andes, where nothing grows fast. Built for the people already in the room: the ones who show up, the ones who stay. Blood gives you a name. Loyalty gives you a family. This house makes wine for the second one.",
  },
  {
    label: "The Man",
    href: "#the-man",
    image: ht("/contents/larry-portrait_800.jpg"),
    text: "Larry Harvey inherited nothing. He made it his starting point. Forty-five years protecting what families had built, a seat at the table he made himself, and three things bought for himself in a whole life. The wine is how he says it out loud.",
  },
  {
    label: "The Legacy",
    href: "#legacy",
    image: ht("/contents/legacy-eternity.jpg"),
    text: "Some things are not meant to be kept. They are meant to be passed on. Covenant Cellars: seven wines, seven vows. Faith, Love, Devotion, Legacy, Unity, Sacrifice, Eternity. Each one made to wait thirty years for the right hands.",
  },
  {
    label: "Prelude",
    href: "#prelude",
    image: ht("/sections/prelude.jpg"),
    text: "The voice before the vows. The first chapter of the Legacy: a pure Malbec from organic grapes, arriving in January 2027, that introduces the house, the man and the promise before the seven covenants are opened.",
  },
  {
    label: "Mendoza",
    href: "#mendoza",
    image: ht("/menu/mendoza.avif"),
    text: "At the foot of the Andes, where the mountains teach patience and the vines learn to last. Hard sun, cold nights, nothing grows fast, and nothing is hidden.",
  },
] as const;

export const socials = [{ label: "Instagram", href: "https://www.instagram.com/" }] as const;

export const newsLink = { label: "The Manifesto", href: "#the-house" };

export const heroSlides = [
  { landscape: ht("/slideshow/hero-andes-2_1920.jpg"), portrait: ht("/slideshow/hero-andes-2_1200.jpg") },
] as const;

export const weather = {
  place: "Mendoza, Argentina",
  temperature: "24.0°C",
  wind: "2.1 m/s",
  humidity: "31.0%",
};

export const intro = {
  title: "Harvey Trinity, a house for the ones who stayed",
  paragraphs: [
    "Wine made at the foot of the Andes by a man who inherited nothing and made it his starting point. Larry Harvey spent forty-five years helping families protect what they had built. Harvey Trinity is that work, bottled.",
    "The first bottle, Prelude, arrives in January 2027. It is the voice before the vows. Seven wines follow, each named for a virtue, each made to wait thirty years for the right hands.",
  ],
};

export const heartOfTheLand = {
  title: "THE HOUSE",
  paragraphs: [
    "A house lives at the foot of the Andes, where nothing grows fast. Hard sun by day. Cold that comes down from the mountains at night. Vines that learn, year after year, to hold on. Mendoza does not reward anyone in a hurry, and that is why the house is here. A man who does not lie in the vineyard can tell the truth at the table.",
    null,
    "Harvey Trinity was not built to impress a room. It was built for the people already in it. The ones who show up. The ones who stay when it costs them. Blood gives you a name. Loyalty gives you a family. This house makes wine for the second one.",
    "Pour something worthy. Say what you mean while the glass is full.",
  ],
  image: {
    sm: ht("/contents/the-ground-portrait_800.jpg"),
    lg: ht("/contents/the-ground-portrait_1200.jpg"),
    width: 1920,
    height: 2572,
  },
};

export const vineyardImage = {
  sm: ht("/contents/mendoza-wide_800.jpg"),
  md: ht("/contents/mendoza-wide_1600.jpg"),
  lg: ht("/contents/mendoza-wide.jpg"),
  width: 1030,
  height: 687,
};

export const forceOfNature = {
  title: "The man",
  paragraphs: [
    "Larry Harvey inherited nothing. He made it his starting point.",
    "Third grade, Florida. The teachers kept calling his name to lead the others, and he remembers crying and asking why me. He spent the next forty years finding out.",
    "He built a life in the business of things you cannot touch: a family's future, a promise kept across decades, trust that has to be earned before it can be seen. Forty-five years between families and what frightened them, protecting what they had built. No one gave him a seat at the table. He made his own, and he filled it with the ones who show up and the ones who stay.",
  ],
  paragraphAfterBreak:
    "He bought three things for himself in his whole life. He gave the rest away, and never once called it a sacrifice. This is the man behind the bottle. The wine is how he says it out loud.",
  link: { label: "THE legacy", href: "#legacy" },
  image: {
    sm: ht("/contents/larry-portrait_800.jpg"),
    lg: ht("/contents/larry-portrait_1200.jpg"),
    width: 3712,
    height: 4608,
  },
};

export const legacyIntro = {
  title: "The Legacy",
  paragraphs: [
    "Some things are not meant to be kept. They are meant to be passed on. A sword is only worth what the hand that holds it is worth. So is a name. So is a bottle.",
    "Seven wines, each named for a virtue, sold as a collector's covenant. Not a bottle, but a set of vows: Faith, Love, Devotion, Legacy, Unity, Sacrifice, Eternity. Each one made to wait thirty years for the right hands.",
  ],
};

export const legacyImage = {
  sm: ht("/contents/covenants-seven-full.jpg"),
  md: ht("/contents/covenants-seven-full.jpg"),
  lg: ht("/contents/covenants-seven-full.jpg"),
  width: 1920,
  height: 1072,
};

export const legacy = {
  title: "COVENANT CELLARS, WHAT YOU LEAVE THAT CANNOT BE SPENT",
  paragraphs: [
    "Larry spent his life helping families protect what they had built. Then he asked himself a harder question: what would he leave that could not be spent? The answer is Covenant Cellars: a complete covenant, bottled. Each wine carries one virtue, and waits in the dark for the day that deserves it.",
    null,
    "You do not buy it to drink tonight. You buy it to open with the people who chose you, or to hand to someone who will open it when you are gone, with a card that says: here is this for you, and here is what I believe.",
    "It begins with Prelude, in January 2027. The voice before the vows. The seven covenants follow in 2028. And when the bottle is empty, do not mourn it. That was the point.",
  ],
  image: {
    sm: ht("/contents/legacy-eternity.jpg"),
    lg: ht("/contents/legacy-eternity.jpg"),
    width: 1200,
    height: 1603,
  },
};

export const news = {
  pretitle: "Letters",
  title: "A letter from Larry",
  text: "A few times a year, Larry writes to the ones who keep the collection: what he is reading, what he believes, what the next bottle asks of us. No offers, ever. Leave your email and the next letter finds you.",
  link: { label: "Read the letter", href: "#letters" },
  image: {
    sm: ht("/letters/letter-01_500.avif"),
    lg: ht("/letters/letter-01.avif"),
    width: 1000,
    height: 1500,
    alt: "A letter from Larry Harvey",
  },
};

export const letterImage = {
  sm: ht("/letters/letter-wide_800.jpg"),
  md: ht("/letters/letter-wide_1600.jpg"),
  lg: ht("/letters/letter-wide.jpg"),
  width: 2500,
  height: 1395,
  alt: "A handwritten note from Larry Harvey over Harvey Trinity barrels",
};

export const sections = [
  {
    title: "Prelude",
    href: "#prelude",
    background: { sm: ht("/sections/prelude-bg_800.jpg"), lg: ht("/sections/prelude-bg_1600.jpg") },
    image: ht("/sections/prelude.jpg"),
    portrait: true,
    alt: "Harvey Trinity - Prelude",
    text: "The voice before the vows. Prelude is the first chapter of the Legacy: a pure Malbec from organic grapes, arriving in January 2027, that introduces the house, the man and the promise before the seven covenants of Covenant Cellars are opened. Every legacy begins with a first word. This is ours.",
    cta: "Discover Prelude",
  },
  {
    title: "The Prelude label",
    href: ht("/sections/prelude-label-full.jpg"),
    background: { sm: ht("/sections/prelude-bg_800.jpg"), lg: ht("/sections/prelude-bg_1600.jpg") },
    image: ht("/sections/prelude-label_1600.jpg"),
    label: true,
    alt: "Harvey Trinity - Prelude label, 2025 Malbec, Mendoza Argentina",
    text: "The label, whole. A sword in stone, a vine just beginning to climb it, and the Andes behind. Open it to see every line.",
    cta: "View full size",
  },
  {
    title: "The Covenants",
    href: "#covenants",
    background: { sm: ht("/sections/covenants-seven-bg.jpg"), lg: ht("/sections/covenants-seven-bg.jpg") },
    image: ht("/sections/covenants-seven.jpg"),
    alt: "Harvey Trinity - The Covenants",
    text: "Seven wines. Seven virtues. A complete covenant, bottled. Faith, Love, Devotion, Legacy, Unity, Sacrifice, Eternity. Each one made to wait thirty years for the right hands. The Legacy line arrives in 2028.",
    cta: "Discover the Covenants",
  },
  {
    title: "Mendoza",
    href: "#mendoza",
    background: { sm: ht("/sections/mendoza-bg_800.avif"), lg: ht("/sections/mendoza-bg_1600.avif") },
    image: ht("/sections/mendoza.avif"),
    alt: "Harvey Trinity - Mendoza",
    text: "At the foot of the Andes, where the mountains teach patience and the vines learn to last. Hard sun, cold nights, nothing grows fast, and nothing is hidden.",
    cta: "Discover Mendoza",
  },
] as const;

export const footer = {
  shortcuts: [
    { label: "The Manifesto", href: "#the-house" },
    { label: "Press", href: "#" },
    { label: "Allocation", href: "#letters" },
  ],
  legal: [
    { label: "Company Info", href: "#" },
    { label: "Privacy policy", href: "#" },
    { label: "Cookie policy", href: "#" },
  ],
  credits: { href: "https://twge.org", title: "Anna Moura, creative direction" },
};
