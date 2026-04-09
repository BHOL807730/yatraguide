import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface VolunteerTripPublic {
    id: VolunteerTripId;
    plannedTime: Timestamp;
    destination: string;
    familyFriendly: boolean;
    acceptingRequests: boolean;
    womenSafe: boolean;
    volunteerId: UserId;
    purpose: string;
    seniorFriendly: boolean;
}
export interface UserPublic {
    id: UserId;
    languagePreference: Language;
    principal: Principal;
    name: string;
    createdAt: Timestamp;
    role: UserRole;
    isActive: boolean;
}
export interface UpsertTempleScheduleInput {
    poojaSchedule: string;
    phonePolicy: string;
    prasadamInfo: string;
    entryGates: Array<string>;
    darshanTimes: Array<string>;
    footwearPolicy: string;
    aartiTimes: Array<string>;
    dresscode: string;
}
export interface CreateHelperProfileInput {
    familyFriendly: boolean;
    areasCovered: Array<string>;
    languages: Array<string>;
    isPaid: boolean;
    womenSafe: boolean;
    availability: string;
    isVolunteer: boolean;
    services: Array<string>;
    seniorFriendly: boolean;
}
export interface DestinationPublic {
    id: DestinationId;
    city: string;
    name: string;
    description: string;
}
export interface HelperBookingPublic {
    id: BookingId;
    fee: bigint;
    status: BookingStatus;
    duration: string;
    meetingPoint: string;
    date: Timestamp;
    helperId: HelperId;
    travelerId: UserId;
    purpose: string;
}
export type TipId = bigint;
export interface UpdateFareRuleInput {
    minFare?: bigint;
    suggestedMode?: string;
    toZone?: string;
    fromZone?: string;
    maxFare?: bigint;
}
export interface SendMessageInput {
    text: string;
    threadId: ThreadId;
}
export interface AlertPublic {
    id: AlertId;
    alertType: AlertType;
    destinationId: DestinationId;
    isActive: boolean;
    message: string;
    timestamp: Timestamp;
    severity: AlertSeverity;
}
export interface CreateFareRuleInput {
    minFare: bigint;
    suggestedMode: string;
    toZone: string;
    fromZone: string;
    maxFare: bigint;
}
export interface UpdateTripInput {
    places?: Array<PlaceId>;
    name?: string;
    itineraryBlocks?: Array<ItineraryBlock>;
}
export type FareRuleId = bigint;
export type DestinationId = bigint;
export interface ComplaintReportPublic {
    id: ComplaintId;
    status: ComplaintStatus;
    reporterId: UserId;
    timestamp: Timestamp;
    targetType: string;
    targetId: bigint;
    reason: string;
}
export type UserId = bigint;
export interface FareRulePublic {
    id: FareRuleId;
    minFare: bigint;
    lastUpdated: Timestamp;
    suggestedMode: string;
    toZone: string;
    fromZone: string;
    maxFare: bigint;
}
export interface CreateTripInput {
    places: Array<PlaceId>;
    name: string;
    itineraryBlocks: Array<ItineraryBlock>;
}
export type MessageId = bigint;
export type TripId = bigint;
export type VolunteerTripId = bigint;
export interface LocalTipPublic {
    id: TipId;
    upvotes: bigint;
    authorId: UserId;
    text: string;
    placeId: PlaceId;
    isVerified: boolean;
    timestamp: Timestamp;
    category: TipCategory;
}
export interface CreateComplaintInput {
    targetType: string;
    targetId: bigint;
    reason: string;
}
export interface UpdateHelperProfileInput {
    familyFriendly?: boolean;
    areasCovered?: Array<string>;
    languages?: Array<string>;
    isPaid?: boolean;
    womenSafe?: boolean;
    availability?: string;
    isVolunteer?: boolean;
    services?: Array<string>;
    seniorFriendly?: boolean;
}
export interface CreateTipInput {
    text: string;
    placeId: PlaceId;
    category: TipCategory;
}
export interface CreateVolunteerTripInput {
    plannedTime: Timestamp;
    destination: string;
    familyFriendly: boolean;
    womenSafe: boolean;
    purpose: string;
    seniorFriendly: boolean;
}
export type Timestamp = bigint;
export type HelperId = bigint;
export interface CreateBookingInput {
    fee: bigint;
    duration: string;
    meetingPoint: string;
    date: Timestamp;
    helperId: HelperId;
    purpose: string;
}
export interface PlacePublic {
    id: PlaceId;
    hours: string;
    destinationId: DestinationId;
    name: string;
    bestTime: string;
    description: string;
    crowdLevel: CrowdLevel;
    fareHint: string;
    isVerified: boolean;
    category: string;
    coords: Coords;
    photos: Array<string>;
}
export interface CreateThreadInput {
    placeContext?: PlaceId;
    otherUserId: UserId;
}
export interface UpdatePlaceInput {
    hours?: string;
    name?: string;
    bestTime?: string;
    description?: string;
    crowdLevel?: CrowdLevel;
    fareHint?: string;
    isVerified?: boolean;
    category?: string;
    coords?: Coords;
    photos?: Array<string>;
}
export interface CreateAlertInput {
    alertType: AlertType;
    destinationId: DestinationId;
    message: string;
    severity: AlertSeverity;
}
export interface ChatThreadPublic {
    id: ThreadId;
    placeContext?: PlaceId;
    lastMessage: string;
    timestamp: Timestamp;
    participantIds: Array<UserId>;
}
export interface ChatMessagePublic {
    id: MessageId;
    text: string;
    timestamp: Timestamp;
    threadId: ThreadId;
    senderId: UserId;
}
export type ContributorId = bigint;
export type BookingId = bigint;
export interface UpdateUserInput {
    languagePreference?: Language;
    name?: string;
    role?: UserRole;
}
export type AlertId = bigint;
export interface CreateUserInput {
    languagePreference: Language;
    name: string;
    role: UserRole;
}
export interface CreatePlaceInput {
    hours: string;
    destinationId: DestinationId;
    name: string;
    bestTime: string;
    description: string;
    crowdLevel: CrowdLevel;
    fareHint: string;
    category: string;
    coords: Coords;
    photos: Array<string>;
}
export type ThreadId = bigint;
export interface TempleSchedulePublic {
    poojaSchedule: string;
    phonePolicy: string;
    prasadamInfo: string;
    entryGates: Array<string>;
    darshanTimes: Array<string>;
    templeId: PlaceId;
    footwearPolicy: string;
    aartiTimes: Array<string>;
    dresscode: string;
}
export interface SavedTripPublic {
    id: TripId;
    places: Array<PlaceId>;
    userId: UserId;
    name: string;
    itineraryBlocks: Array<ItineraryBlock>;
}
export interface Coords {
    lat: number;
    lng: number;
}
export type ComplaintId = bigint;
export interface ItineraryBlock {
    note: string;
    time: string;
    placeId: PlaceId;
}
export interface ContributorProfilePublic {
    id: ContributorId;
    userId: UserId;
    trustScore: bigint;
    contributionCount: bigint;
    verifiedBadge: boolean;
}
export type PlaceId = bigint;
export interface HelperProfilePublic {
    id: HelperId;
    familyFriendly: boolean;
    areasCovered: Array<string>;
    userId: UserId;
    languages: Array<string>;
    isPaid: boolean;
    womenSafe: boolean;
    availability: string;
    isVerified: boolean;
    rating: number;
    isVolunteer: boolean;
    services: Array<string>;
    seniorFriendly: boolean;
}
export enum AlertSeverity {
    warning = "warning",
    info = "info",
    critical = "critical"
}
export enum AlertType {
    safety = "safety",
    timing = "timing",
    reminder = "reminder",
    crowd = "crowd",
    closure = "closure",
    weather = "weather",
    volunteer = "volunteer"
}
export enum BookingStatus {
    cancelled = "cancelled",
    pending = "pending",
    completed = "completed",
    confirmed = "confirmed"
}
export enum ComplaintStatus {
    resolved = "resolved",
    reviewing = "reviewing",
    open = "open"
}
export enum CrowdLevel {
    low = "low",
    high = "high",
    medium = "medium"
}
export enum Language {
    hindi = "hindi",
    english = "english"
}
export enum TipCategory {
    safety = "safety",
    food = "food",
    transport = "transport",
    general = "general",
    temple = "temple",
    hiddenGem = "hiddenGem"
}
export enum UserRole {
    admin = "admin",
    pilgrim = "pilgrim",
    tourist = "tourist",
    family = "family",
    volunteer = "volunteer",
    companion = "companion",
    contributor = "contributor"
}
export interface backendInterface {
    becomeContributor(): Promise<ContributorProfilePublic>;
    createAlert(input: CreateAlertInput): Promise<AlertPublic>;
    createBooking(input: CreateBookingInput): Promise<HelperBookingPublic>;
    createChatThread(input: CreateThreadInput): Promise<ChatThreadPublic>;
    createComplaint(input: CreateComplaintInput): Promise<ComplaintReportPublic>;
    createDestination(name: string, description: string, city: string): Promise<DestinationPublic>;
    createFareRule(input: CreateFareRuleInput): Promise<FareRulePublic>;
    createHelperProfile(input: CreateHelperProfileInput): Promise<HelperProfilePublic>;
    createPlace(input: CreatePlaceInput): Promise<PlacePublic>;
    createTip(input: CreateTipInput): Promise<LocalTipPublic>;
    createTrip(input: CreateTripInput): Promise<SavedTripPublic>;
    createVolunteerTrip(input: CreateVolunteerTripInput): Promise<VolunteerTripPublic>;
    deactivateAlert(id: AlertId): Promise<boolean>;
    deleteFareRule(id: FareRuleId): Promise<boolean>;
    deleteTrip(id: TripId): Promise<boolean>;
    getContributorProfile(userId: UserId): Promise<ContributorProfilePublic | null>;
    getDestination(id: DestinationId): Promise<DestinationPublic | null>;
    getHelper(id: HelperId): Promise<HelperProfilePublic | null>;
    getMyProfile(): Promise<UserPublic | null>;
    getPlace(id: PlaceId): Promise<PlacePublic | null>;
    getTempleSchedule(templeId: PlaceId): Promise<TempleSchedulePublic | null>;
    getThread(id: ThreadId): Promise<ChatThreadPublic | null>;
    getTrip(id: TripId): Promise<SavedTripPublic | null>;
    getUser(id: UserId): Promise<UserPublic | null>;
    listActiveAlerts(destinationId: DestinationId): Promise<Array<AlertPublic>>;
    listActiveVolunteerTrips(): Promise<Array<VolunteerTripPublic>>;
    listAllAlerts(destinationId: DestinationId): Promise<Array<AlertPublic>>;
    listAllFareRules(): Promise<Array<FareRulePublic>>;
    listDestinations(): Promise<Array<DestinationPublic>>;
    listFareRules(fromZone: string, toZone: string): Promise<Array<FareRulePublic>>;
    listHelperBookings(helperId: HelperId): Promise<Array<HelperBookingPublic>>;
    listHelpers(familyFriendly: boolean | null, womenSafe: boolean | null, seniorFriendly: boolean | null, language: string | null): Promise<Array<HelperProfilePublic>>;
    listMessages(threadId: ThreadId): Promise<Array<ChatMessagePublic>>;
    listMyBookings(): Promise<Array<HelperBookingPublic>>;
    listMyThreads(): Promise<Array<ChatThreadPublic>>;
    listMyTrips(): Promise<Array<SavedTripPublic>>;
    listOpenComplaints(): Promise<Array<ComplaintReportPublic>>;
    listPlaces(destinationId: DestinationId): Promise<Array<PlacePublic>>;
    listPlacesByCategory(category: string): Promise<Array<PlacePublic>>;
    listTips(placeId: PlaceId): Promise<Array<LocalTipPublic>>;
    listTipsByCategory(category: TipCategory): Promise<Array<LocalTipPublic>>;
    listUsers(): Promise<Array<UserPublic>>;
    listVerifiedTips(): Promise<Array<LocalTipPublic>>;
    registerUser(input: CreateUserInput): Promise<UserPublic>;
    sendMessage(input: SendMessageInput): Promise<ChatMessagePublic>;
    updateBookingStatus(id: BookingId, status: BookingStatus): Promise<HelperBookingPublic | null>;
    updateComplaintStatus(id: ComplaintId, status: ComplaintStatus): Promise<ComplaintReportPublic | null>;
    updateFareRule(id: FareRuleId, input: UpdateFareRuleInput): Promise<FareRulePublic | null>;
    updateHelperAvailability(id: HelperId, availability: string): Promise<boolean>;
    updateHelperProfile(id: HelperId, input: UpdateHelperProfileInput): Promise<HelperProfilePublic | null>;
    updatePlace(id: PlaceId, input: UpdatePlaceInput): Promise<PlacePublic | null>;
    updateTrip(id: TripId, input: UpdateTripInput): Promise<SavedTripPublic | null>;
    updateUser(input: UpdateUserInput): Promise<UserPublic>;
    updateVolunteerTripAccepting(id: VolunteerTripId, accepting: boolean): Promise<boolean>;
    upsertTempleSchedule(templeId: PlaceId, input: UpsertTempleScheduleInput): Promise<TempleSchedulePublic>;
    upvoteTip(id: TipId): Promise<boolean>;
    verifyContributor(userId: UserId): Promise<boolean>;
    verifyHelper(id: HelperId): Promise<boolean>;
    verifyPlace(id: PlaceId): Promise<boolean>;
    verifyTip(id: TipId): Promise<boolean>;
}
