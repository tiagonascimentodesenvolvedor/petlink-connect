import BottomNav from "@/components/BottomNav";
import { Heart } from "lucide-react";

const mockMatches = [
  {
    id: 1,
    name: "Luna",
    image: "https://images.unsplash.com/photo-1633722715463-d30f4f325e24?w=400&q=80",
    matchDate: "Agora mesmo",
  },
  {
    id: 2,
    name: "Max",
    image: "https://images.unsplash.com/photo-1568572933382-74d440642117?w=400&q=80",
    matchDate: "2 horas atrás",
  },
  {
    id: 3,
    name: "Bella",
    image: "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=400&q=80",
    matchDate: "Ontem",
  },
];

const Matches = () => {
  return (
    <div className="min-h-screen bg-background pb-24 sm:pb-20">
      <div className="p-4 sm:p-6 pt-safe">
        <h1 className="text-2xl sm:text-3xl font-bold mb-4 sm:mb-6 text-gradient">Matches</h1>

        <div className="space-y-6">
          <div>
            <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <Heart className="w-5 h-5 text-primary fill-primary" />
              Novos Matches
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
              {mockMatches.map((match) => (
                <div
                  key={match.id}
                  className="relative aspect-square rounded-2xl overflow-hidden card-elevated cursor-pointer hover:scale-105 transition-transform animate-scale-in"
                >
                  <img
                    src={match.image}
                    alt={match.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className="absolute bottom-2 left-2 right-2">
                    <p className="text-white font-semibold text-sm truncate">
                      {match.name}
                    </p>
                    <p className="text-white/75 text-xs">{match.matchDate}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <BottomNav />
    </div>
  );
};

export default Matches;
