import List "mo:core/List";
import Runtime "mo:core/Runtime";
import UserTypes "../types/users";
import Common "../types/common";
import UserLib "../lib/users";

mixin (
  users : List.List<UserTypes.User>,
  nextUserId : Common.Counter
) {
  public shared ({ caller }) func registerUser(input : UserTypes.CreateUserInput) : async UserTypes.UserPublic {
    Runtime.trap("not implemented");
  };

  public shared ({ caller }) func updateUser(input : UserTypes.UpdateUserInput) : async UserTypes.UserPublic {
    Runtime.trap("not implemented");
  };

  public query func getUser(id : Common.UserId) : async ?UserTypes.UserPublic {
    Runtime.trap("not implemented");
  };

  public query ({ caller }) func getMyProfile() : async ?UserTypes.UserPublic {
    Runtime.trap("not implemented");
  };

  public query func listUsers() : async [UserTypes.UserPublic] {
    Runtime.trap("not implemented");
  };
};
