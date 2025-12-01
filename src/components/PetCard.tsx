import { MapPin } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface Pet {
  id: number;
  name: string;
  age: number;
  breed: string;
  owner: string;
  images: string[];
  interests: string[];
  distance: string;
}

interface PetCardProps {
  pet: Pet;
}

const PetCard = ({ pet }: PetCardProps) => {
  return (
    <div className="relative w-full aspect-[3/4] rounded-3xl overflow-hidden card-elevated animate-scale-in">
      {/* Pet Image */}
      <img
        src={pet.images[0]}
        alt={pet.name}
        className="w-full h-full object-cover"
      />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>

      {/* Pet Info */}
      <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
        <div className="flex items-baseline gap-2 mb-2">
          <h2 className="text-4xl font-bold">{pet.name}</h2>
          <span className="text-2xl">{pet.age}</span>
        </div>

        <p className="text-lg opacity-90 mb-2">{pet.breed}</p>
        
        <div className="flex items-center gap-2 mb-4 opacity-75">
          <MapPin className="w-4 h-4" />
          <span className="text-sm">{pet.distance}</span>
          <span className="text-sm">• Owner: {pet.owner}</span>
        </div>

        {/* Interests */}
        <div className="flex flex-wrap gap-2">
          {pet.interests.map((interest) => (
            <Badge
              key={interest}
              variant="secondary"
              className="bg-white/20 backdrop-blur-sm text-white border-0"
            >
              {interest}
            </Badge>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PetCard;
