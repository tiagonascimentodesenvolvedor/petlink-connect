import { Menu, PawPrint } from "lucide-react";
import { Button } from "@/components/ui/button";

interface HeaderProps {
  onMenuClick: () => void;
}

const Header = ({ onMenuClick }: HeaderProps) => {
  return (
    <header className="sticky top-0 bg-background/80 backdrop-blur-lg border-b border-border z-40">
      <div className="max-w-md mx-auto px-4 py-3 flex items-center justify-between">
        <Button variant="ghost" size="icon" onClick={onMenuClick}>
          <Menu className="w-6 h-6" />
        </Button>
        
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-gradient-to-r from-primary to-accent flex items-center justify-center">
            <PawPrint className="w-5 h-5 text-primary-foreground" />
          </div>
          <span className="text-lg font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            PetMatch
          </span>
        </div>
        
        <div className="w-10" /> {/* Spacer for centering */}
      </div>
    </header>
  );
};

export default Header;
