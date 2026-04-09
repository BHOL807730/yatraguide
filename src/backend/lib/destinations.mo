import List "mo:core/List";
import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import Types "../types/destinations";
import Common "../types/common";

module {
  public func destinationToPublic(d : Types.Destination) : Types.DestinationPublic {
    Runtime.trap("not implemented");
  };

  public func newDestination(id : Common.DestinationId, name : Text, description : Text, city : Text) : Types.Destination {
    Runtime.trap("not implemented");
  };

  public func placeToPublic(p : Types.Place) : Types.PlacePublic {
    Runtime.trap("not implemented");
  };

  public func newPlace(id : Common.PlaceId, input : Types.CreatePlaceInput) : Types.Place {
    Runtime.trap("not implemented");
  };

  public func updatePlace(place : Types.Place, input : Types.UpdatePlaceInput) {
    Runtime.trap("not implemented");
  };

  public func getPlaceById(places : List.List<Types.Place>, id : Common.PlaceId) : ?Types.Place {
    Runtime.trap("not implemented");
  };

  public func getPlacesByDestination(places : List.List<Types.Place>, destinationId : Common.DestinationId) : [Types.PlacePublic] {
    Runtime.trap("not implemented");
  };

  public func getPlacesByCategory(places : List.List<Types.Place>, category : Text) : [Types.PlacePublic] {
    Runtime.trap("not implemented");
  };

  public func templeScheduleToPublic(ts : Types.TempleSchedule) : Types.TempleSchedulePublic {
    Runtime.trap("not implemented");
  };

  public func newTempleSchedule(templeId : Common.PlaceId, input : Types.UpsertTempleScheduleInput) : Types.TempleSchedule {
    Runtime.trap("not implemented");
  };

  public func updateTempleSchedule(schedule : Types.TempleSchedule, input : Types.UpsertTempleScheduleInput) {
    Runtime.trap("not implemented");
  };
};
