// Edit this file for each wedding. Use root-relative paths to files in public/.
export const couple = { first: "Joseph", second: "Priscilla" };
export const coupleName = `${couple.first} & ${couple.second}`;
export const coupleInitials = [Array.from(couple.first)[0], Array.from(couple.second)[0]];
export const storageKey = "wedding-starter"; // Pick a unique value for each wedding.

export const wedding = {
  // Use ISO timestamps with an explicit UTC offset.
  startsAt: "2026-12-19T10:00:00+00:00",
  endsAt: "2026-12-19T15:00:00+00:00",
  timeZone: "Africa/Accra",
  venueName: "",
  venueDescription: "",
  rsvpContacts: [
    { name: "Henrietta Sarpong", phone: "0530826797" },
    { name: "Augustine Appiah", phone: "0543225703" },
  ],
  scripture: { quote: "He hath made everything beautiful in his time...", reference: "Ecclesiastes 3:11" },
};

export const venueDestination = [wedding.venueName, wedding.venueDescription].filter(Boolean).join(", ");

const date = new Date(wedding.startsAt);
function weddingDate(options: Intl.DateTimeFormatOptions) {
  return new Intl.DateTimeFormat("en-GB", { timeZone: wedding.timeZone, ...options }).format(date);
}
export const dateDisplay = weddingDate({ weekday: "long", day: "numeric", month: "long", year: "numeric" });
export const timeDisplay = weddingDate({ hour: "numeric", minute: "2-digit", hour12: true, timeZoneName: "short" }).toUpperCase();
export const dateStamp = {
  day: weddingDate({ day: "numeric" }),
  month: weddingDate({ month: "short" }).toUpperCase(),
  year: weddingDate({ year: "numeric" }),
};

export const photos = {
  hero: "/joe-priscy-images/photo_3_2026-11-29_04-46-45.jpg",
  venue: "",
  rsvp: "/joe-priscy-images/IMG_5445.JPG",
  closing: "/joe-priscy-images/photo_5_2026-11-29_04-46-45.jpg",
};

export const couplePhotos = [
  { src: "/joe-priscy-images/IMG_5445.JPG", alt: "Joseph and Priscilla sitting together" },
  { src: "/joe-priscy-images/photo_1_2026-11-29_04-46-45.jpg", alt: "Joseph and Priscilla sharing a playful moment" },
  { src: "/joe-priscy-images/photo_2_2026-11-29_04-46-45.jpg", alt: "Joseph and Priscilla posing together" },
  { src: "/joe-priscy-images/photo_3_2026-11-29_04-46-45.jpg", alt: "Joseph and Priscilla sharing a tender moment outdoors" },
  { src: "/joe-priscy-images/photo_4_2026-11-29_04-46-45.jpg", alt: "Joseph and Priscilla standing together" },
  { src: "/joe-priscy-images/photo_5_2026-11-29_04-46-45.jpg", alt: "Joseph and Priscilla dressed for an evening together" },
  { src: "/joe-priscy-images/photo_6_2026-11-29_04-46-45.jpg", alt: "Joseph and Priscilla standing together in yellow outfits on a garden bridge" },
  { src: "/joe-priscy-images/photo_7_2026-11-29_04-46-45.jpg", alt: "Joseph and Priscilla in yellow outfits by the river" },
  { src: "/joe-priscy-images/photo_8_2026-11-29_04-46-45.jpg", alt: "Joseph and Priscilla together in yellow outfits in the garden" },
  { src: "/joe-priscy-images/photo_9_2026-11-29_04-46-45.jpg", alt: "Joseph and Priscilla sharing a moment in yellow outfits by the water" },
  { src: "/joe-priscy-images/photo_10_2026-11-29_04-46-45.jpg", alt: "Joseph and Priscilla together" },
];

export const heroPhotos = [couplePhotos[6], couplePhotos[7]];

export const wallPhotos = [
  { ...couplePhotos[0], caption: "A little piece of us" },
  { ...couplePhotos[1], caption: "To new beginnings" },
];

export const storyPhotos = [
  { src: "/joe-priscy-images/history/reunion.webp", alt: "Joseph and Priscilla — Back at school", caption: "Back at school", objectPosition: "50% 50%" },
  { src: "/joe-priscy-images/history/early-selfie.webp", alt: "Joseph and Priscilla in colourful prints", caption: "A selfie together", objectPosition: "50% 25%" },
  { src: "/joe-priscy-images/history/kfc.webp", alt: "Joseph and Priscilla — Our first date at KFC", caption: "Our first date at KFC", objectPosition: "50% 25%" },
  { src: "/joe-priscy-images/history/after-class.webp", alt: "Joseph and Priscilla — After class", caption: "After class", objectPosition: "50% 45%" },
  { src: "/joe-priscy-images/history/exams.webp", alt: "Joseph and Priscilla — Midnight revision", caption: "Midnight revision", objectPosition: "50% 50%" },
  { src: "/joe-priscy-images/history/lectures.webp", alt: "Joseph and Priscilla — Off to lectures", caption: "Off to lectures", objectPosition: "50% 30%" },
  { src: "/joe-priscy-images/history/eusbert.webp", alt: "Joseph and Priscilla — Eusbert Hotel", caption: "Eusbert Hotel", objectPosition: "50% 40%" },
  { src: "/joe-priscy-images/history/love.webp", alt: "Joseph and Priscilla — Love in the air", caption: "Love in the air", objectPosition: "50% 20%" },
  { src: "/joe-priscy-images/history/hard-hats.webp", alt: "Joseph and Priscilla wearing high-visibility vests and holding hard hats", caption: "Hard hats on", objectPosition: "44% 28%" },
  { src: "/joe-priscy-images/history/workwear.webp", alt: "Joseph and Priscilla standing together in blue workwear", caption: "Together at work", objectPosition: "50% 46%" },
  { src: "/joe-priscy-images/history/dressed-up.webp", alt: "Joseph and Priscilla dressed up and smiling together", caption: "Dressed up together", objectPosition: "50% 8%" },
  { src: "/joe-priscy-images/history/on-campus.webp", alt: "Joseph and Priscilla beside classroom desks", caption: "On campus", objectPosition: "50% 31%" },
  { src: "/joe-priscy-images/history/auditorium.webp", alt: "Joseph and Priscilla taking a selfie in an auditorium", caption: "Side by side", objectPosition: "50% 58%" },
  { src: "/joe-priscy-images/history/out-together.webp", alt: "Joseph and Priscilla smiling together in the sunshine", caption: "Out in the sunshine", objectPosition: "46% 25%" },
  { src: "/joe-priscy-images/history/by-the-sea.webp", alt: "Joseph and Priscilla posing in sunglasses at the beach", caption: "By the sea", objectPosition: "45% 34%" },
  { src: "/joe-priscy-images/history/matching-jerseys.webp", alt: "Joseph and Priscilla posing in matching jerseys", caption: "Matching jerseys", objectPosition: "50% 34%" },
  { src: "/joe-priscy-images/history/saturday-selfie.webp", alt: "Joseph and Priscilla taking a Saturday selfie", caption: "A Saturday selfie", objectPosition: "50% 41%" },
];

export const storyMilestones = [
  {
    label: "2021",
    photos: storyPhotos.slice(0, 2),
    title: "Back in the classroom",
    description: "In January 2021, we met again at school after the COVID break. Somewhere between lessons, we took this classroom selfie.",
  },
  {
    label: "2022",
    photos: storyPhotos.slice(2, 6),
    title: "Our first date was at KFC",
    description: "We walked to lectures together, took selfies after class and stayed up late studying for exams. Then came our first date at KFC.",
  },
  {
    label: "2022 · Date night",
    photos: storyPhotos.slice(6, 7),
    title: "An evening at Eusbert Hotel",
    description: "For our first official date night, we traded our lecture notes for an evening out at Eusbert Hotel.",
  },
  {
    label: "2023",
    photos: storyPhotos.slice(7, 10),
    title: "On the same team",
    description: "We were in the same group for our project defence. By then, there was even more love in the air.",
  },
  {
    label: "Graduation",
    photos: storyPhotos.slice(10, 11),
    title: "We made it",
    description: "After all those late nights, we finally got to celebrate graduation together.",
  },
  {
    label: "Through the years",
    photos: storyPhotos.slice(11, 17),
    title: "The days in between",
    description: "Matching jerseys, a day by the sea and the ordinary Saturdays we spent together. These are the moments we keep coming back to.",
  },
];

export const colours = {
  title: "Burgundy, Butter & Navy",
  description: "Our wedding colours are burgundy, butter yellow and navy blue.",
  swatches: [
    { name: "Burgundy", hex: "#800026", text: "#fffaf0" },
    { name: "Butter Yellow", hex: "#f2d879", text: "#18304f" },
    { name: "Navy Blue", hex: "#18304f", text: "#fffaf0" },
  ],
};

export const gifts: {
  title: string;
  recipient: string;
  number: string;
  copyLabel: string;
  fields?: { label: string; value: string }[];
}[] = [
  {
    title: "Mobile Money",
    recipient: "Joseph Appiah",
    number: "0540429689",
    copyLabel: "NUMBER",
  },
  {
    title: "Mobile Money",
    recipient: "Priscilla Owusu",
    number: "0546716002",
    copyLabel: "NUMBER",
  },
  {
    title: "Ecobank",
    recipient: "Joseph Appiah",
    number: "1441004908703",
    copyLabel: "ACCOUNT NUMBER",
  },
];

type CeremonyItem = {
  title: string;
  hymn?: { title: string; verses: string[][]; refrain: string[] };
};

export const programme: {
  photo: string;
  officiants: string[];
  bestMan: string;
  maidOfHonour: string;
  groomsmen: string[];
  bridesmaids: string[];
  giftTable: string;
  protocol: string;
  ceremony: CeremonyItem[];
  photography: string[];
} = {
  photo: photos.hero,
  officiants: [],
  bestMan: "",
  maidOfHonour: "",
  groomsmen: [],
  bridesmaids: [],
  giftTable: "",
  protocol: "",
  ceremony: [],
  photography: [],
};

export const hasProgramme = programme.ceremony.length > 0;

export const questions = [
  "Who said 'I love you' first?",
  "Who takes longer to get ready?",
  "Who is more likely to plan a surprise date?",
  "Who is more likely to pack extra snacks for a trip?",
  "Who is more likely to ask for one more song?",
  "Who is more likely to make friends with the next table?",
  "Who is more likely to remember every anniversary?",
  "Who is more likely to suggest a spontaneous road trip?",
  "Who is more likely to take the most photos?",
  "Who is more likely to keep the party going?",
];
