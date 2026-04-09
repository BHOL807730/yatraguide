import Common "common";

module {
  public type Destination = {
    id : Common.DestinationId;
    var name : Text;
    var description : Text;
    var city : Text;
  };

  public type DestinationPublic = {
    id : Common.DestinationId;
    name : Text;
    description : Text;
    city : Text;
  };

  public type Place = {
    id : Common.PlaceId;
    destinationId : Common.DestinationId;
    var name : Text;
    var category : Text;
    var description : Text;
    var hours : Text;
    var bestTime : Text;
    var crowdLevel : Common.CrowdLevel;
    var fareHint : Text;
    var coords : Common.Coords;
    var isVerified : Bool;
    var photos : [Text];
  };

  public type PlacePublic = {
    id : Common.PlaceId;
    destinationId : Common.DestinationId;
    name : Text;
    category : Text;
    description : Text;
    hours : Text;
    bestTime : Text;
    crowdLevel : Common.CrowdLevel;
    fareHint : Text;
    coords : Common.Coords;
    isVerified : Bool;
    photos : [Text];
  };

  public type CreatePlaceInput = {
    destinationId : Common.DestinationId;
    name : Text;
    category : Text;
    description : Text;
    hours : Text;
    bestTime : Text;
    crowdLevel : Common.CrowdLevel;
    fareHint : Text;
    coords : Common.Coords;
    photos : [Text];
  };

  public type UpdatePlaceInput = {
    name : ?Text;
    category : ?Text;
    description : ?Text;
    hours : ?Text;
    bestTime : ?Text;
    crowdLevel : ?Common.CrowdLevel;
    fareHint : ?Text;
    coords : ?Common.Coords;
    photos : ?[Text];
    isVerified : ?Bool;
  };

  public type TempleSchedule = {
    templeId : Common.PlaceId;
    var aartiTimes : [Text];
    var darshanTimes : [Text];
    var poojaSchedule : Text;
    var dresscode : Text;
    var footwearPolicy : Text;
    var phonePolicy : Text;
    var entryGates : [Text];
    var prasadamInfo : Text;
  };

  public type TempleSchedulePublic = {
    templeId : Common.PlaceId;
    aartiTimes : [Text];
    darshanTimes : [Text];
    poojaSchedule : Text;
    dresscode : Text;
    footwearPolicy : Text;
    phonePolicy : Text;
    entryGates : [Text];
    prasadamInfo : Text;
  };

  public type UpsertTempleScheduleInput = {
    aartiTimes : [Text];
    darshanTimes : [Text];
    poojaSchedule : Text;
    dresscode : Text;
    footwearPolicy : Text;
    phonePolicy : Text;
    entryGates : [Text];
    prasadamInfo : Text;
  };
};
