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
  distanceKm: number;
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
  const [exitAnimation, setExitAnimation] = useState<{ x: number; y: number; rotation: number } | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const cardRef = useRef<HTMLDivElement>(null);

  const handleImageTap = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isActive || isDragging) return;
    
    const card = cardRef.current;
    if (!card) return;
    
    const rect = card.getBoundingClientRect();
    const clientX = 'touches' in e ? e.touches[0]?.clientX : e.clientX;
    const tapX = clientX - rect.left;
    const cardWidth = rect.width;
    
    // Tap on left third = previous, right third = next
    if (tapX < cardWidth / 3) {
      setCurrentImageIndex(prev => Math.max(0, prev - 1));
    } else if (tapX > (cardWidth * 2) / 3) {
      setCurrentImageIndex(prev => Math.min(pet.images.length - 1, prev + 1));
    }
  };

  const handleDragStart = (clientX: number, clientY: number) => {
    if (!isActive || exitAnimation) return;
    setIsDragging(true);
    setDragStart({ x: clientX, y: clientY });
  };

  const handleDragMove = (clientX: number, clientY: number) => {
    if (!isDragging) return;
    
    const deltaX = clientX - dragStart.x;
    const deltaY = clientY - dragStart.y;
    setDragOffset({ x: deltaX, y: deltaY });
  };

  const triggerExit = (direction: "left" | "right" | "up") => {
    const exitTargets = {
      left: { x: -window.innerWidth, y: 0, rotation: -30 },
      right: { x: window.innerWidth, y: 0, rotation: 30 },
      up: { x: 0, y: -window.innerHeight, rotation: 0 },
    };
    
    setExitAnimation(exitTargets[direction]);
    setIsDragging(false);
    
    setTimeout(() => {
      onSwipe(direction);
      setExitAnimation(null);
      setDragOffset({ x: 0, y: 0 });
    }, 400);
  };

  const handleDragEnd = () => {
    if (!isDragging) return;
    
    const threshold = 100;
    const { x, y } = dragOffset;
    
    // Superlike (up)
    if (y < -threshold && Math.abs(x) < threshold) {
      triggerExit("up");
    }
    // Like (right)
    else if (x > threshold && Math.abs(y) < threshold) {
      triggerExit("right");
    }
    // Dislike (left)
    else if (x < -threshold && Math.abs(y) < threshold) {
      triggerExit("left");
    }
    else {
      setIsDragging(false);
      setDragOffset({ x: 0, y: 0 });
    }
  };

  // Allow button-triggered swipes from parent
  const handleButtonSwipe = (direction: "left" | "right" | "up") => {
    if (!exitAnimation) {
      triggerExit(direction);
    }
  };

  const currentX = exitAnimation ? exitAnimation.x : dragOffset.x;
  const currentY = exitAnimation ? exitAnimation.y : dragOffset.y;
  const rotation = exitAnimation ? exitAnimation.rotation : dragOffset.x * 0.1;
  const opacity = exitAnimation ? 0 : (isDragging ? 1 - Math.abs(dragOffset.x) / 300 : 1);

  const showLikeIndicator = dragOffset.x > 50;
  const showDislikeIndicator = dragOffset.x < -50;
  const showSuperlikeIndicator = dragOffset.y < -50;
  return (
    <div 
      ref={cardRef}
      className="relative w-full aspect-[3/4] rounded-3xl overflow-hidden card-elevated cursor-grab active:cursor-grabbing touch-none"
      style={{
        transform: `translate(${currentX}px, ${currentY}px) rotate(${rotation}deg)`,
        opacity: opacity,
        transition: isDragging ? 'none' : 'transform 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94), opacity 0.4s ease-out',
      }}
      onMouseDown={(e) => handleDragStart(e.clientX, e.clientY)}
      onMouseMove={(e) => handleDragMove(e.clientX, e.clientY)}
      onMouseUp={handleDragEnd}
      onMouseLeave={handleDragEnd}
      onTouchStart={(e) => handleDragStart(e.touches[0].clientX, e.touches[0].clientY)}
      onTouchMove={(e) => handleDragMove(e.touches[0].clientX, e.touches[0].clientY)}
      onTouchEnd={handleDragEnd}
    >
      {/* Image Navigation Areas */}
      <div 
        className="absolute inset-0 z-10 flex"
        onClick={handleImageTap}
      >
        <div className="w-1/3 h-full" />
        <div className="w-1/3 h-full" />
        <div className="w-1/3 h-full" />
      </div>

      {/* Pet Image */}
      <img
        src={pet.images[currentImageIndex]}
        alt={pet.name}
        className="w-full h-full object-cover transition-opacity duration-200"
      />

      {/* Image Indicators */}
      {pet.images.length > 1 && (
        <div className="absolute top-3 left-0 right-0 flex justify-center gap-1.5 z-20 px-4">
          {pet.images.map((_, index) => (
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

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none"></div>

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
      <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6 text-white">
        <div className="flex items-baseline gap-2 mb-1 sm:mb-2">
          <h2 className="text-2xl sm:text-4xl font-bold">{pet.name}</h2>
          <span className="text-lg sm:text-2xl">{pet.age}</span>
        </div>

        <p className="text-sm sm:text-lg opacity-90 mb-1 sm:mb-2">{pet.breed}</p>
        
        <div className="flex items-center gap-2 mb-2 sm:mb-4 opacity-75">
          <MapPin className="w-3 h-3 sm:w-4 sm:h-4" />
          <span className="text-xs sm:text-sm">{pet.distanceKm} km de distância</span>
          <span className="text-sm">• Dono: {pet.owner}</span>
        </div>

        {/* Interests */}
        <div className="flex flex-wrap gap-1.5 sm:gap-2">
          {pet.interests.map((interest) => (
            <Badge
              key={interest}
              variant="secondary"
              className="bg-white/20 backdrop-blur-sm text-white border-0 text-xs sm:text-sm px-2 py-0.5 sm:px-3 sm:py-1"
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
