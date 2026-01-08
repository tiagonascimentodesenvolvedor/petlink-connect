import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Edit, MapPin, PawPrint } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";

interface Pet {
  id: string;
  name: string;
  age: number | null;
  breed: string | null;
  gender: string | null;
  images: string[];
  interests: string[];
  about: string | null;
  location: string | null;
  looking_for: string | null;
}

const Profile = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [pet, setPet] = useState<Pet | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadPetData = async () => {
      if (!user) return;

      try {
        const { data, error } = await supabase
          .from("pets")
          .select("*")
          .eq("user_id", user.id)
          .maybeSingle();

        if (error) throw error;
        setPet(data);
      } catch (error) {
        console.error("Error loading pet data:", error);
      } finally {
        setLoading(false);
      }
    };

    loadPetData();
  }, [user]);

  const handleImageTap = (e: React.MouseEvent) => {
    if (!pet || pet.images.length === 0) return;
    
    const rect = e.currentTarget.getBoundingClientRect();
    const tapX = e.clientX - rect.left;
    const width = rect.width;
    
    if (tapX < width / 3) {
      setCurrentImageIndex(prev => Math.max(0, prev - 1));
    } else if (tapX > (width * 2) / 3) {
      setCurrentImageIndex(prev => Math.min(pet.images.length - 1, prev + 1));
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  // No pet registered yet
  if (!pet) {
    return (
      <div className="pb-24 sm:pb-20">
        <div className="p-4 sm:p-6">
          <div className="bg-card rounded-2xl sm:rounded-3xl overflow-hidden card-elevated animate-scale-in">
            <div className="p-8 text-center">
              <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-muted flex items-center justify-center">
                <PawPrint className="w-10 h-10 text-muted-foreground" />
              </div>
              <h2 className="text-xl font-bold mb-2">Nenhum pet cadastrado</h2>
              <p className="text-muted-foreground mb-6">
                Cadastre seu pet para começar a encontrar amigos!
              </p>
              <Button
                onClick={() => navigate("/profile/edit")}
                className="gradient-primary text-white border-0"
              >
                <Edit className="w-4 h-4 mr-2" />
                Cadastrar Pet
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const images = pet.images.length > 0 ? pet.images : [];

  return (
    <div className="pb-24 sm:pb-20">
      <div className="p-4 sm:p-6">
        {/* Profile Card */}
        <div className="bg-card rounded-2xl sm:rounded-3xl overflow-hidden card-elevated mb-4 sm:mb-6 animate-scale-in">
          <div 
            className="relative h-48 sm:h-64 cursor-pointer bg-muted"
            onClick={handleImageTap}
          >
            {images.length > 0 ? (
              <>
                <img
                  src={images[currentImageIndex]}
                  alt="Profile"
                  className="w-full h-full object-cover transition-opacity duration-200"
                />
                
                {/* Image Indicators */}
                {images.length > 1 && (
                  <div className="absolute top-3 left-0 right-0 flex justify-center gap-1.5 z-20 px-4">
                    {images.map((_, index) => (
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
                )}
              </>
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <PawPrint className="w-16 h-16 text-muted-foreground" />
              </div>
            )}
            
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
              <h2 className="text-2xl sm:text-3xl font-bold">{pet.name}</h2>
              {pet.age && <span className="text-xl text-muted-foreground">{pet.age}</span>}
            </div>

            {pet.breed && <p className="text-muted-foreground mb-4">{pet.breed}</p>}

            {pet.location && (
              <div className="flex items-center gap-2 text-muted-foreground mb-6">
                <MapPin className="w-4 h-4" />
                <span className="text-sm">{pet.location}</span>
              </div>
            )}

            <div className="space-y-4">
              {pet.about && (
                <div>
                  <h3 className="font-semibold mb-2">Sobre</h3>
                  <p className="text-muted-foreground">{pet.about}</p>
                </div>
              )}

              {pet.interests && pet.interests.length > 0 && (
                <div>
                  <h3 className="font-semibold mb-3">Interesses</h3>
                  <div className="flex flex-wrap gap-2">
                    {pet.interests.map((interest) => (
                      <Badge key={interest} variant="secondary" className="bg-muted">
                        {interest}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              {pet.looking_for && (
                <div>
                  <h3 className="font-semibold mb-2">Procurando</h3>
                  <Badge className="gradient-primary text-white border-0">
                    {pet.looking_for}
                  </Badge>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4">
          {[
            { label: "Matches", value: "0" },
            { label: "Curtidas", value: "0" },
            { label: "Super Likes", value: "0" },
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
    </div>
  );
};

export default Profile;
