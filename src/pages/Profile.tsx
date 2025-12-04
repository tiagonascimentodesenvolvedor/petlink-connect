import { useState } from "react";
import { useNavigate } from "react-router-dom";
import BottomNav from "@/components/BottomNav";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Settings, Edit, MapPin } from "lucide-react";

const profileImages = [
  "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=800&q=80",
  "https://images.unsplash.com/photo-1552053831-71594a27632d?w=800&q=80",
  "https://images.unsplash.com/photo-1561037404-61cd46aa615b?w=800&q=80",
  "https://images.unsplash.com/photo-1598133894008-61f7fdb8cc3a?w=800&q=80",
];

const Profile = () => {
  const navigate = useNavigate();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const handleImageTap = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const tapX = e.clientX - rect.left;
    const width = rect.width;
    
    if (tapX < width / 3) {
      setCurrentImageIndex(prev => Math.max(0, prev - 1));
    } else if (tapX > (width * 2) / 3) {
      setCurrentImageIndex(prev => Math.min(profileImages.length - 1, prev + 1));
    }
  };

  return (
    <div className="min-h-screen bg-background pb-24 sm:pb-20">
      <div className="p-4 sm:p-6 pt-safe">
        {/* Header */}
        <div className="flex items-center justify-between mb-4 sm:mb-6">
          <h1 className="text-2xl sm:text-3xl font-bold text-gradient">Perfil</h1>
          <Button variant="ghost" size="icon" className="rounded-full">
            <Settings className="w-6 h-6" />
          </Button>
        </div>

        {/* Profile Card */}
        <div className="bg-card rounded-2xl sm:rounded-3xl overflow-hidden card-elevated mb-4 sm:mb-6 animate-scale-in">
          <div 
            className="relative h-48 sm:h-64 cursor-pointer"
            onClick={handleImageTap}
          >
            <img
              src={profileImages[currentImageIndex]}
              alt="Profile"
              className="w-full h-full object-cover transition-opacity duration-200"
            />
            
            {/* Image Indicators */}
            <div className="absolute top-3 left-0 right-0 flex justify-center gap-1.5 z-20 px-4">
              {profileImages.map((_, index) => (
                <div
                  key={index}
                  className={`h-1 flex-1 max-w-12 rounded-full transition-all duration-300 ${
                    index === currentImageIndex
                      ? "bg-white"
                      : "bg-white/40"
                  }`}
                />
              ))}
            </div>
            
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent pointer-events-none"></div>
            <Button
              size="icon"
              className="absolute top-4 right-4 rounded-full bg-black/50 backdrop-blur-sm z-30"
              onClick={(e) => {
                e.stopPropagation();
                navigate("/profile/edit");
              }}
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
              <span className="text-sm">São Paulo, SP</span>
            </div>

            <div className="space-y-4">
              <div>
                <h3 className="font-semibold mb-2">Sobre</h3>
                <p className="text-muted-foreground">
                  Filhote amigável e cheio de energia que adora fazer novos amigos! 
                  Sempre pronto para aventuras e carinho na barriga.
                </p>
              </div>

              <div>
                <h3 className="font-semibold mb-3">Interesses</h3>
                <div className="flex flex-wrap gap-2">
                  {["Brincar", "Nadar", "Petiscos", "Buscar", "Caminhadas"].map((interest) => (
                    <Badge key={interest} variant="secondary" className="bg-muted">
                      {interest}
                    </Badge>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-semibold mb-2">Procurando</h3>
                <Badge className="gradient-primary text-white border-0">
                  Amigos para Brincar
                </Badge>
              </div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4">
          {[
            { label: "Matches", value: "24" },
            { label: "Curtidas", value: "156" },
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
