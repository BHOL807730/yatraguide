import List "mo:core/List";
import Runtime "mo:core/Runtime";
import Types "../types/contributors";
import Common "../types/common";

module {
  public func contributorToPublic(c : Types.ContributorProfile) : Types.ContributorProfilePublic {
    Runtime.trap("not implemented");
  };

  public func newContributor(id : Common.ContributorId, userId : Common.UserId) : Types.ContributorProfile {
    Runtime.trap("not implemented");
  };

  public func incrementContributions(contributors : List.List<Types.ContributorProfile>, userId : Common.UserId) {
    Runtime.trap("not implemented");
  };

  public func verifyContributor(contributors : List.List<Types.ContributorProfile>, userId : Common.UserId) {
    Runtime.trap("not implemented");
  };

  public func complaintToPublic(c : Types.ComplaintReport) : Types.ComplaintReportPublic {
    Runtime.trap("not implemented");
  };

  public func newComplaint(id : Common.ComplaintId, reporterId : Common.UserId, input : Types.CreateComplaintInput) : Types.ComplaintReport {
    Runtime.trap("not implemented");
  };

  public func updateComplaintStatus(complaints : List.List<Types.ComplaintReport>, id : Common.ComplaintId, status : Common.ComplaintStatus) {
    Runtime.trap("not implemented");
  };

  public func getOpenComplaints(complaints : List.List<Types.ComplaintReport>) : [Types.ComplaintReportPublic] {
    Runtime.trap("not implemented");
  };
};
