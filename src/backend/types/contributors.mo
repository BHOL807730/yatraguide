import Common "common";

module {
  public type ContributorProfile = {
    id : Common.ContributorId;
    userId : Common.UserId;
    var trustScore : Nat;
    var verifiedBadge : Bool;
    var contributionCount : Nat;
  };

  public type ContributorProfilePublic = {
    id : Common.ContributorId;
    userId : Common.UserId;
    trustScore : Nat;
    verifiedBadge : Bool;
    contributionCount : Nat;
  };

  public type ComplaintReport = {
    id : Common.ComplaintId;
    reporterId : Common.UserId;
    var targetId : Nat;
    var targetType : Text;
    var reason : Text;
    var status : Common.ComplaintStatus;
    timestamp : Common.Timestamp;
  };

  public type ComplaintReportPublic = {
    id : Common.ComplaintId;
    reporterId : Common.UserId;
    targetId : Nat;
    targetType : Text;
    reason : Text;
    status : Common.ComplaintStatus;
    timestamp : Common.Timestamp;
  };

  public type CreateComplaintInput = {
    targetId : Nat;
    targetType : Text;
    reason : Text;
  };
};
