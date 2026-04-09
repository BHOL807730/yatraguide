import Common "common";

module {
  public type LocalTip = {
    id : Common.TipId;
    placeId : Common.PlaceId;
    authorId : Common.UserId;
    var text : Text;
    var category : Common.TipCategory;
    var isVerified : Bool;
    timestamp : Common.Timestamp;
    var upvotes : Nat;
  };

  public type LocalTipPublic = {
    id : Common.TipId;
    placeId : Common.PlaceId;
    authorId : Common.UserId;
    text : Text;
    category : Common.TipCategory;
    isVerified : Bool;
    timestamp : Common.Timestamp;
    upvotes : Nat;
  };

  public type CreateTipInput = {
    placeId : Common.PlaceId;
    text : Text;
    category : Common.TipCategory;
  };

  public type FareRule = {
    id : Common.FareRuleId;
    var fromZone : Text;
    var toZone : Text;
    var minFare : Nat;
    var maxFare : Nat;
    var suggestedMode : Text;
    var lastUpdated : Common.Timestamp;
  };

  public type FareRulePublic = {
    id : Common.FareRuleId;
    fromZone : Text;
    toZone : Text;
    minFare : Nat;
    maxFare : Nat;
    suggestedMode : Text;
    lastUpdated : Common.Timestamp;
  };

  public type CreateFareRuleInput = {
    fromZone : Text;
    toZone : Text;
    minFare : Nat;
    maxFare : Nat;
    suggestedMode : Text;
  };

  public type UpdateFareRuleInput = {
    fromZone : ?Text;
    toZone : ?Text;
    minFare : ?Nat;
    maxFare : ?Nat;
    suggestedMode : ?Text;
  };
};
