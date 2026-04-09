import List "mo:core/List";
import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import DestTypes "../types/destinations";
import Common "../types/common";
import DestLib "../lib/destinations";

mixin (
  destinations : List.List<DestTypes.Destination>,
  places : List.List<DestTypes.Place>,
  templeSchedules : Map.Map<Common.PlaceId, DestTypes.TempleSchedule>,
  nextDestId : Common.Counter,
  nextPlaceId : Common.Counter
) {
  // Destinations
  public query func listDestinations() : async [DestTypes.DestinationPublic] {
    Runtime.trap("not implemented");
  };

  public query func getDestination(id : Common.DestinationId) : async ?DestTypes.DestinationPublic {
    Runtime.trap("not implemented");
  };

  public shared ({ caller }) func createDestination(name : Text, description : Text, city : Text) : async DestTypes.DestinationPublic {
    Runtime.trap("not implemented");
  };

  // Places
  public query func listPlaces(destinationId : Common.DestinationId) : async [DestTypes.PlacePublic] {
    Runtime.trap("not implemented");
  };

  public query func listPlacesByCategory(category : Text) : async [DestTypes.PlacePublic] {
    Runtime.trap("not implemented");
  };

  public query func getPlace(id : Common.PlaceId) : async ?DestTypes.PlacePublic {
    Runtime.trap("not implemented");
  };

  public shared ({ caller }) func createPlace(input : DestTypes.CreatePlaceInput) : async DestTypes.PlacePublic {
    Runtime.trap("not implemented");
  };

  public shared ({ caller }) func updatePlace(id : Common.PlaceId, input : DestTypes.UpdatePlaceInput) : async ?DestTypes.PlacePublic {
    Runtime.trap("not implemented");
  };

  public shared ({ caller }) func verifyPlace(id : Common.PlaceId) : async Bool {
    Runtime.trap("not implemented");
  };

  // Temple Schedules
  public query func getTempleSchedule(templeId : Common.PlaceId) : async ?DestTypes.TempleSchedulePublic {
    Runtime.trap("not implemented");
  };

  public shared ({ caller }) func upsertTempleSchedule(templeId : Common.PlaceId, input : DestTypes.UpsertTempleScheduleInput) : async DestTypes.TempleSchedulePublic {
    Runtime.trap("not implemented");
  };
};
