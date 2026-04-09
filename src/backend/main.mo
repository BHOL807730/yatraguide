import List "mo:core/List";
import Map "mo:core/Map";

import UserTypes "types/users";
import DestTypes "types/destinations";
import TipTypes "types/tips";
import HelperTypes "types/helpers";
import ChatTypes "types/chat";
import TripTypes "types/trips";
import ContribTypes "types/contributors";
import Common "types/common";

import UsersMixin "mixins/users-api";
import DestMixin "mixins/destinations-api";
import TipsMixin "mixins/tips-api";
import HelpersMixin "mixins/helpers-api";
import ChatMixin "mixins/chat-api";
import TripsMixin "mixins/trips-api";
import ContribMixin "mixins/contributors-api";

actor {
  // --- Users ---
  let users = List.empty<UserTypes.User>();
  let userIdCounter = Common.newCounter(1);

  // --- Destinations & Places ---
  let destinations = List.empty<DestTypes.Destination>();
  let places = List.empty<DestTypes.Place>();
  let templeSchedules = Map.empty<Common.PlaceId, DestTypes.TempleSchedule>();
  let destIdCounter = Common.newCounter(1);
  let placeIdCounter = Common.newCounter(1);

  // --- Tips & Fare Rules ---
  let tips = List.empty<TipTypes.LocalTip>();
  let fareRules = List.empty<TipTypes.FareRule>();
  let tipIdCounter = Common.newCounter(1);
  let fareRuleIdCounter = Common.newCounter(1);

  // --- Helpers, Bookings, Volunteer Trips ---
  let helperProfiles = List.empty<HelperTypes.HelperProfile>();
  let helperBookings = List.empty<HelperTypes.HelperBooking>();
  let volunteerTrips = List.empty<HelperTypes.VolunteerTrip>();
  let helperIdCounter = Common.newCounter(1);
  let bookingIdCounter = Common.newCounter(1);
  let volunteerTripIdCounter = Common.newCounter(1);

  // --- Chat ---
  let chatThreads = List.empty<ChatTypes.ChatThread>();
  let chatMessages = List.empty<ChatTypes.ChatMessage>();
  let threadIdCounter = Common.newCounter(1);
  let messageIdCounter = Common.newCounter(1);

  // --- Trips & Alerts ---
  let savedTrips = List.empty<TripTypes.SavedTrip>();
  let alerts = List.empty<TripTypes.Alert>();
  let tripIdCounter = Common.newCounter(1);
  let alertIdCounter = Common.newCounter(1);

  // --- Contributors & Complaints ---
  let contributorProfiles = List.empty<ContribTypes.ContributorProfile>();
  let complaints = List.empty<ContribTypes.ComplaintReport>();
  let contributorIdCounter = Common.newCounter(1);
  let complaintIdCounter = Common.newCounter(1);

  // --- Mixin composition ---
  include UsersMixin(users, userIdCounter);
  include DestMixin(destinations, places, templeSchedules, destIdCounter, placeIdCounter);
  include TipsMixin(tips, fareRules, users, tipIdCounter, fareRuleIdCounter);
  include HelpersMixin(helperProfiles, helperBookings, volunteerTrips, users, helperIdCounter, bookingIdCounter, volunteerTripIdCounter);
  include ChatMixin(chatThreads, chatMessages, users, threadIdCounter, messageIdCounter);
  include TripsMixin(savedTrips, alerts, users, tripIdCounter, alertIdCounter);
  include ContribMixin(contributorProfiles, complaints, users, contributorIdCounter, complaintIdCounter);
};
