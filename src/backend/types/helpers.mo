import Common "common";

module {
  public type HelperProfile = {
    id : Common.HelperId;
    userId : Common.UserId;
    var languages : [Text];
    var areasCovered : [Text];
    var services : [Text];
    var isPaid : Bool;
    var isVolunteer : Bool;
    var isVerified : Bool;
    var rating : Float;
    var familyFriendly : Bool;
    var seniorFriendly : Bool;
    var womenSafe : Bool;
    var availability : Text;
  };

  public type HelperProfilePublic = {
    id : Common.HelperId;
    userId : Common.UserId;
    languages : [Text];
    areasCovered : [Text];
    services : [Text];
    isPaid : Bool;
    isVolunteer : Bool;
    isVerified : Bool;
    rating : Float;
    familyFriendly : Bool;
    seniorFriendly : Bool;
    womenSafe : Bool;
    availability : Text;
  };

  public type CreateHelperProfileInput = {
    languages : [Text];
    areasCovered : [Text];
    services : [Text];
    isPaid : Bool;
    isVolunteer : Bool;
    familyFriendly : Bool;
    seniorFriendly : Bool;
    womenSafe : Bool;
    availability : Text;
  };

  public type UpdateHelperProfileInput = {
    languages : ?[Text];
    areasCovered : ?[Text];
    services : ?[Text];
    isPaid : ?Bool;
    isVolunteer : ?Bool;
    familyFriendly : ?Bool;
    seniorFriendly : ?Bool;
    womenSafe : ?Bool;
    availability : ?Text;
  };

  public type HelperBooking = {
    id : Common.BookingId;
    helperId : Common.HelperId;
    travelerId : Common.UserId;
    var date : Common.Timestamp;
    var purpose : Text;
    var duration : Text;
    var meetingPoint : Text;
    var status : Common.BookingStatus;
    var fee : Nat;
  };

  public type HelperBookingPublic = {
    id : Common.BookingId;
    helperId : Common.HelperId;
    travelerId : Common.UserId;
    date : Common.Timestamp;
    purpose : Text;
    duration : Text;
    meetingPoint : Text;
    status : Common.BookingStatus;
    fee : Nat;
  };

  public type CreateBookingInput = {
    helperId : Common.HelperId;
    date : Common.Timestamp;
    purpose : Text;
    duration : Text;
    meetingPoint : Text;
    fee : Nat;
  };

  public type VolunteerTrip = {
    id : Common.VolunteerTripId;
    volunteerId : Common.UserId;
    var destination : Text;
    var plannedTime : Common.Timestamp;
    var purpose : Text;
    var acceptingRequests : Bool;
    var familyFriendly : Bool;
    var seniorFriendly : Bool;
    var womenSafe : Bool;
  };

  public type VolunteerTripPublic = {
    id : Common.VolunteerTripId;
    volunteerId : Common.UserId;
    destination : Text;
    plannedTime : Common.Timestamp;
    purpose : Text;
    acceptingRequests : Bool;
    familyFriendly : Bool;
    seniorFriendly : Bool;
    womenSafe : Bool;
  };

  public type CreateVolunteerTripInput = {
    destination : Text;
    plannedTime : Common.Timestamp;
    purpose : Text;
    familyFriendly : Bool;
    seniorFriendly : Bool;
    womenSafe : Bool;
  };
};
