import List "mo:core/List";
import Runtime "mo:core/Runtime";
import HelperTypes "../types/helpers";
import UserTypes "../types/users";
import Common "../types/common";
import HelperLib "../lib/helpers";

mixin (
  helperProfiles : List.List<HelperTypes.HelperProfile>,
  helperBookings : List.List<HelperTypes.HelperBooking>,
  volunteerTrips : List.List<HelperTypes.VolunteerTrip>,
  users : List.List<UserTypes.User>,
  nextHelperId : Common.Counter,
  nextBookingId : Common.Counter,
  nextVolunteerTripId : Common.Counter
) {
  // Helper Profiles
  public query func listHelpers(
    familyFriendly : ?Bool,
    womenSafe : ?Bool,
    seniorFriendly : ?Bool,
    language : ?Text
  ) : async [HelperTypes.HelperProfilePublic] {
    Runtime.trap("not implemented");
  };

  public query func getHelper(id : Common.HelperId) : async ?HelperTypes.HelperProfilePublic {
    Runtime.trap("not implemented");
  };

  public shared ({ caller }) func createHelperProfile(input : HelperTypes.CreateHelperProfileInput) : async HelperTypes.HelperProfilePublic {
    Runtime.trap("not implemented");
  };

  public shared ({ caller }) func updateHelperProfile(id : Common.HelperId, input : HelperTypes.UpdateHelperProfileInput) : async ?HelperTypes.HelperProfilePublic {
    Runtime.trap("not implemented");
  };

  public shared ({ caller }) func verifyHelper(id : Common.HelperId) : async Bool {
    Runtime.trap("not implemented");
  };

  public shared ({ caller }) func updateHelperAvailability(id : Common.HelperId, availability : Text) : async Bool {
    Runtime.trap("not implemented");
  };

  // Bookings
  public shared ({ caller }) func createBooking(input : HelperTypes.CreateBookingInput) : async HelperTypes.HelperBookingPublic {
    Runtime.trap("not implemented");
  };

  public query ({ caller }) func listMyBookings() : async [HelperTypes.HelperBookingPublic] {
    Runtime.trap("not implemented");
  };

  public query func listHelperBookings(helperId : Common.HelperId) : async [HelperTypes.HelperBookingPublic] {
    Runtime.trap("not implemented");
  };

  public shared ({ caller }) func updateBookingStatus(id : Common.BookingId, status : Common.BookingStatus) : async ?HelperTypes.HelperBookingPublic {
    Runtime.trap("not implemented");
  };

  // Volunteer Trips
  public query func listActiveVolunteerTrips() : async [HelperTypes.VolunteerTripPublic] {
    Runtime.trap("not implemented");
  };

  public shared ({ caller }) func createVolunteerTrip(input : HelperTypes.CreateVolunteerTripInput) : async HelperTypes.VolunteerTripPublic {
    Runtime.trap("not implemented");
  };

  public shared ({ caller }) func updateVolunteerTripAccepting(id : Common.VolunteerTripId, accepting : Bool) : async Bool {
    Runtime.trap("not implemented");
  };
};
