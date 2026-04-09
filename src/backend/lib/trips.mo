import List "mo:core/List";
import Runtime "mo:core/Runtime";
import Types "../types/trips";
import Common "../types/common";

module {
  public func tripToPublic(t : Types.SavedTrip) : Types.SavedTripPublic {
    Runtime.trap("not implemented");
  };

  public func newTrip(id : Common.TripId, userId : Common.UserId, input : Types.CreateTripInput) : Types.SavedTrip {
    Runtime.trap("not implemented");
  };

  public func updateTrip(trip : Types.SavedTrip, input : Types.UpdateTripInput) {
    Runtime.trap("not implemented");
  };

  public func getTripsByUser(trips : List.List<Types.SavedTrip>, userId : Common.UserId) : [Types.SavedTripPublic] {
    Runtime.trap("not implemented");
  };

  public func alertToPublic(a : Types.Alert) : Types.AlertPublic {
    Runtime.trap("not implemented");
  };

  public func newAlert(id : Common.AlertId, input : Types.CreateAlertInput) : Types.Alert {
    Runtime.trap("not implemented");
  };

  public func getActiveAlerts(alerts : List.List<Types.Alert>, destinationId : Common.DestinationId) : [Types.AlertPublic] {
    Runtime.trap("not implemented");
  };

  public func deactivateAlert(alerts : List.List<Types.Alert>, id : Common.AlertId) {
    Runtime.trap("not implemented");
  };
};
