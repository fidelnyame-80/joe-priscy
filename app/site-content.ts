// Edit this file for each wedding. Use root-relative paths to files in public/.
export const couple = { first: "Joseph", second: "Priscilla" };
export const coupleName = `${couple.first} & ${couple.second}`;
export const coupleInitials = [Array.from(couple.first)[0], Array.from(couple.second)[0]];
export const storageKey = "wedding-starter"; // Pick a unique value for each wedding.

export const wedding = {
  // Use ISO timestamps with an explicit UTC offset.
  startsAt: "2026-12-19T13:00:00+00:00",
  endsAt: "2026-12-19T15:00:00+00:00",
  timeZone: "Africa/Accra",
  venueName: "The Mega Church",
  venueDescription: "Opposite Nayas Studios, Off Bohyen–Ampabame Road, Kumasi",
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

const memories = {
  reunion: { src: "/joe-priscy-images/history/reunion.webp", alt: "Joseph and Priscilla — Back at school", caption: "Back at school", objectPosition: "50% 50%" },
  classroom: { src: "/joe-priscy-images/history/early-selfie.webp", alt: "Joseph and Priscilla in colourful prints", caption: "Classroom selfie", objectPosition: "50% 25%" },
  kfc: { src: "/joe-priscy-images/history/kfc.webp", alt: "Joseph and Priscilla — Our first date at KFC", caption: "Our first date at KFC", objectPosition: "50% 25%" },
  afterClass: { src: "/joe-priscy-images/history/after-class.webp", alt: "Joseph and Priscilla — After class", caption: "After class", objectPosition: "50% 45%" },
  exams: { src: "/joe-priscy-images/history/exams.webp", alt: "Joseph and Priscilla — Midnight revision", caption: "Midnight revision", objectPosition: "50% 50%" },
  lectures: { src: "/joe-priscy-images/history/lectures.webp", alt: "Joseph and Priscilla — Off to lectures", caption: "Off to lectures", objectPosition: "50% 30%" },
  eusbert: { src: "/joe-priscy-images/history/eusbert.webp", alt: "Joseph and Priscilla — Eusbert Hotel", caption: "Eusbert Hotel", objectPosition: "50% 40%" },
  love: { src: "/joe-priscy-images/history/love.webp", alt: "Joseph and Priscilla — Love in the air", caption: "Love in the air", objectPosition: "50% 20%" },
  vests: { src: "/joe-priscy-images/history/hard-hats.webp", alt: "Joseph and Priscilla wearing high-visibility vests and holding hard hats", caption: "NSS · Safety vests", objectPosition: "44% 28%" },
  coveralls: { src: "/joe-priscy-images/history/workwear.webp", alt: "Joseph and Priscilla standing together in blue workwear", caption: "2024 · NSS period", objectPosition: "50% 46%" },
  graduation: { src: "/joe-priscy-images/history/university-graduation.jpg", alt: "Joseph and Priscilla holding hands in their graduation gowns and gold stoles", caption: "Our university graduation", objectPosition: "50% 70%" },
  defence: { src: "/joe-priscy-images/history/project-defence-2023.jpg", alt: "Joseph and Priscilla holding hands in black and white on their project defence day", caption: "Project defense in 2023, we were in the same project group", objectPosition: "50% 25%" },
  foundation: { src: "/joe-priscy-images/history/foundation-school-2024.jpg", alt: "Joseph in his graduation gown and gold stole beside Priscilla", caption: "2024, she came for my graduation at Christ Embassy Foundation School.", objectPosition: "50% 15%" },
  church: { src: "/joe-priscy-images/history/dressed-up.webp", alt: "Joseph and Priscilla dressed for church during national service", caption: "Going to church together during national service", objectPosition: "50% 0%" },
  campus: { src: "/joe-priscy-images/history/on-campus.webp", alt: "Joseph and Priscilla beside classroom desks", caption: "On campus", objectPosition: "50% 31%" },
  auditorium: { src: "/joe-priscy-images/history/auditorium.webp", alt: "Joseph and Priscilla taking a selfie in an auditorium", caption: "Side by side", objectPosition: "50% 58%" },
  sunshine: { src: "/joe-priscy-images/history/out-together.webp", alt: "Joseph and Priscilla smiling together in the sunshine", caption: "Out in the sunshine", objectPosition: "46% 25%" },
  sea: { src: "/joe-priscy-images/history/by-the-sea.webp", alt: "Joseph and Priscilla posing in sunglasses at the beach", caption: "By the sea", objectPosition: "45% 34%" },
  jerseys: { src: "/joe-priscy-images/history/matching-jerseys.webp", alt: "Joseph and Priscilla posing in matching jerseys", caption: "Valentine’s Day 2026", objectPosition: "50% 34%" },
  saturday: { src: "/joe-priscy-images/history/saturday-selfie.webp", alt: "Joseph and Priscilla taking a Saturday selfie", caption: "A Saturday selfie", objectPosition: "50% 41%" },
};

export const storyMilestones = [
  {
    label: "January 2021",
    title: "Back at school",
    description: "We met again at school after the COVID break. Here we are back together, with a classroom selfie from that year.",
    photos: [memories.reunion, memories.classroom],
  },
  {
    label: "2022",
    title: "Our first date",
    description: "Our first date was at KFC. Back on campus, we took selfies after class and stayed up late studying for exams.",
    photos: [memories.kfc, memories.afterClass, memories.exams],
  },
  {
    label: "2022 · Date night",
    title: "Eusbert Hotel",
    description: "Our first official date night was at Eusbert Hotel.",
    photos: [memories.eusbert],
  },
  {
    label: "2022 · Campus life",
    title: "Off to lectures",
    description: "Two lovebirds on the way to class.",
    photos: [memories.lectures],
  },
  {
    label: "2023",
    title: "Love was in the air",
    description: "Another year on campus, and we were growing closer.",
    photos: [memories.love],
  },
  {
    label: "Final year · 2023",
    title: "Our project defence",
    description: "",
    photos: [memories.defence],
  },
  {
    label: "Graduation",
    title: "We made it",
    description: "Those late nights studying for exams finally paid off. We graduated!",
    photos: [memories.graduation],
  },
  {
    label: "2024 · After graduation",
    title: "National service",
    description: "Doing our national service together at the same company was so fun.",
    photos: [memories.vests, memories.coveralls, memories.church],
  },
  {
    label: "2024",
    title: "Christ Embassy Foundation School",
    description: "",
    photos: [memories.foundation],
  },
  {
    label: "14 February 2026",
    title: "Valentine’s Day",
    description: "",
    photos: [memories.jerseys],
  },
  {
    label: "Through the years",
    title: "The days in between",
    description: "A day by the sea and a few of our favourite selfies.",
    photos: [memories.campus, memories.auditorium, memories.sunshine, memories.sea, memories.saturday],
  },
];

export const storyPhotos = storyMilestones.flatMap(({ photos }) => photos);

export const colours = {
  title: "Burgundy, Butter Yellow & Navy Blue",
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

export const programme = {
  photo: photos.hero,
  officiants: [
    "Reverend Kwaku Osei Bonsu",
    "Reverend MAS Lasidzi",
    "Pastor Eric Goodman Lartey",
    "Pastor Bernard Adjei Ayetey",
    "Apostle Eric Asare",
    "Pastor Joshua Kisseh Tetteh",
  ],
  mc: "Pastor Benjamin Debrah Darko",
  ceremony: [
    "Arrival of Guests",
    "Opening Prayer",
    "Processional Song",
    "Call to Worship",
    "1st Offering",
    "Exchange of Vows/Rings",
    "Removal of Veil & Holy Communion",
    "1st Bible Reading",
    "2nd Bible Reading",
    "Solo Ministration",
    "Sermon",
    "2nd Offering",
    "Signing of Marriage Certificate",
    "Presentation of Marriage Certificate",
    "The Charge & Blessings",
    "Hymn — Showers of Blessings",
    "Vote of Thanks",
    "Closing Prayer & Benediction",
    "Recessional Song",
  ],
  photography: [
    "Officiating Ministers",
    "Groom’s Parents",
    "Groom’s Family",
    "Bride’s Parents",
    "Bride’s Family",
    "Both Parents",
    "Both Families",
    "Bridal Team",
    "Church Members (Mega Church, Jesus Is the Master Church, Well of Salvation)",
    "First Love Church, Sunyani",
    "Staff from TFC",
    "Staff from Mantrac",
    "Mechanical Engineering Class",
    "Friends from UENR (University of Energy and Natural Resources)",
    "Old Students of Happy Home",
    "Old Students of Peters Academy",
    "Old Students of Ghana National College",
    "Old Students of Afua Kobi SHS",
    "All Friends and Well-Wishers",
  ],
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
