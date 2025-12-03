import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Heart } from "lucide-react";

const Auth = () => {
  const [isSignUp, setIsSignUp] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // For demo purposes, navigate directly to discover
    navigate("/discover");
  };

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4 sm:p-6 pt-safe pb-safe relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 gradient-hero opacity-5 blur-3xl"></div>

      <div className="w-full max-w-md z-10 animate-fade-in">
        {/* Logo */}
        <div className="flex flex-col items-center mb-8 sm:mb-12">
          <div className="relative mb-4">
            <Heart className="w-16 h-16 sm:w-20 sm:h-20 text-primary fill-primary animate-pulse-glow" />
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-gradient">PetMatch</h1>
          <p className="text-muted-foreground mt-2 text-sm sm:text-base text-center">Encontre o companheiro perfeito para seu pet</p>
        </div>

        {/* Auth form */}
        <div className="bg-card rounded-2xl sm:rounded-3xl p-6 sm:p-8 card-elevated">
          <h2 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6 text-center">
            {isSignUp ? "Criar Conta" : "Bem-vindo de Volta"}
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            {isSignUp && (
              <div>
                <Input
                  type="text"
                  placeholder="Nome"
                  className="bg-background border-border rounded-xl py-6"
                  required
                />
              </div>
            )}

            <div>
              <Input
                type="email"
                placeholder="E-mail"
                className="bg-background border-border rounded-xl py-6"
                required
              />
            </div>

            <div>
              <Input
                type="password"
                placeholder="Senha"
                className="bg-background border-border rounded-xl py-6"
                required
              />
            </div>

            {isSignUp && (
              <div>
                <Input
                  type="password"
                  placeholder="Confirmar Senha"
                  className="bg-background border-border rounded-xl py-6"
                  required
                />
              </div>
            )}

            <Button
              type="submit"
              className="w-full gradient-primary text-white font-semibold py-6 rounded-xl glow-effect hover:scale-105 transition-transform"
            >
              {isSignUp ? "Cadastrar" : "Entrar"}
            </Button>
          </form>

          <div className="mt-6">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-border"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4 bg-card text-muted-foreground">Ou continue com</span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 mt-6">
              {["Google", "Facebook", "Apple"].map((provider) => (
                <Button
                  key={provider}
                  variant="outline"
                  className="border-border hover:border-primary transition-colors rounded-xl py-6"
                  onClick={() => navigate("/discover")}
                >
                  {provider}
                </Button>
              ))}
            </div>
          </div>

          <div className="mt-6 text-center">
            <button
              onClick={() => setIsSignUp(!isSignUp)}
              className="text-primary hover:text-primary-glow transition-colors"
            >
              {isSignUp
                ? "Já tem uma conta? Entrar"
                : "Não tem uma conta? Cadastre-se"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Auth;
