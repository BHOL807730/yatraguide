import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createActor } from "../backend";
import type {
  AlertPublic,
  BookingStatus,
  ChatMessagePublic,
  ChatThreadPublic,
  CreateAlertInput,
  CreateBookingInput,
  CreateTipInput,
  CreateTripInput,
  CreateVolunteerTripInput,
  DestinationPublic,
  FareRulePublic,
  HelperBookingPublic,
  HelperProfilePublic,
  LocalTipPublic,
  PlacePublic,
  SavedTripPublic,
  SendMessageInput,
  TipCategory,
  UpdateTripInput,
  UserPublic,
  VolunteerTripPublic,
} from "../backend";

const useBackendActor = () => useActor(createActor);

// ─── Destination ────────────────────────────────────────────────────────────
export function useDestinations() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<DestinationPublic[]>({
    queryKey: ["destinations"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listDestinations();
    },
    enabled: !!actor && !isFetching,
  });
}

// ─── Places ─────────────────────────────────────────────────────────────────
export function usePlaces(destinationId: bigint) {
  const { actor, isFetching } = useBackendActor();
  return useQuery<PlacePublic[]>({
    queryKey: ["places", String(destinationId)],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listPlaces(destinationId);
    },
    enabled: !!actor && !isFetching,
  });
}

export function usePlacesByCategory(category: string) {
  const { actor, isFetching } = useBackendActor();
  return useQuery<PlacePublic[]>({
    queryKey: ["places", "category", category],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listPlacesByCategory(category);
    },
    enabled: !!actor && !isFetching && !!category,
  });
}

export function usePlace(id: bigint) {
  const { actor, isFetching } = useBackendActor();
  return useQuery<PlacePublic | null>({
    queryKey: ["place", String(id)],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getPlace(id);
    },
    enabled: !!actor && !isFetching,
  });
}

// ─── Tips ────────────────────────────────────────────────────────────────────
export function useTips(placeId: bigint) {
  const { actor, isFetching } = useBackendActor();
  return useQuery<LocalTipPublic[]>({
    queryKey: ["tips", String(placeId)],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listTips(placeId);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useVerifiedTips() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<LocalTipPublic[]>({
    queryKey: ["tips", "verified"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listVerifiedTips();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useTipsByCategory(category: TipCategory) {
  const { actor, isFetching } = useBackendActor();
  return useQuery<LocalTipPublic[]>({
    queryKey: ["tips", "category", String(category)],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listTipsByCategory(category);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCreateTip() {
  const { actor } = useBackendActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (input: CreateTipInput) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.createTip(input);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tips"] });
    },
  });
}

// ─── Fare Rules ──────────────────────────────────────────────────────────────
export function useFareRules(fromZone: string, toZone: string) {
  const { actor, isFetching } = useBackendActor();
  return useQuery<FareRulePublic[]>({
    queryKey: ["fareRules", fromZone, toZone],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listFareRules(fromZone, toZone);
    },
    enabled: !!actor && !isFetching && !!fromZone && !!toZone,
  });
}

export function useAllFareRules() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<FareRulePublic[]>({
    queryKey: ["fareRules", "all"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listAllFareRules();
    },
    enabled: !!actor && !isFetching,
  });
}

// ─── Helpers ─────────────────────────────────────────────────────────────────
export function useHelpers(
  familyFriendly: boolean | null = null,
  womenSafe: boolean | null = null,
  seniorFriendly: boolean | null = null,
  language: string | null = null,
) {
  const { actor, isFetching } = useBackendActor();
  return useQuery<HelperProfilePublic[]>({
    queryKey: ["helpers", familyFriendly, womenSafe, seniorFriendly, language],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listHelpers(
        familyFriendly,
        womenSafe,
        seniorFriendly,
        language,
      );
    },
    enabled: !!actor && !isFetching,
  });
}

export function useHelper(id: bigint) {
  const { actor, isFetching } = useBackendActor();
  return useQuery<HelperProfilePublic | null>({
    queryKey: ["helper", String(id)],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getHelper(id);
    },
    enabled: !!actor && !isFetching,
  });
}

// ─── Bookings ─────────────────────────────────────────────────────────────────
export function useMyBookings() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<HelperBookingPublic[]>({
    queryKey: ["bookings", "mine"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listMyBookings();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCreateBooking() {
  const { actor } = useBackendActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (input: CreateBookingInput) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.createBooking(input);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["bookings"] });
    },
  });
}

export function useUpdateBookingStatus() {
  const { actor } = useBackendActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      id,
      status,
    }: { id: bigint; status: BookingStatus }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.updateBookingStatus(id, status);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["bookings"] });
    },
  });
}

// ─── Volunteer Trips ─────────────────────────────────────────────────────────
export function useActiveVolunteerTrips() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<VolunteerTripPublic[]>({
    queryKey: ["volunteerTrips", "active"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listActiveVolunteerTrips();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCreateVolunteerTrip() {
  const { actor } = useBackendActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (input: CreateVolunteerTripInput) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.createVolunteerTrip(input);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["volunteerTrips"] });
    },
  });
}

// ─── Chat ────────────────────────────────────────────────────────────────────
export function useMyThreads() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<ChatThreadPublic[]>({
    queryKey: ["threads", "mine"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listMyThreads();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useMessages(threadId: bigint) {
  const { actor, isFetching } = useBackendActor();
  return useQuery<ChatMessagePublic[]>({
    queryKey: ["messages", String(threadId)],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listMessages(threadId);
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 3000,
  });
}

export function useSendMessage() {
  const { actor } = useBackendActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (input: SendMessageInput) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.sendMessage(input);
    },
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["messages", String(variables.threadId)],
      });
    },
  });
}

// ─── Trips (Planner) ─────────────────────────────────────────────────────────
export function useMyTrips() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<SavedTripPublic[]>({
    queryKey: ["trips", "mine"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listMyTrips();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCreateTrip() {
  const { actor } = useBackendActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (input: CreateTripInput) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.createTrip(input);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["trips"] });
    },
  });
}

export function useUpdateTrip() {
  const { actor } = useBackendActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      id,
      input,
    }: { id: bigint; input: UpdateTripInput }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.updateTrip(id, input);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["trips"] });
    },
  });
}

// ─── Alerts ──────────────────────────────────────────────────────────────────
export function useActiveAlerts(destinationId: bigint) {
  const { actor, isFetching } = useBackendActor();
  return useQuery<AlertPublic[]>({
    queryKey: ["alerts", "active", String(destinationId)],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listActiveAlerts(destinationId);
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 60000,
  });
}

export function useCreateAlert() {
  const { actor } = useBackendActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (input: CreateAlertInput) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.createAlert(input);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["alerts"] });
    },
  });
}

// ─── My Profile ──────────────────────────────────────────────────────────────
export function useMyProfile() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<UserPublic | null>({
    queryKey: ["profile", "me"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getMyProfile();
    },
    enabled: !!actor && !isFetching,
  });
}
