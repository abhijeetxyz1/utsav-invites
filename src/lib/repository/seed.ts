import type { DemoUser, InvitationData, InvitationViewRecord, RsvpRecord, TemplateId } from "../schema";
import { DEFAULT_SECTION_VISIBILITY } from "../schema";

export const DEMO_USER: DemoUser = {
  id: "00000000-0000-0000-0000-000000000001",
  email: "studio@utsav.app",
  fullName: "WEDDIT",
};

export const SEED_INVITATION_ID = "11111111-1111-4111-8111-111111111101";

export const SEED_INVITATIONS: InvitationData[] = [
  {
    id: SEED_INVITATION_ID,
    userId: DEMO_USER.id,
    slug: "vaibhav-and-khushi",
    title: "Vaibhav & Khushi Invitation",
    templateId: "royal-maroon",
    status: "published",
    language: "en",
    weddingDate: "2027-02-14T18:30:00+05:30",
    coverImageUrl: "/images/hero-couple.jpg",
    ogDescription:
      "With the blessings of our families, Vaibhav & Khushi invite you to celebrate their wedding weekend in Udaipur, 12–14 February 2027.",
    musicUrl: "/audio/shehnai-ambient.wav",
    musicTitle: "Royal Evening Tanpura",
    rsvpPhone: "919876543210",
    rsvpMessageTemplate:
      "Hi, I'm {guest} and I'll be joyfully attending Vaibhav & Khushi's wedding celebrations in Udaipur!",
    couple: {
      order: "groom-first",
      heroSubtitle: "12 – 14 February 2027 • Udaipur",
      loveNote:
        "From late-night filter coffee after studio hours to chasing quiet sunsets by Lake Pichola, every chapter led us right here. We cannot wait to celebrate the beginning of forever with the people who shaped our story.",
      groom: {
        firstName: "Vaibhav",
        fullName: "Vaibhav Malhotra",
        bio: "Product designer, dawn runner, and incurable road-trip DJ. Forever convinced that great chai solves almost everything.",
        photoUrl: "/images/groom-portrait.jpg",
        instagram: "@vaibhav.m",
      },
      bride: {
        firstName: "Khushi",
        fullName: "Khushi Sharma",
        bio: "Architect, weekend ceramicist, and the warm spark behind every family dinner. Still unbeaten at dumb charades.",
        photoUrl: "/images/bride-portrait.jpg",
        instagram: "@khushi.s",
      },
    },
    families: {
      invocationText: "ॐ श्री गणेशाय नमः",
      invocationEnabled: true,
      blessingLine: "With the divine blessings of Lord Ganesha and our elders",
      groomParents: {
        label: "Son of",
        father: "Mr. Rajesh Malhotra",
        mother: "Mrs. Sunita Malhotra",
        grandparents: "Grandson of Late Shri Rameshwar & Smt. Kamla Malhotra",
      },
      brideParents: {
        label: "Daughter of",
        father: "Mr. Arvind Sharma",
        mother: "Mrs. Meera Sharma",
        grandparents: "Granddaughter of Shri Harishankar & Smt. Shanti Sharma",
      },
      hostLine: "Together with their loving families",
      inviteMessage:
        "cordially invite you to grace the auspicious wedding celebrations and shower your blessings upon our children",
    },
    events: [
      {
        id: "evt-haldi",
        name: "Haldi Ceremony",
        date: "2027-02-12",
        dayLabel: "Friday",
        timeLabel: "10:30 AM – 1:00 PM",
        venue: "Courtyard Garden, Fateh Prakash",
        address: "City Palace Complex, Udaipur, Rajasthan",
        mapLink: "https://maps.google.com/?q=24.5764,73.6835",
        lat: 24.5764,
        lng: 73.6835,
        dressCode: "Sunshine Yellow & Ivory",
        description: "Fresh marigolds, rhythmic dhol beats, and turmeric blessings under the morning sun.",
        sortOrder: 0,
      },
      {
        id: "evt-mehendi",
        name: "Mehendi Luncheon",
        date: "2027-02-12",
        dayLabel: "Friday",
        timeLabel: "2:30 PM – 5:30 PM",
        venue: "Lotus Terrace, Lake Pichola",
        address: "City Palace Road, Udaipur, Rajasthan",
        mapLink: "https://maps.google.com/?q=24.5754,73.6808",
        lat: 24.5754,
        lng: 73.6808,
        dressCode: "Pastel Greens & Florals",
        description: "Intricate henna, folk melodies, chilled thandai, and lakeside street delicacies.",
        sortOrder: 1,
      },
      {
        id: "evt-sangeet",
        name: "Sangeet Night",
        date: "2027-02-13",
        dayLabel: "Saturday",
        timeLabel: "7:30 PM Onwards",
        venue: "Darbar Ballroom",
        address: "Fateh Prakash Palace, Udaipur, Rajasthan",
        mapLink: "https://maps.google.com/?q=24.5764,73.6835",
        lat: 24.5764,
        lng: 73.6835,
        dressCode: "Velvet, Glitz & Indo-Western",
        description: "An unforgettable evening of family performances, sparkling toasts, and dancing till late.",
        sortOrder: 2,
      },
      {
        id: "evt-wedding",
        name: "Wedding & Pheras",
        date: "2027-02-14",
        dayLabel: "Sunday",
        timeLabel: "4:00 PM Baraat • 6:30 PM Pheras",
        venue: "Zenana Mahal Courtyard",
        address: "City Palace, Old City, Udaipur",
        mapLink: "https://maps.google.com/?q=24.5762,73.6830",
        lat: 24.5762,
        lng: 73.683,
        dressCode: "Traditional Royal Indian",
        description: "Varmala at golden hour followed by sacred pheras beneath the starlit palace arches.",
        sortOrder: 3,
      },
      {
        id: "evt-reception",
        name: "Royal Reception",
        date: "2027-02-14",
        dayLabel: "Sunday",
        timeLabel: "8:30 PM – Midnight",
        venue: "Sunset Promenade Lawn",
        address: "City Palace Complex, Udaipur, Rajasthan",
        mapLink: "https://maps.google.com/?q=24.5766,73.6841",
        lat: 24.5766,
        lng: 73.6841,
        dressCode: "Black Tie or Festive Couture",
        description: "Candlelit banquet dinner, live acoustic sitar, and warm toasts to a lifetime together.",
        sortOrder: 4,
      },
    ],
    gallery: [
      {
        id: "gal-1",
        imageUrl: "/images/gallery-palace.jpg",
        caption: "Dusk glowing over the palace courtyard",
        altText: "Rajasthani heritage palace courtyard lit with diyas and brass candles",
        sortOrder: 0,
      },
      {
        id: "gal-2",
        imageUrl: "/images/gallery-haldi.jpg",
        caption: "Marigolds and morning light for Haldi",
        altText: "Courtyard decorated with yellow marigold garlands and urli bowls",
        sortOrder: 1,
      },
      {
        id: "gal-3",
        imageUrl: "/images/gallery-mehendi.jpg",
        caption: "Promises painted in henna & jasmine",
        altText: "Close-up of bridal mehendi holding jasmine buds",
        sortOrder: 2,
      },
      {
        id: "gal-4",
        imageUrl: "/images/gallery-sangeet.jpg",
        caption: "Golden canopies for Sangeet night",
        altText: "Evening Sangeet courtyard beneath warm fairy light canopies",
        sortOrder: 3,
      },
      {
        id: "gal-5",
        imageUrl: "/images/gallery-beach.jpg",
        caption: "Where we said yes to forever",
        altText: "Couple walking hand-in-hand along a sunset Goa shoreline",
        sortOrder: 4,
      },
      {
        id: "gal-6",
        imageUrl: "/images/gallery-minimal.jpg",
        caption: "A quiet monochrome moment in the city",
        altText: "Minimalist black and white editorial portrait of the couple",
        sortOrder: 5,
      },
    ],
    extras: {
      hashtag: "#VaibhavKiKhushi",
      weatherNote:
        "Pleasant Udaipur winter: sunny 25°C afternoons and crisp 11°C evenings. Do carry a light shawl or stole for the lakeside Sangeet and evening Pheras.",
      stayRecommendations: [
        {
          name: "Taj Fateh Prakash Palace",
          note: "Main wedding venue — mention 'Malhotra–Sharma Wedding' for the reserved guest block.",
          mapLink: "https://maps.google.com/?q=24.5764,73.6835",
        },
        {
          name: "Trident Udaipur",
          note: "8 minutes from the palace lawns with complimentary vintage shuttle transfers.",
          mapLink: "https://maps.google.com/?q=24.5819,73.6669",
        },
      ],
      parkingNote: "Complimentary valet parking is available at the Badi Pol Palace Gate for all celebrations.",
      dressCodeSummary:
        "Yellows for Haldi, pastel greens for Mehendi, shimmering jewel tones for Sangeet, and royal Indian attire for the Wedding & Reception.",
      giftNote: "Your warm presence and heartfelt blessings mean the world to us. No boxed gifts, please.",
      customCards: [],
    },
    settings: {
      introStyle: "curtain",
      sectionVisibility: { ...DEFAULT_SECTION_VISIBILITY },
    },
    publishedAt: "2026-12-10T10:00:00.000Z",
    createdAt: "2026-12-08T08:00:00.000Z",
    updatedAt: "2026-12-18T14:20:00.000Z",
  },
];

export const SEED_RSVPS: RsvpRecord[] = [
  {
    id: "rsvp-1",
    invitationId: SEED_INVITATION_ID,
    guestName: "Sharma Family",
    phone: "+91 98200 11223",
    attending: "yes",
    guestCount: 4,
    eventsAttending: ["Haldi Ceremony", "Mehendi Luncheon", "Sangeet Night", "Wedding & Pheras", "Royal Reception"],
    dietaryNote: "Vegetarian",
    message: "Counting down the days to celebrate both of you in Udaipur!",
    guestSlug: "Sharma-Family",
    createdAt: "2026-12-12T09:15:00.000Z",
  },
  {
    id: "rsvp-2",
    invitationId: SEED_INVITATION_ID,
    guestName: "Ananya & Rohan Kapoor",
    phone: "+91 98111 44556",
    attending: "yes",
    guestCount: 2,
    eventsAttending: ["Sangeet Night", "Wedding & Pheras", "Royal Reception"],
    dietaryNote: "No nuts",
    message: "Saving our very best moves for the Sangeet floor!",
    guestSlug: "Ananya-Rohan",
    createdAt: "2026-12-14T16:40:00.000Z",
  },
  {
    id: "rsvp-3",
    invitationId: SEED_INVITATION_ID,
    guestName: "Vikram Desai",
    phone: "+91 99001 77889",
    attending: "maybe",
    guestCount: 1,
    eventsAttending: ["Wedding & Pheras"],
    dietaryNote: "Jain preferred",
    message: "Confirming flight schedule this week — hope to be there!",
    guestSlug: "Vikram-Desai",
    createdAt: "2026-12-15T11:05:00.000Z",
  },
  {
    id: "rsvp-4",
    invitationId: SEED_INVITATION_ID,
    guestName: "Neha & Siddharth Joshi",
    phone: "+91 98332 66778",
    attending: "yes",
    guestCount: 3,
    eventsAttending: ["Haldi Ceremony", "Sangeet Night", "Wedding & Pheras"],
    dietaryNote: "No preference",
    message: "Warmest congratulations to both families!",
    guestSlug: "Joshi-Family",
    createdAt: "2026-12-17T19:22:00.000Z",
  },
];

export const SEED_VIEWS: InvitationViewRecord[] = Array.from({ length: 42 }, (_, idx) => ({
  id: `view-seed-${idx + 1}`,
  invitationId: SEED_INVITATION_ID,
  guestSlug: idx % 5 === 0 ? "Sharma-Family" : idx % 7 === 0 ? "Kapoor-Family" : undefined,
  deviceType: idx % 4 === 0 ? "desktop" : "mobile",
  referrer: idx % 3 === 0 ? "https://wa.me/" : "direct",
  sessionHash: `seed-session-${idx + 1}`,
  viewedAt: new Date(Date.now() - (42 - idx) * 3600 * 1000 * 3).toISOString(),
}));

export function createStarterInvitation(params: {
  id: string;
  userId: string;
  templateId: TemplateId;
  title?: string;
  slug?: string;
}): InvitationData {
  const base = structuredClone(SEED_INVITATIONS[0]);
  const now = new Date().toISOString();
  const title = params.title?.trim() || "Aarav & Mira Invitation";
  return {
    ...base,
    id: params.id,
    userId: params.userId,
    slug: params.slug || `invite-${params.id.slice(0, 6)}`,
    title,
    templateId: params.templateId,
    status: "draft",
    couple: {
      ...base.couple,
      groom: { ...base.couple.groom, firstName: "Aarav", fullName: "Aarav Verma" },
      bride: { ...base.couple.bride, firstName: "Mira", fullName: "Mira Nair" },
    },
    ogDescription: "Join us as we celebrate love, laughter, and new beginnings.",
    rsvpMessageTemplate: "Hi, I'm {guest} and I'll be attending Aarav & Mira's wedding!",
    extras: {
      ...base.extras,
      hashtag: "#AaravWedsMira",
    },
    publishedAt: null,
    createdAt: now,
    updatedAt: now,
  };
}

export const LANGUAGE_PRESETS = {
  en: {
    label: "English",
    invocationText: "ॐ श्री गणेशाय नमः",
    blessingLine: "With the divine blessings of Lord Ganesha and our elders",
    hostLine: "Together with their loving families",
    inviteMessage:
      "cordially invite you to grace the auspicious wedding celebrations and shower your blessings upon our children",
    groomLabel: "Son of",
    brideLabel: "Daughter of",
  },
  hi: {
    label: "हिन्दी",
    invocationText: "ॐ श्री गणेशाय नमः",
    blessingLine: "परमपिता परमेश्वर एवं पूज्य पूर्वजों के असीम आशीर्वाद से",
    hostLine: "सपरिवार सादर निमंत्रण",
    inviteMessage:
      "आपको अपने प्रिय बच्चों के शुभ विवाह समारोह में सपरिवार पधारकर वर-वधू को आशीर्वाद प्रदान करने हेतु सादर आमंत्रित करते हैं",
    groomLabel: "सुपुत्र",
    brideLabel: "सुपुत्री",
  },
  hinglish: {
    label: "Hinglish",
    invocationText: "ॐ श्री गणेशाय नमः",
    blessingLine: "Bappa ke aashirwad aur poore parivaar ke pyaar ke saath",
    hostLine: "Hum sab milkar",
    inviteMessage:
      "aapko dil se bula rahe hain is shaadi ke jashn mein — dhol, dance aur dher saari khushiyon ke saath!",
    groomLabel: "Beta of",
    brideLabel: "Beti of",
  },
} as const;
