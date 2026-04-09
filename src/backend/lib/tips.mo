import List "mo:core/List";
import Runtime "mo:core/Runtime";
import Types "../types/tips";
import Common "../types/common";

module {
  public func tipToPublic(t : Types.LocalTip) : Types.LocalTipPublic {
    Runtime.trap("not implemented");
  };

  public func newTip(id : Common.TipId, authorId : Common.UserId, input : Types.CreateTipInput) : Types.LocalTip {
    Runtime.trap("not implemented");
  };

  public func getTipsByPlace(tips : List.List<Types.LocalTip>, placeId : Common.PlaceId) : [Types.LocalTipPublic] {
    Runtime.trap("not implemented");
  };

  public func getTipsByCategory(tips : List.List<Types.LocalTip>, category : Common.TipCategory) : [Types.LocalTipPublic] {
    Runtime.trap("not implemented");
  };

  public func getVerifiedTips(tips : List.List<Types.LocalTip>) : [Types.LocalTipPublic] {
    Runtime.trap("not implemented");
  };

  public func verifyTip(tips : List.List<Types.LocalTip>, id : Common.TipId) {
    Runtime.trap("not implemented");
  };

  public func upvoteTip(tips : List.List<Types.LocalTip>, id : Common.TipId) {
    Runtime.trap("not implemented");
  };

  public func fareRuleToPublic(f : Types.FareRule) : Types.FareRulePublic {
    Runtime.trap("not implemented");
  };

  public func newFareRule(id : Common.FareRuleId, input : Types.CreateFareRuleInput) : Types.FareRule {
    Runtime.trap("not implemented");
  };

  public func updateFareRule(rule : Types.FareRule, input : Types.UpdateFareRuleInput) {
    Runtime.trap("not implemented");
  };

  public func getFareRules(fareRules : List.List<Types.FareRule>, fromZone : Text, toZone : Text) : [Types.FareRulePublic] {
    Runtime.trap("not implemented");
  };
};
