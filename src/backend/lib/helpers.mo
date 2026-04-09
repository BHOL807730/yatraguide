import List "mo:core/List";
import Runtime "mo:core/Runtime";
import Types "../types/helpers";
import Common "../types/common";

module {
  public func helperToPublic(h : Types.HelperProfile) : Types.HelperProfilePublic {
    Runtime.trap("not implemented");
  };

  public func newHelper(id : Common.HelperId, userId : Common.UserId, input : Types.CreateHelperProfileInput) : Types.HelperProfile {
    Runtime.trap("not implemented");
  };

  public func updateHelper(helper : Types.HelperProfile, input : Types.UpdateHelperProfileInput) {
    Runtime.trap("not implemented");
  };

  public func filterHelpers(
    helpers : List.List<Types.HelperProfile>,
    familyFriendly : ?Bool,
    womenSafe : ?Bool,
    seniorFriendly : ?Bool,
    language : ?Text
  ) : [Types.HelperProfilePublic] {
    Runtime.trap("not implemented");
  };

  public func bookingToPublic(b : Types.HelperBooking) : Types.HelperBookingPublic {
    Runtime.trap("not implemented");
  };

  public func newBooking(id : Common.BookingId, travelerId : Common.UserId, input : Types.CreateBookingInput) : Types.HelperBooking {
    Runtime.trap("not implemented");
  };

  public func updateBookingStatus(bookings : List.List<Types.HelperBooking>, id : Common.BookingId, status : Common.BookingStatus) {
    Runtime.trap("not implemented");
  };

  public func getBookingsByHelper(bookings : List.List<Types.HelperBooking>, helperId : Common.HelperId) : [Types.HelperBookingPublic] {
    Runtime.trap("not implemented");
  };

  public func getBookingsByTraveler(bookings : List.List<Types.HelperBooking>, travelerId : Common.UserId) : [Types.HelperBookingPublic] {
    Runtime.trap("not implemented");
  };

  public func volunteerTripToPublic(v : Types.VolunteerTrip) : Types.VolunteerTripPublic {
    Runtime.trap("not implemented");
  };

  public func newVolunteerTrip(id : Common.VolunteerTripId, volunteerId : Common.UserId, input : Types.CreateVolunteerTripInput) : Types.VolunteerTrip {
    Runtime.trap("not implemented");
  };

  public func getActiveVolunteerTrips(trips : List.List<Types.VolunteerTrip>) : [Types.VolunteerTripPublic] {
    Runtime.trap("not implemented");
  };
};
