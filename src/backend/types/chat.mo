import Common "common";

module {
  public type ChatThread = {
    id : Common.ThreadId;
    participantIds : [Common.UserId];
    var placeContext : ?Common.PlaceId;
    var lastMessage : Text;
    var timestamp : Common.Timestamp;
  };

  public type ChatThreadPublic = {
    id : Common.ThreadId;
    participantIds : [Common.UserId];
    placeContext : ?Common.PlaceId;
    lastMessage : Text;
    timestamp : Common.Timestamp;
  };

  public type ChatMessage = {
    id : Common.MessageId;
    threadId : Common.ThreadId;
    senderId : Common.UserId;
    var text : Text;
    timestamp : Common.Timestamp;
  };

  public type ChatMessagePublic = {
    id : Common.MessageId;
    threadId : Common.ThreadId;
    senderId : Common.UserId;
    text : Text;
    timestamp : Common.Timestamp;
  };

  public type CreateThreadInput = {
    otherUserId : Common.UserId;
    placeContext : ?Common.PlaceId;
  };

  public type SendMessageInput = {
    threadId : Common.ThreadId;
    text : Text;
  };
};
