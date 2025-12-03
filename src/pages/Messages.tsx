import BottomNav from "@/components/BottomNav";
import { MessageCircle } from "lucide-react";

const mockChats = [
  {
    id: 1,
    name: "Luna",
    image: "https://images.unsplash.com/photo-1633722715463-d30f4f325e24?w=400&q=80",
    lastMessage: "Let's meet at the park! 🐾",
    time: "2m ago",
    unread: 2,
  },
  {
    id: 2,
    name: "Max",
    image: "https://images.unsplash.com/photo-1568572933382-74d440642117?w=400&q=80",
    lastMessage: "My human would love to set up a playdate!",
    time: "1h ago",
    unread: 0,
  },
];

const Messages = () => {
  return (
    <div className="min-h-screen bg-background pb-24 sm:pb-20">
      <div className="p-4 sm:p-6 pt-safe">
        <h1 className="text-2xl sm:text-3xl font-bold mb-4 sm:mb-6 text-gradient">Messages</h1>

        <div className="space-y-4">
          {mockChats.map((chat) => (
            <div
              key={chat.id}
              className="flex items-center gap-4 p-4 bg-card rounded-2xl hover:bg-muted/50 transition-colors cursor-pointer animate-fade-in"
            >
              <div className="relative flex-shrink-0">
                <img
                  src={chat.image}
                  alt={chat.name}
                  className="w-12 h-12 sm:w-16 sm:h-16 rounded-full object-cover"
                />
                {chat.unread > 0 && (
                  <div className="absolute -top-1 -right-1 w-6 h-6 bg-primary rounded-full flex items-center justify-center text-xs font-bold">
                    {chat.unread}
                  </div>
                )}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <h3 className="font-semibold text-foreground">{chat.name}</h3>
                  <span className="text-xs text-muted-foreground">{chat.time}</span>
                </div>
                <p className="text-sm text-muted-foreground truncate">
                  {chat.lastMessage}
                </p>
              </div>
            </div>
          ))}

          {mockChats.length === 0 && (
            <div className="text-center py-16">
              <MessageCircle className="w-16 h-16 text-muted-foreground mx-auto mb-4 opacity-50" />
              <p className="text-muted-foreground">No messages yet</p>
              <p className="text-sm text-muted-foreground mt-2">
                Start matching to begin conversations!
              </p>
            </div>
          )}
        </div>
      </div>

      <BottomNav />
    </div>
  );
};

export default Messages;
