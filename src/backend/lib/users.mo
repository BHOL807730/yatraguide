import List "mo:core/List";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";
import Types "../types/users";
import Common "../types/common";

module {
  public func toPublic(u : Types.User) : Types.UserPublic {
    Runtime.trap("not implemented");
  };

  public func new(id : Common.UserId, principal : Principal, input : Types.CreateUserInput) : Types.User {
    Runtime.trap("not implemented");
  };

  public func getById(users : List.List<Types.User>, id : Common.UserId) : ?Types.User {
    Runtime.trap("not implemented");
  };

  public func getByPrincipal(users : List.List<Types.User>, principal : Principal) : ?Types.User {
    Runtime.trap("not implemented");
  };

  public func isAdmin(users : List.List<Types.User>, principal : Principal) : Bool {
    Runtime.trap("not implemented");
  };

  public func isContributor(users : List.List<Types.User>, principal : Principal) : Bool {
    Runtime.trap("not implemented");
  };

  public func update(user : Types.User, input : Types.UpdateUserInput) {
    Runtime.trap("not implemented");
  };
};
