// Re-export backend types and add frontend-only types
export type {
  PlacePublic as Place,
  TempleSchedulePublic as TempleSchedule,
  LocalTipPublic as LocalTip,
  FareRulePublic as FareRule,
  HelperProfilePublic as HelperProfile,
  HelperBookingPublic as HelperBooking,
  VolunteerTripPublic as VolunteerTrip,
  ChatThreadPublic as ChatThread,
  ChatMessagePublic as ChatMessage,
  AlertPublic as Alert,
  SavedTripPublic as SavedTrip,
  ContributorProfilePublic as ContributorProfile,
  UserPublic as User,
  DestinationPublic as Destination,
  ItineraryBlock,
  Coords,
} from "../backend";

export {
  CrowdLevel,
  TipCategory,
  AlertType,
  AlertSeverity,
  BookingStatus,
  UserRole,
  Language,
  ComplaintStatus,
} from "../backend";

// UI-only types
export type QuickAction = {
  id: string;
  label: string;
  labelHindi: string;
  icon: string;
  category: string;
};

export type SampleHelper = {
  id: bigint;
  name: string;
  photo: string;
  languages: string[];
  area: string;
  rating: number;
  badges: string[];
  isVerified: boolean;
  isPaid: boolean;
  isVolunteer: boolean;
  familyFriendly: boolean;
  womenSafe: boolean;
  seniorFriendly: boolean;
  services: string[];
  availability: string;
  areasCovered: string[];
  userId: bigint;
};

export type SamplePlace = {
  id: bigint;
  name: string;
  category: string;
  description: string;
  hours: string;
  bestTime: string;
  crowdLevel: "low" | "medium" | "high";
  fareHint: string;
  isVerified: boolean;
  destinationId: bigint;
  coords: { lat: number; lng: number };
  photos: string[];
  priceBand?: string;
  distance?: string;
};

export type SampleTip = {
  id: bigint;
  text: string;
  category: string;
  isVerified: boolean;
  timestamp: bigint;
  upvotes: bigint;
  authorId: bigint;
  placeId: bigint;
  authorName?: string;
};
