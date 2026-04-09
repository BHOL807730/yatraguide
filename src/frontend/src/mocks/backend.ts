import type { backendInterface } from "../backend";
import {
  AlertSeverity,
  AlertType,
  BookingStatus,
  ComplaintStatus,
  CrowdLevel,
  Language,
  TipCategory,
  UserRole,
} from "../backend";

const NOW = BigInt(Date.now()) * BigInt(1_000_000);
const HOUR_NS = BigInt(3_600_000_000_000);

const sampleUser = {
  id: BigInt(1),
  principal: { toString: () => "aaaaa-aa" } as any,
  name: "Ravi Kumar",
  role: UserRole.tourist,
  languagePreference: Language.english,
  createdAt: NOW - HOUR_NS * BigInt(24),
  isActive: true,
};

const mathuraDestination = {
  id: BigInt(1),
  name: "Mathura-Vrindavan",
  description:
    "Sacred twin cities on the banks of Yamuna, birthplace of Lord Krishna",
  city: "Mathura",
};

const samplePlaces = [
  {
    id: BigInt(1),
    destinationId: BigInt(1),
    name: "Banke Bihari Temple",
    category: "Temple",
    description:
      "One of the most revered temples in Vrindavan dedicated to Lord Krishna in the Tribhanga posture.",
    hours: "7:45 AM – 12:00 PM, 5:30 PM – 9:30 PM",
    bestTime: "Early morning or evening aarti",
    crowdLevel: CrowdLevel.high,
    fareHint: "₹20–₹50 by e-rickshaw from Mathura",
    isVerified: true,
    coords: { lat: 27.5795, lng: 77.6975 },
    photos: [],
  },
  {
    id: BigInt(2),
    destinationId: BigInt(1),
    name: "ISKCON Vrindavan",
    category: "Temple",
    description:
      "Beautiful modern temple by ISKCON with cultural programs and prasadam.",
    hours: "4:30 AM – 9:00 PM",
    bestTime: "Morning or evening",
    crowdLevel: CrowdLevel.medium,
    fareHint: "₹30–₹60 by auto from Mathura",
    isVerified: true,
    coords: { lat: 27.5891, lng: 77.6845 },
    photos: [],
  },
  {
    id: BigInt(3),
    destinationId: BigInt(1),
    name: "Dwarkadhish Temple",
    category: "Temple",
    description: "Ancient temple in Mathura dedicated to Lord Dwarkadhish.",
    hours: "6:30 AM – 10:30 AM, 4:30 PM – 8:30 PM",
    bestTime: "Morning darshan",
    crowdLevel: CrowdLevel.medium,
    fareHint: "₹10–₹30 walking/rickshaw in city",
    isVerified: true,
    coords: { lat: 27.5006, lng: 77.6791 },
    photos: [],
  },
  {
    id: BigInt(4),
    destinationId: BigInt(1),
    name: "Brijwasi Mithai",
    category: "Sweet Shop",
    description: "Famous for peda and kachori — must-try Mathura sweets.",
    hours: "8:00 AM – 10:00 PM",
    bestTime: "Morning for fresh peda",
    crowdLevel: CrowdLevel.low,
    fareHint: "₹100–₹300 per box",
    isVerified: true,
    coords: { lat: 27.5012, lng: 77.681 },
    photos: [],
  },
  {
    id: BigInt(5),
    destinationId: BigInt(1),
    name: "Vrindavan Chandrodaya Mandir",
    category: "Temple",
    description:
      "World's tallest temple under construction with panoramic views.",
    hours: "9:00 AM – 8:00 PM",
    bestTime: "Afternoon",
    crowdLevel: CrowdLevel.low,
    fareHint: "₹50–₹80 by auto",
    isVerified: false,
    coords: { lat: 27.5913, lng: 77.6822 },
    photos: [],
  },
];

const sampleHelpers = [
  {
    id: BigInt(1),
    userId: BigInt(2),
    languages: ["Hindi", "English"],
    areasCovered: ["Vrindavan", "Mathura"],
    services: ["Temple Tour", "Food Guide", "Route Help"],
    isPaid: true,
    isVolunteer: false,
    isVerified: true,
    rating: 4.8,
    familyFriendly: true,
    seniorFriendly: true,
    womenSafe: true,
    availability: "9 AM – 6 PM daily",
  },
  {
    id: BigInt(2),
    userId: BigInt(3),
    languages: ["Hindi", "Bengali"],
    areasCovered: ["Vrindavan"],
    services: ["Darshan Saathi", "Prasadam Help"],
    isPaid: false,
    isVolunteer: true,
    isVerified: true,
    rating: 4.5,
    familyFriendly: true,
    seniorFriendly: true,
    womenSafe: true,
    availability: "Weekends 6 AM – 12 PM",
  },
];

const sampleTips = [
  {
    id: BigInt(1),
    placeId: BigInt(1),
    authorId: BigInt(1),
    text: "Arrive before 6 AM on weekdays to avoid massive queues. Mangala Aarti is breathtaking!",
    category: TipCategory.temple,
    isVerified: true,
    timestamp: NOW - HOUR_NS * BigInt(2),
    upvotes: BigInt(34),
  },
  {
    id: BigInt(2),
    placeId: BigInt(1),
    authorId: BigInt(2),
    text: "Don't carry mobile phone inside — strict no-phone policy enforced at all gates.",
    category: TipCategory.general,
    isVerified: true,
    timestamp: NOW - HOUR_NS * BigInt(5),
    upvotes: BigInt(21),
  },
  {
    id: BigInt(3),
    placeId: BigInt(4),
    authorId: BigInt(3),
    text: "Try the fresh peda hot out of the kadhai — available only in the morning. ₹120 per 250g.",
    category: TipCategory.food,
    isVerified: false,
    timestamp: NOW - HOUR_NS * BigInt(12),
    upvotes: BigInt(15),
  },
  {
    id: BigInt(4),
    placeId: BigInt(2),
    authorId: BigInt(1),
    text: "ISKCON has free prasadam at 12 PM daily. Arrive early for seating.",
    category: TipCategory.food,
    isVerified: true,
    timestamp: NOW - HOUR_NS * BigInt(48),
    upvotes: BigInt(28),
  },
  {
    id: BigInt(5),
    placeId: BigInt(3),
    authorId: BigInt(2),
    text: "Hidden gem: small sweet shop behind Dwarkadhish sells the best lassi in Mathura for just ₹30.",
    category: TipCategory.hiddenGem,
    isVerified: false,
    timestamp: NOW - HOUR_NS * BigInt(72),
    upvotes: BigInt(9),
  },
];

const sampleAlerts = [
  {
    id: BigInt(1),
    destinationId: BigInt(1),
    alertType: AlertType.crowd,
    message:
      "Janmashtami preparations: Banke Bihari area extremely crowded. Expect 2–3 hour queues.",
    severity: AlertSeverity.critical,
    timestamp: NOW - HOUR_NS,
    isActive: true,
  },
  {
    id: BigInt(2),
    destinationId: BigInt(1),
    alertType: AlertType.closure,
    message:
      "Parikrama Marg partially blocked near Kesi Ghat. Use alternate Chatikara Road.",
    severity: AlertSeverity.warning,
    timestamp: NOW - HOUR_NS * BigInt(3),
    isActive: true,
  },
  {
    id: BigInt(3),
    destinationId: BigInt(1),
    alertType: AlertType.timing,
    message:
      "ISKCON evening aarti rescheduled to 7:30 PM today due to special program.",
    severity: AlertSeverity.info,
    timestamp: NOW - HOUR_NS * BigInt(6),
    isActive: true,
  },
];

const sampleFareRules = [
  {
    id: BigInt(1),
    fromZone: "Mathura Railway Station",
    toZone: "Banke Bihari Temple",
    minFare: BigInt(30),
    maxFare: BigInt(60),
    suggestedMode: "E-Rickshaw",
    lastUpdated: NOW - HOUR_NS * BigInt(4),
  },
  {
    id: BigInt(2),
    fromZone: "Mathura Railway Station",
    toZone: "ISKCON Vrindavan",
    minFare: BigInt(80),
    maxFare: BigInt(150),
    suggestedMode: "Auto",
    lastUpdated: NOW - HOUR_NS * BigInt(8),
  },
  {
    id: BigInt(3),
    fromZone: "Vrindavan Bus Stand",
    toZone: "Banke Bihari Temple",
    minFare: BigInt(10),
    maxFare: BigInt(20),
    suggestedMode: "Walking",
    lastUpdated: NOW - HOUR_NS * BigInt(2),
  },
];

const sampleVolunteerTrips = [
  {
    id: BigInt(1),
    volunteerId: BigInt(2),
    destination: "Banke Bihari Temple",
    plannedTime: NOW + HOUR_NS * BigInt(3),
    purpose: "Morning Darshan",
    acceptingRequests: true,
    familyFriendly: true,
    seniorFriendly: true,
    womenSafe: true,
  },
  {
    id: BigInt(2),
    volunteerId: BigInt(3),
    destination: "ISKCON Vrindavan",
    plannedTime: NOW + HOUR_NS * BigInt(5),
    purpose: "Evening Aarti",
    acceptingRequests: true,
    familyFriendly: true,
    seniorFriendly: false,
    womenSafe: true,
  },
];

const sampleTempleSchedule = {
  templeId: BigInt(1),
  aartiTimes: [
    "Mangala Aarti: 5:30 AM",
    "Shringar Aarti: 8:00 AM",
    "Rajbhog Aarti: 12:00 PM",
    "Utthapan Aarti: 5:30 PM",
    "Sandhya Aarti: 7:00 PM",
    "Shayan Aarti: 9:00 PM",
  ],
  darshanTimes: ["7:45 AM – 12:00 PM", "5:30 PM – 9:30 PM"],
  poojaSchedule:
    "Daily special pooja at 8 AM. Janmashtami extended hours 4 AM – 11 PM.",
  dresscode: "Traditional attire preferred. No shorts or sleeveless tops.",
  footwearPolicy: "No footwear inside. Free shoe-stand available at gates.",
  phonePolicy: "Mobile phones strictly not allowed inside the temple.",
  entryGates: ["Main Gate (Loi Bazaar)", "Side Gate (Gopinath Bazaar)"],
  prasadamInfo:
    "Panchamrit prasadam daily. Ladoo prasadam ₹20 per piece. Donate at counter.",
};

export const mockBackend: backendInterface = {
  becomeContributor: async () => ({
    id: BigInt(1),
    userId: BigInt(1),
    trustScore: BigInt(10),
    contributionCount: BigInt(3),
    verifiedBadge: false,
  }),

  createAlert: async (input) => ({
    id: BigInt(99),
    destinationId: input.destinationId,
    alertType: input.alertType,
    message: input.message,
    severity: input.severity,
    timestamp: NOW,
    isActive: true,
  }),

  createBooking: async (input) => ({
    id: BigInt(99),
    helperId: input.helperId,
    travelerId: BigInt(1),
    date: input.date,
    purpose: input.purpose,
    duration: input.duration,
    meetingPoint: input.meetingPoint,
    fee: input.fee,
    status: BookingStatus.pending,
  }),

  createChatThread: async (input) => ({
    id: BigInt(99),
    participantIds: [BigInt(1), input.otherUserId],
    placeContext: input.placeContext,
    lastMessage: "",
    timestamp: NOW,
  }),

  createComplaint: async (input) => ({
    id: BigInt(99),
    reporterId: BigInt(1),
    targetType: input.targetType,
    targetId: input.targetId,
    reason: input.reason,
    status: ComplaintStatus.open,
    timestamp: NOW,
  }),

  createDestination: async (name, description, city) => ({
    id: BigInt(99),
    name,
    description,
    city,
  }),

  createFareRule: async (input) => ({
    id: BigInt(99),
    fromZone: input.fromZone,
    toZone: input.toZone,
    minFare: input.minFare,
    maxFare: input.maxFare,
    suggestedMode: input.suggestedMode,
    lastUpdated: NOW,
  }),

  createHelperProfile: async (input) => ({
    id: BigInt(99),
    userId: BigInt(1),
    languages: input.languages,
    areasCovered: input.areasCovered,
    services: input.services,
    isPaid: input.isPaid,
    isVolunteer: input.isVolunteer,
    isVerified: false,
    rating: 0,
    familyFriendly: input.familyFriendly,
    seniorFriendly: input.seniorFriendly,
    womenSafe: input.womenSafe,
    availability: input.availability,
  }),

  createPlace: async (input) => ({
    id: BigInt(99),
    destinationId: input.destinationId,
    name: input.name,
    category: input.category,
    description: input.description,
    hours: input.hours,
    bestTime: input.bestTime,
    crowdLevel: input.crowdLevel,
    fareHint: input.fareHint,
    isVerified: false,
    coords: input.coords,
    photos: input.photos,
  }),

  createTip: async (input) => ({
    id: BigInt(99),
    placeId: input.placeId,
    authorId: BigInt(1),
    text: input.text,
    category: input.category,
    isVerified: false,
    timestamp: NOW,
    upvotes: BigInt(0),
  }),

  createTrip: async (input) => ({
    id: BigInt(99),
    userId: BigInt(1),
    name: input.name,
    places: input.places,
    itineraryBlocks: input.itineraryBlocks,
  }),

  createVolunteerTrip: async (input) => ({
    id: BigInt(99),
    volunteerId: BigInt(1),
    destination: input.destination,
    plannedTime: input.plannedTime,
    purpose: input.purpose,
    acceptingRequests: true,
    familyFriendly: input.familyFriendly,
    seniorFriendly: input.seniorFriendly,
    womenSafe: input.womenSafe,
  }),

  deactivateAlert: async () => true,
  deleteFareRule: async () => true,
  deleteTrip: async () => true,

  getContributorProfile: async () => ({
    id: BigInt(1),
    userId: BigInt(1),
    trustScore: BigInt(42),
    contributionCount: BigInt(7),
    verifiedBadge: true,
  }),

  getDestination: async () => mathuraDestination,

  getHelper: async () => sampleHelpers[0],

  getMyProfile: async () => sampleUser,

  getPlace: async () => samplePlaces[0],

  getTempleSchedule: async () => sampleTempleSchedule,

  getThread: async () => ({
    id: BigInt(1),
    participantIds: [BigInt(1), BigInt(2)],
    lastMessage: "Namaste! How can I help you?",
    timestamp: NOW - HOUR_NS,
  }),

  getTrip: async () => ({
    id: BigInt(1),
    userId: BigInt(1),
    name: "Vrindavan Day Trip",
    places: [BigInt(1), BigInt(2), BigInt(4)],
    itineraryBlocks: [
      { time: "7:00 AM", placeId: BigInt(1), note: "Mangala Aarti" },
      { time: "10:00 AM", placeId: BigInt(2), note: "ISKCON Darshan" },
      { time: "12:00 PM", placeId: BigInt(4), note: "Peda & Kachori" },
    ],
  }),

  getUser: async () => sampleUser,

  listActiveAlerts: async () => sampleAlerts,

  listActiveVolunteerTrips: async () => sampleVolunteerTrips,

  listAllAlerts: async () => sampleAlerts,

  listAllFareRules: async () => sampleFareRules,

  listDestinations: async () => [mathuraDestination],

  listFareRules: async () => sampleFareRules,

  listHelperBookings: async () => [],

  listHelpers: async () => sampleHelpers,

  listMessages: async () => [
    {
      id: BigInt(1),
      threadId: BigInt(1),
      senderId: BigInt(2),
      text: "Namaste! How can I help you with your Vrindavan visit?",
      timestamp: NOW - HOUR_NS,
    },
    {
      id: BigInt(2),
      threadId: BigInt(1),
      senderId: BigInt(1),
      text: "What is the best time to visit Banke Bihari without crowds?",
      timestamp: NOW - HOUR_NS / BigInt(2),
    },
    {
      id: BigInt(3),
      threadId: BigInt(1),
      senderId: BigInt(2),
      text: "Early morning before 8 AM on weekdays is ideal. Avoid weekends and festival dates.",
      timestamp: NOW - HOUR_NS / BigInt(4),
    },
  ],

  listMyBookings: async () => [],

  listMyThreads: async () => [
    {
      id: BigInt(1),
      participantIds: [BigInt(1), BigInt(2)],
      lastMessage: "Early morning before 8 AM on weekdays is ideal.",
      timestamp: NOW - HOUR_NS / BigInt(4),
    },
  ],

  listMyTrips: async () => [
    {
      id: BigInt(1),
      userId: BigInt(1),
      name: "Vrindavan Day Trip",
      places: [BigInt(1), BigInt(2), BigInt(4)],
      itineraryBlocks: [
        { time: "7:00 AM", placeId: BigInt(1), note: "Mangala Aarti" },
        { time: "10:00 AM", placeId: BigInt(2), note: "ISKCON Darshan" },
        { time: "12:00 PM", placeId: BigInt(4), note: "Peda & Kachori" },
      ],
    },
  ],

  listOpenComplaints: async () => [],

  listPlaces: async () => samplePlaces,

  listPlacesByCategory: async (category) =>
    samplePlaces.filter(
      (p) => p.category.toLowerCase() === category.toLowerCase()
    ),

  listTips: async () => sampleTips,

  listTipsByCategory: async (category) =>
    sampleTips.filter((t) => t.category === category),

  listUsers: async () => [sampleUser],

  listVerifiedTips: async () => sampleTips.filter((t) => t.isVerified),

  registerUser: async (input) => ({
    ...sampleUser,
    name: input.name,
    role: input.role,
    languagePreference: input.languagePreference,
  }),

  sendMessage: async (input) => ({
    id: BigInt(99),
    threadId: input.threadId,
    senderId: BigInt(1),
    text: input.text,
    timestamp: NOW,
  }),

  updateBookingStatus: async (id, status) => ({
    id,
    helperId: BigInt(1),
    travelerId: BigInt(1),
    date: NOW,
    purpose: "Temple Visit",
    duration: "Half Day",
    meetingPoint: "ISKCON Gate",
    fee: BigInt(500),
    status,
  }),

  updateComplaintStatus: async (id, status) => ({
    id,
    reporterId: BigInt(1),
    targetType: "place",
    targetId: BigInt(1),
    reason: "Inaccurate info",
    status,
    timestamp: NOW,
  }),

  updateFareRule: async (id, input) => ({
    id,
    fromZone: input.fromZone ?? "Mathura Station",
    toZone: input.toZone ?? "Vrindavan",
    minFare: input.minFare ?? BigInt(30),
    maxFare: input.maxFare ?? BigInt(80),
    suggestedMode: input.suggestedMode ?? "E-Rickshaw",
    lastUpdated: NOW,
  }),

  updateHelperAvailability: async () => true,

  updateHelperProfile: async (id, input) => ({
    ...sampleHelpers[0],
    id,
    ...input,
  }),

  updatePlace: async (id, input) => ({
    ...samplePlaces[0],
    id,
    ...input,
  }),

  updateTrip: async (id, input) => ({
    id,
    userId: BigInt(1),
    name: input.name ?? "My Trip",
    places: input.places ?? [],
    itineraryBlocks: input.itineraryBlocks ?? [],
  }),

  updateUser: async (input) => ({
    ...sampleUser,
    ...input,
  }),

  updateVolunteerTripAccepting: async () => true,

  upsertTempleSchedule: async (templeId, input) => ({
    templeId,
    ...input,
  }),

  upvoteTip: async () => true,
  verifyContributor: async () => true,
  verifyHelper: async () => true,
  verifyPlace: async () => true,
  verifyTip: async () => true,
};
