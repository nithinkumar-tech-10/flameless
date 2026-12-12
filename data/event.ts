export const REGISTRATION_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSd5GQnO8IHVOiKKL-vBP4TB5DcwK5GZJHLlH40myt9uyt9KZA/viewform?usp=dialog";

export interface ScheduleItem {
  time: string;
  title: string;
  description: string;
}

export interface RuleItem {
  id: string;
  title: string;
  summary: string;
  details: string[];
  highlight?: boolean;
}

export interface JudgingCriterion {
  name: string;
  weight: number;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface StudentCoordinator {
  name: string;
  phone: string;
}

export const EVENT_DATA = {
  name: "Flameless Magic 2K26",
  shortName: "FLAMELESS MAGIC",
  titleLine1: "FLAMELESS",
  titleLine2: "MAGIC 2K26",
  subtitle: "Cooking Without Fire Competition",
  tagline: "Cook Smart. Win Big.",
  closingLine: "Let the Magic Begin...",
  heroLabel: "COOKING WITHOUT FIRE COMPETITION",
  description:
    "Organised by the Dept. of Computer Science and Design Engineering at G. Madegowda Institute of Technology. Craft bold, memorable dishes with zero fire, zero heat, and pure culinary creativity.",
  dateDisplay: "Thursday, 17 December 2026",
  shortDateDisplay: "17 December 2026",
  timeDisplay: "10:00 AM onwards",
  isoDateTime: "2026-12-17T10:00:00+05:30",
  college: {
    name: "G. Madegowda Institute of Technology (GMIT)",
    upperName: "G. MADEGOWDA INSTITUTE OF TECHNOLOGY",
    affiliation: "Affiliated to VTU, Belagavi | Approved by AICTE, New Delhi",
    address: "Maddur Taluk, Mandya District, Karnataka",
    organisedBy: "Organised by Dept. of Computer Science and Design Engineering",
  },
  venue: {
    name: "GMIT Campus, Mandya",
    shortCity: "Mandya",
    address:
      "G. Madegowda Institute of Technology, Bharathinagar, Maddur Taluk, Mandya District, Karnataka",
    mapUrl: "https://maps.google.com/?q=GMIT+College+Mandya+Karnataka",
  },
  teamSizeText: "1 to 4 members per team",
  teamSizeShort: "1 to 4 members",
  feeText: "₹100 per team",
  registrationUrl: REGISTRATION_URL,

  logo: {
    alt: "Flameless Magic 2K26 Emblem",
  },

  marqueeText: "NO FIRE • NO LIMITS • FLAMELESS MAGIC",

  about: {
    label: "THE CULINARY ART",
    headingLine1: "ZERO FLAME.",
    headingLine2: "PURE MAGIC.",
    accentWord: "Elevated",
    body: "Flameless cooking celebrates culinary artistry without fire, gas, or any heating source. Teams of 1 to 4 members craft cold plates, artisanal salads, fusion snacks, and no-bake desserts purely through technique, freshness, and imagination.",
    highlights: [
      "Artisanal Salads & Cold Plates",
      "100% Heat-Free Fusion",
      "No-Bake Desserts & Beverages",
    ],
    stats: [
      { value: 4, prefix: "1–", suffix: "", label: "Members Per Team" },
      { value: 0, prefix: "", suffix: "", label: "Fire or Heat Allowed" },
      { value: 100, prefix: "₹", suffix: "", label: "Registration Fee / Team" },
    ],
  },

  details: [
    {
      label: "DATE",
      value: "17 December 2026",
      subtext: "Thursday — 10:00 AM onwards",
      icon: "calendar",
    },
    {
      label: "FEE",
      value: "₹100 per team",
      subtext: "Register via official Google Form",
      icon: "wallet",
    },
    {
      label: "VENUE",
      value: "GMIT Campus, Mandya",
      subtext: "Maddur Taluk, Mandya District",
      icon: "mapPin",
      href: "https://maps.google.com/?q=GMIT+College+Mandya+Karnataka",
    },
    {
      label: "TEAM SIZE",
      value: "1 to 4 members",
      subtext: "1 to 4 members per team",
      icon: "users",
    },
  ],

  scheduleNote: "Detailed schedule will be announced by the co-ordinators.",
  schedule: [
    {
      time: "10:00 AM",
      title: "Registration and reporting",
      description:
        "Check in at GMIT Campus, Mandya with your college ID cards and get your station.",
    },
    {
      time: "Round 1",
      title: "Cooking round",
      description:
        "Prepare your dishes without fire, gas, or any heating source.",
    },
    {
      time: "Evaluation",
      title: "Judging",
      description:
        "Judges taste and score every team across all five culinary criteria.",
    },
    {
      time: "Finale",
      title: "Results and Prize Distribution",
      description:
        "Winners announced with exciting cash prizes for the winning teams.",
    },
  ] as ScheduleItem[],

  rules: [
    {
      id: "no-fire",
      title: "No fire, no heat",
      summary:
        "Fire, gas, electric cooktops or any other heating source are not allowed.",
      details: [
        "Every dish must be prepared without heat.",
        "Open flames, gas burners, spirit lamps, and heating appliances are strictly prohibited.",
      ],
      highlight: true,
    },
    {
      id: "college-id",
      title: "College ID card",
      summary: "Every participant must bring their college ID card.",
      details: [
        "Valid college ID cards are mandatory for all team members at reporting.",
      ],
    },
    {
      id: "discipline",
      title: "Discipline",
      summary: "Everyone must maintain discipline throughout the event.",
      details: [
        "Participants must follow co-ordinator instructions and keep their stations clean.",
      ],
    },
    {
      id: "food-sale",
      title: "Food sale",
      summary: "Participants can sell the food they prepare.",
      details: [
        "Teams are welcome to sell their freshly prepared flameless dishes during the event.",
      ],
    },
  ] as RuleItem[],

  judging: [
    {
      name: "Taste & Flavor Balance",
      weight: 30,
      description: "Depth, seasoning, and harmony crafted without heat.",
    },
    {
      name: "Creativity & Innovation",
      weight: 25,
      description: "Originality of the flameless concept and ingredient pairing.",
    },
    {
      name: "Presentation & Plating",
      weight: 20,
      description: "Visual elegance, texture contrast, and clean plating.",
    },
    {
      name: "Hygiene & Neatness",
      weight: 15,
      description: "Food safety, station discipline, and minimal waste.",
    },
    {
      name: "Teamwork & Time",
      weight: 10,
      description: "Coordination among team members and timely finish.",
    },
  ] as JudgingCriterion[],

  prizesSection: {
    intro: "Exciting cash prizes for the winning teams.",
    cardHeading: "EXCITING CASH PRIZES TO BE WON!",
    cardSubtext: "Cash prizes await the winning teams at Flameless Magic 2K26.",
  },

  faqs: [
    {
      question: "What is Flameless Magic 2K26?",
      answer:
        "A cooking without fire competition organised by the Dept. of Computer Science and Design Engineering at GMIT.",
    },
    {
      question: "When and where is it?",
      answer:
        "Thursday, 17 December 2026, 10:00 AM onwards, at the GMIT Campus, Mandya.",
    },
    {
      question: "How many members can a team have?",
      answer: "1 to 4 members.",
    },
    {
      question: "What is the registration fee?",
      answer: "₹100 per team.",
    },
    {
      question: "How do I register?",
      answer:
        'Click "Register Now". The Google Form opens in a new tab.',
    },
    {
      question: "Can we use fire, gas or any heating source?",
      answer:
        "No. Any heating source is not allowed, and all dishes must be prepared without heat.",
    },
    {
      question: "What should I bring?",
      answer: "Every participant must bring their college ID card.",
    },
    {
      question: "Can we sell our food?",
      answer: "Yes, participants can sell the food they prepare.",
    },
    {
      question: "Are there prizes?",
      answer:
        "Yes, there are exciting cash prizes for the winning teams.",
    },
  ] as FaqItem[],

  leadership: {
    patron: {
      title: "Patron",
      name: "Dr. Chandan B R",
      role: "Principal, GMIT",
    },
    convenor: {
      title: "Convenor",
      name: "Dr. Sumitha C",
      role: "HOD-CS&E, GMIT",
    },
  },

  facultyCoordinators: [
    { name: "Prof. Madhu Shree", dept: "CSE Dept" },
    { name: "Prof. Anusha P Swamy", dept: "CSE Dept" },
  ],

  studentCoordinators: [
    { name: "Anand H S", phone: "8310763140" },
    { name: "Nithin Kumar M", phone: "9148591987" },
  ] as StudentCoordinator[],
} as const;
