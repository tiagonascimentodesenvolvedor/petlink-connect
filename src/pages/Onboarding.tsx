import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Heart, MessageCircle, MapPin, Sparkles } from "lucide-react";

const onboardingSteps = [
  {
    icon: Heart,
    title: "Find Your Pet's Perfect Match",
    description: "It's easy to find a soul mate nearby & around you",
    color: "text-primary",
  },
  {
    icon: MessageCircle,
    title: "Connect & Share",
    description: "You can share, chat, and video call with your match",
    color: "text-accent",
  },
  {
    icon: MapPin,
    title: "Discover Nearby Pets",
    description: "Meet adorable pets in your area looking for friends",
    color: "text-primary-glow",
  },
  {
    icon: Sparkles,
    title: "Start Your Journey",
    description: "Don't wait anymore, find your soul mate right now!",
    color: "text-accent",
  },
];

const Onboarding = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const navigate = useNavigate();

  const handleNext = () => {
    if (currentStep < onboardingSteps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      navigate("/auth");
    }
  };

  const handleSkip = () => {
    navigate("/auth");
  };

  const step = onboardingSteps[currentStep];
  const Icon = step.icon;

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-between p-4 sm:p-6 pt-safe pb-safe overflow-hidden relative">
      {/* Animated background gradient */}
      <div className="absolute inset-0 gradient-hero opacity-10 blur-3xl"></div>
      
      {/* Skip button */}
      <div className="w-full max-w-md flex justify-end z-10">
        <Button
          variant="ghost"
          onClick={handleSkip}
          className="text-muted-foreground hover:text-foreground"
        >
          Skip
        </Button>
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col items-center justify-center z-10 animate-fade-in">
        <div className={`mb-8 sm:mb-12 animate-float ${step.color}`}>
          <div className="relative">
            <div className="absolute inset-0 blur-2xl opacity-50 rounded-full bg-primary"></div>
            <Icon className="w-24 h-24 sm:w-32 sm:h-32 relative z-10" strokeWidth={1.5} />
          </div>
        </div>

        <h1 className="text-3xl sm:text-4xl font-bold text-center mb-4 text-gradient animate-slide-up px-2">
          {step.title}
        </h1>
        
        <p className="text-base sm:text-lg text-muted-foreground text-center max-w-sm animate-slide-up px-4" style={{ animationDelay: "0.1s" }}>
          {step.description}
        </p>
      </div>

      {/* Progress dots */}
      <div className="flex gap-2 mb-8 z-10">
        {onboardingSteps.map((_, index) => (
          <div
            key={index}
            className={`h-2 rounded-full transition-all duration-300 ${
              index === currentStep
                ? "w-8 bg-primary"
                : "w-2 bg-muted"
            }`}
          />
        ))}
      </div>

      {/* Next button */}
      <div className="w-full max-w-md z-10">
        <Button
          onClick={handleNext}
          className="w-full gradient-primary text-white font-semibold py-6 rounded-2xl glow-effect hover:scale-105 transition-transform"
        >
          {currentStep === onboardingSteps.length - 1 ? "Get Started" : "Next"}
        </Button>
      </div>
    </div>
  );
};

export default Onboarding;
