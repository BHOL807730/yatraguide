import List "mo:core/List";
import Runtime "mo:core/Runtime";
import TripTypes "../types/trips";
import UserTypes "../types/users";
import Common "../types/common";
import TripLib "../lib/trips";

mixin (
  savedTrips : List.List<TripTypes.SavedTrip>,
  alerts : List.List<TripTypes.Alert>,
  users : List.List<UserTypes.User>,
  nextTripId : Common.Counter,
  nextAlertId : Common.Counter
) {
  // Saved Trips
  public shared ({ caller }) func createTrip(input : TripTypes.CreateTripInput) : async TripTypes.SavedTripPublic {
    Runtime.trap("not implemented");
  };

  public query ({ caller }) func listMyTrips() : async [TripTypes.SavedTripPublic] {
    Runtime.trap("not implemented");
  };

  public query func getTrip(id : Common.TripId) : async ?TripTypes.SavedTripPublic {
    Runtime.trap("not implemented");
  };

  public shared ({ caller }) func updateTrip(id : Common.TripId, input : TripTypes.UpdateTripInput) : async ?TripTypes.SavedTripPublic {
    Runtime.trap("not implemented");
  };

  public shared ({ caller }) func deleteTrip(id : Common.TripId) : async Bool {
    Runtime.trap("not implemented");
  };

  // Alerts
  public query func listActiveAlerts(destinationId : Common.DestinationId) : async [TripTypes.AlertPublic] {
    Runtime.trap("not implemented");
  };

  public query func listAllAlerts(destinationId : Common.DestinationId) : async [TripTypes.AlertPublic] {
    Runtime.trap("not implemented");
  };

  public shared ({ caller }) func createAlert(input : TripTypes.CreateAlertInput) : async TripTypes.AlertPublic {
    Runtime.trap("not implemented");
  };

  public shared ({ caller }) func deactivateAlert(id : Common.AlertId) : async Bool {
    Runtime.trap("not implemented");
  };
};
