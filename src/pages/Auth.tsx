import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Heart, Loader2 } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { toast } from "@/hooks/use-toast";
import { z } from "zod";

const emailSchema = z.string().email("E-mail inválido");
const passwordSchema = z.string().min(6, "Senha deve ter pelo menos 6 caracteres");
const nameSchema = z.string().min(2, "Nome deve ter pelo menos 2 caracteres");

const Auth = () => {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [ownerName, setOwnerName] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const { user, signIn, signUp } = useAuth();

  // Redirect if already logged in
  useEffect(() => {
    if (user) {
      navigate("/discover");
    }
  }, [user, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      // Validate email
      const emailResult = emailSchema.safeParse(email);
      if (!emailResult.success) {
        toast({
          title: "Erro de validação",
          description: emailResult.error.errors[0].message,
          variant: "destructive",
        });
        setIsLoading(false);
        return;
      }

      // Validate password
      const passwordResult = passwordSchema.safeParse(password);
      if (!passwordResult.success) {
        toast({
          title: "Erro de validação",
          description: passwordResult.error.errors[0].message,
          variant: "destructive",
        });
        setIsLoading(false);
        return;
      }

      if (isSignUp) {
        // Validate name
        const nameResult = nameSchema.safeParse(ownerName);
        if (!nameResult.success) {
          toast({
            title: "Erro de validação",
            description: nameResult.error.errors[0].message,
            variant: "destructive",
          });
          setIsLoading(false);
          return;
        }

        // Validate confirm password
        if (password !== confirmPassword) {
          toast({
            title: "Erro de validação",
            description: "As senhas não coincidem",
            variant: "destructive",
          });
          setIsLoading(false);
          return;
        }

        const { error } = await signUp(email, password, ownerName);
        
        if (error) {
          let message = "Erro ao criar conta";
          if (error.message.includes("already registered")) {
            message = "Este e-mail já está cadastrado";
          }
          toast({
            title: "Erro",
            description: message,
            variant: "destructive",
          });
        } else {
          toast({
            title: "Conta criada!",
            description: "Bem-vindo ao PetMatch!",
          });
          navigate("/discover");
        }
      } else {
        const { error } = await signIn(email, password);
        
        if (error) {
          let message = "Erro ao fazer login";
          if (error.message.includes("Invalid login credentials")) {
            message = "E-mail ou senha incorretos";
          }
          toast({
            title: "Erro",
            description: message,
            variant: "destructive",
          });
        } else {
          navigate("/discover");
        }
      }
    } catch (error) {
      toast({
        title: "Erro",
        description: "Ocorreu um erro inesperado",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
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
                  placeholder="Seu Nome"
                  value={ownerName}
                  onChange={(e) => setOwnerName(e.target.value)}
                  className="bg-background border-border rounded-xl py-6"
                  required
                  disabled={isLoading}
                />
              </div>
            )}

            <div>
              <Input
                type="email"
                placeholder="E-mail"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-background border-border rounded-xl py-6"
                required
                disabled={isLoading}
              />
            </div>

            <div>
              <Input
                type="password"
                placeholder="Senha"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="bg-background border-border rounded-xl py-6"
                required
                disabled={isLoading}
              />
            </div>

            {isSignUp && (
              <div>
                <Input
                  type="password"
                  placeholder="Confirmar Senha"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="bg-background border-border rounded-xl py-6"
                  required
                  disabled={isLoading}
                />
              </div>
            )}

            <Button
              type="submit"
              disabled={isLoading}
              className="w-full gradient-primary text-white font-semibold py-6 rounded-xl glow-effect hover:scale-105 transition-transform"
            >
              {isLoading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : isSignUp ? (
                "Cadastrar"
              ) : (
                "Entrar"
              )}
            </Button>
          </form>

          <div className="mt-6 text-center">
            <button
              onClick={() => setIsSignUp(!isSignUp)}
              className="text-primary hover:text-primary-glow transition-colors"
              disabled={isLoading}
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
