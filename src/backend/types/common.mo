module {
  // Mutable counter wrapper for passing by reference to mixins
  public type Counter = { var value : Nat };
  public func newCounter(start : Nat) : Counter { { var value = start } };

  public type UserId = Nat;
  public type PlaceId = Nat;
  public type DestinationId = Nat;
  public type HelperId = Nat;
  public type TipId = Nat;
  public type FareRuleId = Nat;
  public type BookingId = Nat;
  public type TripId = Nat;
  public type ThreadId = Nat;
  public type MessageId = Nat;
  public type AlertId = Nat;
  public type VolunteerTripId = Nat;
  public type ContributorId = Nat;
  public type ComplaintId = Nat;
  public type Timestamp = Int;

  public type UserRole = {
    #tourist;
    #pilgrim;
    #family;
    #contributor;
    #volunteer;
    #companion;
    #admin;
  };

  public type Language = {
    #english;
    #hindi;
  };

  public type CrowdLevel = {
    #low;
    #medium;
    #high;
  };

  public type BookingStatus = {
    #pending;
    #confirmed;
    #cancelled;
    #completed;
  };

  public type AlertType = {
    #crowd;
    #closure;
    #timing;
    #weather;
    #safety;
    #reminder;
    #volunteer;
  };

  public type AlertSeverity = {
    #critical;
    #warning;
    #info;
  };

  public type ComplaintStatus = {
    #open;
    #reviewing;
    #resolved;
  };

  public type TipCategory = {
    #food;
    #temple;
    #transport;
    #safety;
    #hiddenGem;
    #general;
  };

  public type Coords = {
    lat : Float;
    lng : Float;
  };
};
