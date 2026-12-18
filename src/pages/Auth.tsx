import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Heart, Loader2 } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { toast } from "@/hooks/use-toast";
import { z } from "zod";
import { supabase } from "@/integrations/supabase/client";
import { lovable } from "@/integrations/lovable/index";
import { LovableMark } from "@lovable.dev/cloud-auth-js/react";

const emailSchema = z.string().email("E-mail inválido");
const passwordSchema = z.string().min(6, "Senha deve ter pelo menos 6 caracteres");
const nameSchema = z.string().min(2, "Nome deve ter pelo menos 2 caracteres");

const Auth = () => {
  const [confirmationSent, setConfirmationSent] = useState(false);
  const [forgotPassword, setForgotPassword] = useState(false);
  const [notice, setNotice] = useState("");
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
    setNotice("");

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

      if (forgotPassword) {
        const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), {
          redirectTo: `${window.location.origin}/reset-password`,
        });
        setNotice(error ? "Não foi possível enviar o link. Tente novamente mais tarde." : "Se houver uma conta com esse e-mail, você receberá um link para redefinir a senha.");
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

        const { error, needsConfirmation } = await signUp(email.trim(), password, ownerName.trim());
        
        if (error) {
          let message = "Erro ao criar conta";
          if (error.message.includes("already registered")) {
            message = "Este e-mail já está cadastrado";
          }
          setNotice(message);
          toast({
            title: "Erro",
            description: message,
            variant: "destructive",
          });
        } else {
          if (needsConfirmation) {
            setConfirmationSent(true);
          }
          // Only the validated auth session above can redirect to Discover.
        }
      } else {
        const { error } = await signIn(email, password);
        
        if (error) {
          let message = "Erro ao fazer login";
          if (error.message.includes("Email not confirmed")) message = "Confirme seu e-mail antes de entrar.";
          if (error.message.includes("Invalid login credentials")) {
            message = "E-mail ou senha incorretos";
          }
          setNotice(message);
          toast({
            title: "Erro",
            description: message,
            variant: "destructive",
          });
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

  const socialSignIn = async (provider: "google" | "lovable") => {
    setIsLoading(true);
    setNotice("");
    try {
      const result = await lovable.auth.signInWithOAuth(provider, { redirect_uri: `${window.location.origin}/auth` });
      if (result.error) setNotice("Não foi possível entrar. Tente novamente.");
    } catch { setNotice("Não foi possível entrar. Tente novamente."); }
    finally { setIsLoading(false); }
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
            {forgotPassword ? "Recuperar senha" : confirmationSent ? "Confirme seu e-mail" : isSignUp ? "Criar Conta" : "Bem-vindo de Volta"}
          </h2>

          {notice && <p role="status" className="mb-4 text-sm text-center text-muted-foreground">{notice}</p>}
          {confirmationSent ? <div className="space-y-4 text-center">
            <p className="text-muted-foreground">Enviamos um link para {email}. Confirme seu e-mail antes de entrar. Confira também a pasta de spam.</p>
            <Button className="w-full" variant="outline" onClick={() => { setConfirmationSent(false); setIsSignUp(false); }}>Voltar para entrar</Button>
          </div> : <form onSubmit={handleSubmit} className="space-y-4">
            {isSignUp && !forgotPassword && (
              <div>
                <Input
                  type="text"
                  aria-label="Seu Nome"
                  autoComplete="name"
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
                aria-label="E-mail"
                autoComplete="email"
                placeholder="E-mail"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-background border-border rounded-xl py-6"
                required
                disabled={isLoading}
              />
            </div>

            {!forgotPassword && <div>
              <Input
                aria-label="Senha"
                autoComplete={isSignUp ? "new-password" : "current-password"}
                type="password"
                placeholder="Senha"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="bg-background border-border rounded-xl py-6"
                required
                disabled={isLoading}
              />
            </div>}

            {isSignUp && !forgotPassword && (
              <div>
                <Input
                  aria-label="Confirmar Senha"
                  autoComplete="new-password"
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
              ) : forgotPassword ? (
                "Enviar link de recuperação"
              ) : isSignUp ? (
                "Cadastrar"
              ) : (
                "Entrar"
              )}
            </Button>
          </form>}
          {!isSignUp && !confirmationSent && !forgotPassword && <Button type="button" variant="link" className="w-full mt-2" onClick={() => { setForgotPassword(true); setNotice(""); }}>Esqueci minha senha</Button>}
          {!confirmationSent && !forgotPassword && <div className="space-y-3 mt-5">
            <p className="text-center text-sm text-muted-foreground">ou continue com</p>
            <Button type="button" variant="outline" disabled={isLoading} onClick={() => socialSignIn("google")} className="w-full gap-2.5 bg-[#131314] border-[#8E918F] text-[#E3E3E3] font-medium">
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24"><path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"/><path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"/><path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"/></svg>
              Continuar com Google
            </Button>
            <Button type="button" variant="outline" disabled={isLoading} onClick={() => socialSignIn("lovable")} className="w-full gap-2.5"><LovableMark className="w-[18px] h-[18px]" />Continuar com Lovable</Button>
          </div>}

          <div className="mt-6 text-center">
            <button
              onClick={() => { setIsSignUp(forgotPassword ? false : !isSignUp); setForgotPassword(false); setConfirmationSent(false); setNotice(""); }}
              className="text-primary hover:text-primary-glow transition-colors"
              disabled={isLoading}
            >
              {forgotPassword ? "Voltar para entrar" : isSignUp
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
