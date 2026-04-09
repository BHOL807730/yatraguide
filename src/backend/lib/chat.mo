import List "mo:core/List";
import Runtime "mo:core/Runtime";
import Types "../types/chat";
import Common "../types/common";

module {
  public func threadToPublic(t : Types.ChatThread) : Types.ChatThreadPublic {
    Runtime.trap("not implemented");
  };

  public func messageToPublic(m : Types.ChatMessage) : Types.ChatMessagePublic {
    Runtime.trap("not implemented");
  };

  public func newThread(id : Common.ThreadId, userId : Common.UserId, input : Types.CreateThreadInput) : Types.ChatThread {
    Runtime.trap("not implemented");
  };

  public func newMessage(id : Common.MessageId, senderId : Common.UserId, input : Types.SendMessageInput) : Types.ChatMessage {
    Runtime.trap("not implemented");
  };

  public func getThreadsByUser(threads : List.List<Types.ChatThread>, userId : Common.UserId) : [Types.ChatThreadPublic] {
    Runtime.trap("not implemented");
  };

  public func getMessagesByThread(messages : List.List<Types.ChatMessage>, threadId : Common.ThreadId) : [Types.ChatMessagePublic] {
    Runtime.trap("not implemented");
  };

  public func updateThreadLastMessage(threads : List.List<Types.ChatThread>, threadId : Common.ThreadId, lastMsg : Text) {
    Runtime.trap("not implemented");
  };
};
