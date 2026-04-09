import Common "common";

module {
  public type User = {
    id : Common.UserId;
    principal : Principal;
    var name : Text;
    var role : Common.UserRole;
    var languagePreference : Common.Language;
    var isActive : Bool;
    createdAt : Common.Timestamp;
  };

  // Shared (non-mutable) version for API boundary
  public type UserPublic = {
    id : Common.UserId;
    principal : Principal;
    name : Text;
    role : Common.UserRole;
    languagePreference : Common.Language;
    isActive : Bool;
    createdAt : Common.Timestamp;
  };

  public type CreateUserInput = {
    name : Text;
    role : Common.UserRole;
    languagePreference : Common.Language;
  };

  public type UpdateUserInput = {
    name : ?Text;
    role : ?Common.UserRole;
    languagePreference : ?Common.Language;
  };
};
