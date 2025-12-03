import { Home, Heart, MessageCircle, User } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";

const BottomNav = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { icon: Home, path: "/discover", label: "Descobrir" },
    { icon: Heart, path: "/matches", label: "Matches" },
    { icon: MessageCircle, path: "/messages", label: "Mensagens" },
    { icon: User, path: "/profile", label: "Perfil" },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-card border-t border-border z-40 pb-safe">
      <div className="max-w-md mx-auto flex justify-around items-center py-3 sm:py-4 px-4 sm:px-6">
        {navItems.map(({ icon: Icon, path, label }) => {
          const isActive = location.pathname === path;
          return (
            <button
              key={path}
              onClick={() => navigate(path)}
              className={`flex flex-col items-center gap-1 transition-all ${
                isActive ? "text-primary" : "text-muted-foreground"
              }`}
            >
              <Icon
                className={`w-6 h-6 ${isActive ? "fill-primary" : ""}`}
                strokeWidth={isActive ? 2 : 1.5}
              />
              <span className="text-xs font-medium">{label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default BottomNav;
