import Common "common";

module {
  public type ItineraryBlock = {
    time : Text;
    placeId : Common.PlaceId;
    note : Text;
  };

  public type SavedTrip = {
    id : Common.TripId;
    userId : Common.UserId;
    var name : Text;
    var places : [Common.PlaceId];
    var itineraryBlocks : [ItineraryBlock];
  };

  public type SavedTripPublic = {
    id : Common.TripId;
    userId : Common.UserId;
    name : Text;
    places : [Common.PlaceId];
    itineraryBlocks : [ItineraryBlock];
  };

  public type CreateTripInput = {
    name : Text;
    places : [Common.PlaceId];
    itineraryBlocks : [ItineraryBlock];
  };

  public type UpdateTripInput = {
    name : ?Text;
    places : ?[Common.PlaceId];
    itineraryBlocks : ?[ItineraryBlock];
  };

  public type Alert = {
    id : Common.AlertId;
    destinationId : Common.DestinationId;
    var alertType : Common.AlertType;
    var message : Text;
    var severity : Common.AlertSeverity;
    timestamp : Common.Timestamp;
    var isActive : Bool;
  };

  public type AlertPublic = {
    id : Common.AlertId;
    destinationId : Common.DestinationId;
    alertType : Common.AlertType;
    message : Text;
    severity : Common.AlertSeverity;
    timestamp : Common.Timestamp;
    isActive : Bool;
  };

  public type CreateAlertInput = {
    destinationId : Common.DestinationId;
    alertType : Common.AlertType;
    message : Text;
    severity : Common.AlertSeverity;
  };
};
