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
  venueName: "Sample Garden Venue",
  venueDescription: "Accra, Ghana",
  rsvpContacts: [
    { name: "Henrietta Sarpong", phone: "0530826797" },
    { name: "Augustine Appiah", phone: "0543225703" },
  ],
  scripture: { quote: "He hath made everything beautiful in his time...", reference: "Ecclesiastes 3:11" },
};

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
  venue: "/sample/venue.webp",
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
  { src: "/joe-priscy-images/photo_7_2026-11-29_04-46-45.jpg", alt: "Joseph and Priscilla smiling together" },
  { src: "/joe-priscy-images/photo_8_2026-11-29_04-46-45.jpg", alt: "Joseph and Priscilla together in yellow outfits in the garden" },
  { src: "/joe-priscy-images/photo_9_2026-11-29_04-46-45.jpg", alt: "Joseph and Priscilla sharing a moment in yellow outfits by the water" },
  { src: "/joe-priscy-images/photo_10_2026-11-29_04-46-45.jpg", alt: "Joseph and Priscilla together" },
];

export const heroPhotos = [couplePhotos[8], couplePhotos[6], couplePhotos[9]];

export const wallPhotos = [
  { ...couplePhotos[0], caption: "A little piece of us" },
  { ...couplePhotos[1], caption: "To new beginnings" },
];

export const storyPhotos: { src: string; alt: string; year: string; objectPosition?: string }[] = [
  { year: "A favourite", src: couplePhotos[1].src, alt: couplePhotos[1].alt },
  { year: "Together", src: couplePhotos[2].src, alt: couplePhotos[2].alt },
  { year: "A little joy", src: couplePhotos[3].src, alt: couplePhotos[3].alt },
  { year: "Just us", src: couplePhotos[4].src, alt: couplePhotos[4].alt },
  { year: "Our story", src: couplePhotos[5].src, alt: couplePhotos[5].alt },
  { year: "Always", src: couplePhotos[6].src, alt: couplePhotos[6].alt },
  { year: "Side by side", src: couplePhotos[7].src, alt: couplePhotos[7].alt },
  { year: "With love", src: couplePhotos[9].src, alt: couplePhotos[9].alt },
];
export const storyTitle = { firstLine: "Our Years of", secondLine: "Friendship & Love" };

export const colours = {
  title: "Burgundy, Butter & Navy",
  description: "Our wedding colours are burgundy, butter yellow and navy blue.",
  swatches: [
    { name: "Burgundy", hex: "#800026" },
    { name: "Butter Yellow", hex: "#f2d879" },
    { name: "Navy Blue", hex: "#18304f" },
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
  officiants: ["Wedding officiant"],
  bestMan: "Best man",
  maidOfHonour: "Maid of honour",
  groomsmen: ["Groomsman"],
  bridesmaids: ["Bridesmaid"],
  giftTable: "Gift table attendant",
  protocol: "Guest coordinator",
  ceremony: [
    { title: "Arrival of guests" },
    { title: "Procession" },
    { title: "Welcome and opening prayer" },
    { title: "Exchange of vows and rings" },
    {
      title: "Hymn",
      hymn: {
        title: "Showers of Blessing",
        verses: [["There shall be showers of blessing;", "This is the promise of love;", "There shall be seasons refreshing,", "Sent from the Savior above."]],
        refrain: ["Showers of blessing,", "Showers of blessing we need;", "Mercy drops round us are falling,", "But for the showers we plead."],
      },
    },
    { title: "Signing of the register" },
    { title: "Closing blessing" },
  ],
  photography: ["Both families", "Wedding party", "Friends and guests"],
};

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
