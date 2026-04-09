import List "mo:core/List";
import Runtime "mo:core/Runtime";
import ContribTypes "../types/contributors";
import UserTypes "../types/users";
import Common "../types/common";
import ContribLib "../lib/contributors";

mixin (
  contributorProfiles : List.List<ContribTypes.ContributorProfile>,
  complaints : List.List<ContribTypes.ComplaintReport>,
  users : List.List<UserTypes.User>,
  nextContributorId : Common.Counter,
  nextComplaintId : Common.Counter
) {
  // Contributor Profiles
  public query func getContributorProfile(userId : Common.UserId) : async ?ContribTypes.ContributorProfilePublic {
    Runtime.trap("not implemented");
  };

  public shared ({ caller }) func becomeContributor() : async ContribTypes.ContributorProfilePublic {
    Runtime.trap("not implemented");
  };

  public shared ({ caller }) func verifyContributor(userId : Common.UserId) : async Bool {
    Runtime.trap("not implemented");
  };

  // Complaint Reports
  public shared ({ caller }) func createComplaint(input : ContribTypes.CreateComplaintInput) : async ContribTypes.ComplaintReportPublic {
    Runtime.trap("not implemented");
  };

  public query func listOpenComplaints() : async [ContribTypes.ComplaintReportPublic] {
    Runtime.trap("not implemented");
  };

  public shared ({ caller }) func updateComplaintStatus(id : Common.ComplaintId, status : Common.ComplaintStatus) : async ?ContribTypes.ComplaintReportPublic {
    Runtime.trap("not implemented");
  };
};
