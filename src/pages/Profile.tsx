import BottomNav from "@/components/BottomNav";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Settings, Edit, MapPin } from "lucide-react";

const Profile = () => {
  return (
    <div className="min-h-screen bg-background pb-24 sm:pb-20">
      <div className="p-4 sm:p-6 pt-safe">
        {/* Header */}
        <div className="flex items-center justify-between mb-4 sm:mb-6">
          <h1 className="text-2xl sm:text-3xl font-bold text-gradient">Profile</h1>
          <Button variant="ghost" size="icon" className="rounded-full">
            <Settings className="w-6 h-6" />
          </Button>
        </div>

        {/* Profile Card */}
        <div className="bg-card rounded-2xl sm:rounded-3xl overflow-hidden card-elevated mb-4 sm:mb-6 animate-scale-in">
          <div className="relative h-48 sm:h-64">
            <img
              src="https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=800&q=80"
              alt="Profile"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
            <Button
              size="icon"
              className="absolute top-4 right-4 rounded-full bg-black/50 backdrop-blur-sm"
            >
              <Edit className="w-4 h-4" />
            </Button>
          </div>

          <div className="p-4 sm:p-6">
            <div className="flex items-baseline gap-2 mb-2">
              <h2 className="text-2xl sm:text-3xl font-bold">Charlie</h2>
              <span className="text-xl text-muted-foreground">3</span>
            </div>

            <p className="text-muted-foreground mb-4">Golden Retriever</p>

            <div className="flex items-center gap-2 text-muted-foreground mb-6">
              <MapPin className="w-4 h-4" />
              <span className="text-sm">San Francisco, CA</span>
            </div>

            <div className="space-y-4">
              <div>
                <h3 className="font-semibold mb-2">About</h3>
                <p className="text-muted-foreground">
                  Friendly and energetic pup who loves making new friends! 
                  Always up for adventures and belly rubs.
                </p>
              </div>

              <div>
                <h3 className="font-semibold mb-3">Interests</h3>
                <div className="flex flex-wrap gap-2">
                  {["Playing", "Swimming", "Treats", "Fetch", "Hiking"].map((interest) => (
                    <Badge key={interest} variant="secondary" className="bg-muted">
                      {interest}
                    </Badge>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-semibold mb-2">Looking for</h3>
                <Badge className="gradient-primary text-white border-0">
                  Playmates & Friends
                </Badge>
              </div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4">
          {[
            { label: "Matches", value: "24" },
            { label: "Likes", value: "156" },
            { label: "Super Likes", value: "12" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="bg-card rounded-2xl p-4 text-center animate-fade-in"
            >
              <p className="text-2xl font-bold text-gradient">{stat.value}</p>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      <BottomNav />
    </div>
  );
};

export default Profile;
