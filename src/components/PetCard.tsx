import { MapPin, Heart, X, Star } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useState, useRef } from "react";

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
  onSwipe: (direction: "left" | "right" | "up") => void;
  isActive?: boolean;
}

const PetCard = ({ pet, onSwipe, isActive = true }: PetCardProps) => {
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  const handleDragStart = (clientX: number, clientY: number) => {
    if (!isActive) return;
    setIsDragging(true);
    setDragStart({ x: clientX, y: clientY });
  };

  const handleDragMove = (clientX: number, clientY: number) => {
    if (!isDragging) return;
    
    const deltaX = clientX - dragStart.x;
    const deltaY = clientY - dragStart.y;
    setDragOffset({ x: deltaX, y: deltaY });
  };

  const handleDragEnd = () => {
    if (!isDragging) return;
    
    const threshold = 100;
    const { x, y } = dragOffset;
    
    // Superlike (up)
    if (y < -threshold && Math.abs(x) < threshold) {
      onSwipe("up");
    }
    // Like (right)
    else if (x > threshold && Math.abs(y) < threshold) {
      onSwipe("right");
    }
    // Dislike (left)
    else if (x < -threshold && Math.abs(y) < threshold) {
      onSwipe("left");
    }
    
    setIsDragging(false);
    setDragOffset({ x: 0, y: 0 });
  };

  const rotation = dragOffset.x * 0.1;
  const opacity = 1 - Math.abs(dragOffset.x) / 300;

  const showLikeIndicator = dragOffset.x > 50;
  const showDislikeIndicator = dragOffset.x < -50;
  const showSuperlikeIndicator = dragOffset.y < -50;
  return (
    <div 
      ref={cardRef}
      className="relative w-full aspect-[3/4] rounded-3xl overflow-hidden card-elevated animate-scale-in cursor-grab active:cursor-grabbing touch-none"
      style={{
        transform: `translate(${dragOffset.x}px, ${dragOffset.y}px) rotate(${rotation}deg)`,
        opacity: isDragging ? opacity : 1,
        transition: isDragging ? 'none' : 'transform 0.3s ease-out, opacity 0.3s ease-out',
      }}
      onMouseDown={(e) => handleDragStart(e.clientX, e.clientY)}
      onMouseMove={(e) => handleDragMove(e.clientX, e.clientY)}
      onMouseUp={handleDragEnd}
      onMouseLeave={handleDragEnd}
      onTouchStart={(e) => handleDragStart(e.touches[0].clientX, e.touches[0].clientY)}
      onTouchMove={(e) => handleDragMove(e.touches[0].clientX, e.touches[0].clientY)}
      onTouchEnd={handleDragEnd}
    >
      {/* Pet Image */}
      <img
        src={pet.images[0]}
        alt={pet.name}
        className="w-full h-full object-cover"
      />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>

      {/* Like Indicator */}
      {showLikeIndicator && (
        <div className="absolute top-8 left-8 border-4 border-green-500 rounded-2xl px-6 py-3 rotate-[-20deg] animate-scale-in">
          <Heart className="w-12 h-12 text-green-500 fill-green-500" />
        </div>
      )}

      {/* Dislike Indicator */}
      {showDislikeIndicator && (
        <div className="absolute top-8 right-8 border-4 border-red-500 rounded-2xl px-6 py-3 rotate-[20deg] animate-scale-in">
          <X className="w-12 h-12 text-red-500" />
        </div>
      )}

      {/* Superlike Indicator */}
      {showSuperlikeIndicator && (
        <div className="absolute top-8 left-1/2 -translate-x-1/2 border-4 border-blue-500 rounded-2xl px-6 py-3 animate-scale-in">
          <Star className="w-12 h-12 text-blue-500 fill-blue-500" />
        </div>
      )}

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
