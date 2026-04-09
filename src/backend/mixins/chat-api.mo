import List "mo:core/List";
import Runtime "mo:core/Runtime";
import ChatTypes "../types/chat";
import UserTypes "../types/users";
import Common "../types/common";
import ChatLib "../lib/chat";

mixin (
  chatThreads : List.List<ChatTypes.ChatThread>,
  chatMessages : List.List<ChatTypes.ChatMessage>,
  users : List.List<UserTypes.User>,
  nextThreadId : Common.Counter,
  nextMessageId : Common.Counter
) {
  public shared ({ caller }) func createChatThread(input : ChatTypes.CreateThreadInput) : async ChatTypes.ChatThreadPublic {
    Runtime.trap("not implemented");
  };

  public query ({ caller }) func listMyThreads() : async [ChatTypes.ChatThreadPublic] {
    Runtime.trap("not implemented");
  };

  public query func getThread(id : Common.ThreadId) : async ?ChatTypes.ChatThreadPublic {
    Runtime.trap("not implemented");
  };

  public shared ({ caller }) func sendMessage(input : ChatTypes.SendMessageInput) : async ChatTypes.ChatMessagePublic {
    Runtime.trap("not implemented");
  };

  public query func listMessages(threadId : Common.ThreadId) : async [ChatTypes.ChatMessagePublic] {
    Runtime.trap("not implemented");
  };
};
