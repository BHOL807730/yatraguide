import List "mo:core/List";
import Runtime "mo:core/Runtime";
import TipTypes "../types/tips";
import UserTypes "../types/users";
import Common "../types/common";
import TipLib "../lib/tips";

mixin (
  tips : List.List<TipTypes.LocalTip>,
  fareRules : List.List<TipTypes.FareRule>,
  users : List.List<UserTypes.User>,
  nextTipId : Common.Counter,
  nextFareRuleId : Common.Counter
) {
  // Local Tips
  public query func listTips(placeId : Common.PlaceId) : async [TipTypes.LocalTipPublic] {
    Runtime.trap("not implemented");
  };

  public query func listTipsByCategory(category : Common.TipCategory) : async [TipTypes.LocalTipPublic] {
    Runtime.trap("not implemented");
  };

  public query func listVerifiedTips() : async [TipTypes.LocalTipPublic] {
    Runtime.trap("not implemented");
  };

  public shared ({ caller }) func createTip(input : TipTypes.CreateTipInput) : async TipTypes.LocalTipPublic {
    Runtime.trap("not implemented");
  };

  public shared ({ caller }) func verifyTip(id : Common.TipId) : async Bool {
    Runtime.trap("not implemented");
  };

  public shared ({ caller }) func upvoteTip(id : Common.TipId) : async Bool {
    Runtime.trap("not implemented");
  };

  // Fare Rules
  public query func listFareRules(fromZone : Text, toZone : Text) : async [TipTypes.FareRulePublic] {
    Runtime.trap("not implemented");
  };

  public query func listAllFareRules() : async [TipTypes.FareRulePublic] {
    Runtime.trap("not implemented");
  };

  public shared ({ caller }) func createFareRule(input : TipTypes.CreateFareRuleInput) : async TipTypes.FareRulePublic {
    Runtime.trap("not implemented");
  };

  public shared ({ caller }) func updateFareRule(id : Common.FareRuleId, input : TipTypes.UpdateFareRuleInput) : async ?TipTypes.FareRulePublic {
    Runtime.trap("not implemented");
  };

  public shared ({ caller }) func deleteFareRule(id : Common.FareRuleId) : async Bool {
    Runtime.trap("not implemented");
  };
};
