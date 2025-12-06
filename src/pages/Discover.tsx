import { useState } from "react";
import { Heart, X, Star, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import confetti from "canvas-confetti";
import PetCard from "@/components/PetCard";
// Mock pet data with numeric distance for filtering
const mockPets = [
  {
    id: 1,
    name: "Luna",
    age: 2,
    breed: "Golden Retriever",
    owner: "Sarah",
    images: [
      "https://images.unsplash.com/photo-1633722715463-d30f4f325e24?w=800&q=80",
      "https://images.unsplash.com/photo-1552053831-71594a27632d?w=800&q=80",
      "https://images.unsplash.com/photo-1612774412771-005ed8e861d2?w=800&q=80",
    ],
    interests: ["Brincar", "Nadar", "Petiscos"],
    distanceKm: 2,
  },
  {
    id: 2,
    name: "Max",
    age: 3,
    breed: "Husky",
    owner: "João",
    images: [
      "https://images.unsplash.com/photo-1568572933382-74d440642117?w=800&q=80",
      "https://images.unsplash.com/photo-1605568427561-40dd23c2acea?w=800&q=80",
      "https://images.unsplash.com/photo-1590419690008-905895e8fe0d?w=800&q=80",
    ],
    interests: ["Correr", "Neve", "Aventura"],
    distanceKm: 5,
  },
  {
    id: 3,
    name: "Bella",
    age: 1,
    breed: "Buldogue Francês",
    owner: "Emma",
    images: [
      "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=800&q=80",
      "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=800&q=80",
      "https://images.unsplash.com/photo-1598133894008-61f7fdb8cc3a?w=800&q=80",
    ],
    interests: ["Carinho", "Sonecas", "Comida"],
    distanceKm: 1,
  },
  {
    id: 4,
    name: "Thor",
    age: 4,
    breed: "Pastor Alemão",
    owner: "Carlos",
    images: [
      "https://images.unsplash.com/photo-1589941013453-ec89f33b5e95?w=800&q=80",
      "https://images.unsplash.com/photo-1558788353-f76d92427f16?w=800&q=80",
    ],
    interests: ["Proteção", "Treino", "Corrida"],
    distanceKm: 35,
  },
  {
    id: 5,
    name: "Mel",
    age: 2,
    breed: "Shih Tzu",
    owner: "Ana",
    images: [
      "https://images.unsplash.com/photo-1586671267731-da2cf3ceeb80?w=800&q=80",
    ],
    interests: ["Colo", "Banho", "Passeio"],
    distanceKm: 50,
  },
];

const Discover = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showMatch, setShowMatch] = useState(false);
  const navigate = useNavigate();

  // Get search radius from localStorage
  const searchRadius = parseInt(localStorage.getItem('petmatch-search-radius') || '25', 10);
  
  // Filter pets within the search radius
  const filteredPets = mockPets.filter(pet => pet.distanceKm <= searchRadius);
  
  const currentPet = filteredPets[currentIndex];

  const playMatchSound = () => {
    const audio = new Audio('/sounds/match-celebration.mp3');
    audio.volume = 0.5;
    audio.play().catch(() => {
      // Audio play failed, likely due to autoplay policy
    });
  };

  const fireConfetti = () => {
    // Play celebration sound
    playMatchSound();
    
    // Burst from left
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { x: 0.1, y: 0.6 },
      colors: ['#8b5cf6', '#ec4899', '#f472b6', '#c084fc', '#e879f9'],
    });
    // Burst from right
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { x: 0.9, y: 0.6 },
      colors: ['#8b5cf6', '#ec4899', '#f472b6', '#c084fc', '#e879f9'],
    });
    // Center burst
    setTimeout(() => {
      confetti({
        particleCount: 150,
        spread: 100,
        origin: { x: 0.5, y: 0.5 },
        colors: ['#8b5cf6', '#ec4899', '#f472b6', '#c084fc', '#e879f9'],
      });
    }, 200);
  };

  const handleSwipe = (direction: "left" | "right" | "up") => {
    if (direction === "right" || direction === "up") {
      // Simulate match on every like for demo
      setShowMatch(true);
      fireConfetti();
      setTimeout(() => {
        setShowMatch(false);
        nextCard();
      }, 3000);
    } else {
      nextCard();
    }
  };

  const nextCard = () => {
    if (currentIndex < filteredPets.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setCurrentIndex(0); // Loop back for demo
    }
  };

  if (!currentPet) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] text-center px-4">
        <p className="text-muted-foreground text-lg mb-2">Nenhum pet encontrado</p>
        <p className="text-sm text-muted-foreground">Tente aumentar o raio de busca nas configurações</p>
      </div>
    );
  }

  return (
    <div className="pb-24 sm:pb-20">
      {/* Pet Cards Stack */}
      <div className="flex justify-center px-4 sm:px-6 ">
        <div className="w-full max-w-sm sm:max-w-sm relative h-[60vh] sm:h-[500px]">
          {/* Render up to 3 cards in stack (reversed so current is on top) */}
          {filteredPets
            .slice(currentIndex, currentIndex + 3)
            .reverse()
            .map((pet, index, arr) => {
              const stackIndex = arr.length - 1 - index;
              const isTopCard = stackIndex === 0;
              
              return (
                <div
                  key={pet.id}
                  className="absolute inset-0 transition-all duration-300 ease-out"
                  style={{
                    transform: `scale(${1 - stackIndex * 0.05}) translateY(${stackIndex * 12}px)`,
                    zIndex: arr.length - stackIndex,
                    opacity: 1 - stackIndex * 0.15,
                  }}
                >
                  <PetCard 
                    pet={pet} 
                    onSwipe={handleSwipe} 
                    isActive={isTopCard}
                  />
                </div>
              );
            })}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex justify-center items-center gap-4 sm:gap-6 mt-4 sm:mt-8 px-4">
        <Button
          size="lg"
          variant="outline"
          className="w-14 h-14 sm:w-16 sm:h-16 rounded-full border-2 border-destructive hover:bg-destructive hover:text-white transition-all"
          onClick={() => handleSwipe("left")}
        >
          <X className="w-6 h-6 sm:w-8 sm:h-8" />
        </Button>

        <Button
          size="lg"
          className="w-16 h-16 sm:w-20 sm:h-20 rounded-full gradient-primary glow-effect hover:scale-110 transition-all"
          onClick={() => handleSwipe("right")}
        >
          <Heart className="w-8 h-8 sm:w-10 sm:h-10 fill-white" />
        </Button>

        <Button
          size="lg"
          variant="outline"
          className="w-14 h-14 sm:w-16 sm:h-16 rounded-full border-2 border-accent hover:bg-accent hover:text-white transition-all"
          onClick={() => handleSwipe("up")}
        >
          <Star className="w-6 h-6 sm:w-8 sm:h-8" />
        </Button>
      </div>

      {/* Match Modal */}
      {showMatch && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 animate-fade-in p-4">
          <div className="text-center animate-scale-in relative max-w-sm w-full">
            {/* Floating Hearts */}
            <div className="absolute inset-0 pointer-events-none overflow-visible">
              {[...Array(12)].map((_, i) => (
                <Heart
                  key={i}
                  className="absolute text-accent fill-accent animate-float-heart"
                  style={{
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`,
                    animationDelay: `${i * 0.2}s`,
                    animationDuration: `${2 + Math.random() * 2}s`,
                    fontSize: `${16 + Math.random() * 16}px`,
                    opacity: 0.8,
                  }}
                  size={16 + Math.random() * 16}
                />
              ))}
            </div>

            {/* Pet Photos */}
            <div className="flex justify-center items-center gap-3 sm:gap-4 mb-4 sm:mb-6 relative">
              <div className="relative">
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden border-4 border-primary glow-effect animate-pulse">
                  <img 
                    src="https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=200&q=80" 
                    alt="Your pet"
                    className="w-full h-full object-cover"
                  />
                </div>
                <Heart className="absolute -bottom-1 -right-1 w-6 h-6 sm:w-8 sm:h-8 text-accent fill-accent animate-bounce" />
              </div>
              
              <div className="text-3xl sm:text-4xl animate-pulse">💕</div>
              
              <div className="relative">
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden border-4 border-accent glow-effect animate-pulse">
                  <img 
                    src={currentPet.images[0]} 
                    alt={currentPet.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <Heart className="absolute -bottom-1 -left-1 w-6 h-6 sm:w-8 sm:h-8 text-primary fill-primary animate-bounce" style={{ animationDelay: '0.2s' }} />
              </div>
            </div>

            <h2 className="text-3xl sm:text-5xl font-bold text-gradient mb-2 sm:mb-4">É um Match!</h2>
            <p className="text-muted-foreground mb-6 sm:mb-8 text-sm sm:text-base">
              Você e {currentPet.name} se curtiram
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
              <Button
                variant="outline"
                className="rounded-full px-6 sm:px-8"
                onClick={() => setShowMatch(false)}
              >
                Continuar
              </Button>
              <Button
                className="gradient-primary rounded-full px-6 sm:px-8"
                onClick={() => navigate("/messages")}
              >
                <MessageCircle className="w-4 h-4 mr-2" />
                Enviar Mensagem
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Discover;
