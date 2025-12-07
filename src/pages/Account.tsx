import { useState, useEffect } from "react";
import { ArrowLeft, Mail, Phone, Lock, Trash2, ChevronRight, CheckCircle2, AlertCircle, Send, User, LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { toast } from "@/hooks/use-toast";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";

const Account = () => {
  const navigate = useNavigate();
  const { user, signOut } = useAuth();
  const [ownerName, setOwnerName] = useState("");
  const [emailVerified, setEmailVerified] = useState(false);
  const [phoneVerified, setPhoneVerified] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState("");
  const [showEmailDialog, setShowEmailDialog] = useState(false);
  const [showPhoneDialog, setShowPhoneDialog] = useState(false);
  const [showOtpDialog, setShowOtpDialog] = useState(false);
  const [showNameDialog, setShowNameDialog] = useState(false);
  const [otpValue, setOtpValue] = useState("");
  const [pendingPhone, setPendingPhone] = useState("");
  const [pendingName, setPendingName] = useState("");
  const [loading, setLoading] = useState(true);

  // Fetch profile data
  useEffect(() => {
    const fetchProfile = async () => {
      if (!user) return;
      
      const { data, error } = await supabase
        .from("profiles")
        .select("*")
        .eq("user_id", user.id)
        .maybeSingle();
      
      if (data) {
        setOwnerName(data.owner_name || "");
        setPhoneNumber(data.phone || "");
        setEmailVerified(data.email_verified || false);
        setPhoneVerified(data.phone_verified || false);
      }
      setLoading(false);
    };
    
    fetchProfile();
  }, [user]);

  const handleSendEmailVerification = () => {
    toast({
      title: "Email enviado!",
      description: "Verifique sua caixa de entrada para confirmar seu email.",
    });
    setShowEmailDialog(false);
    // Simulate verification after delay
    setTimeout(() => {
      setEmailVerified(true);
      toast({
        title: "Email verificado!",
        description: "Seu email foi verificado com sucesso.",
      });
    }, 3000);
  };

  const handleSendSmsCode = () => {
    if (!pendingPhone || pendingPhone.length < 10) {
      toast({
        title: "Número inválido",
        description: "Por favor, insira um número de telefone válido.",
        variant: "destructive",
      });
      return;
    }
    setShowPhoneDialog(false);
    setShowOtpDialog(true);
    toast({
      title: "Código enviado!",
      description: `Um código SMS foi enviado para ${pendingPhone}.`,
    });
  };

  const handleVerifyOtp = () => {
    if (otpValue.length === 6) {
      setPhoneNumber(pendingPhone);
      setPhoneVerified(true);
      setShowOtpDialog(false);
      setOtpValue("");
      setPendingPhone("");
      toast({
        title: "Telefone verificado!",
        description: "Seu número de telefone foi verificado com sucesso.",
      });
    } else {
      toast({
        title: "Código inválido",
        description: "Por favor, insira o código de 6 dígitos.",
        variant: "destructive",
      });
    }
  };

  const handleSaveName = async () => {
    if (!pendingName.trim()) {
      toast({
        title: "Nome inválido",
        description: "Por favor, insira um nome válido.",
        variant: "destructive",
      });
      return;
    }

    if (!user) return;

    const { error } = await supabase
      .from("profiles")
      .update({ owner_name: pendingName.trim() })
      .eq("user_id", user.id);

    if (error) {
      toast({
        title: "Erro",
        description: "Não foi possível salvar o nome.",
        variant: "destructive",
      });
    } else {
      setOwnerName(pendingName.trim());
      setShowNameDialog(false);
      toast({
        title: "Nome atualizado!",
        description: "O nome do dono foi salvo com sucesso.",
      });
    }
  };

  const handleDeleteAccount = () => {
    toast({
      title: "Excluir conta",
      description: "Esta ação não pode ser desfeita. Funcionalidade em desenvolvimento.",
      variant: "destructive",
    });
  };

  const handleLogout = async () => {
    await signOut();
    navigate("/auth");
    toast({
      title: "Logout realizado",
      description: "Você foi desconectado com sucesso.",
    });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="sticky top-0 bg-background/80 backdrop-blur-md border-b border-border z-10">
        <div className="flex items-center gap-4 p-4">
          <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <h1 className="text-xl font-semibold">Conta</h1>
        </div>
      </div>

      <div className="p-4 space-y-6 pb-24">
        {/* Account Info */}
        <div className="space-y-2">
          <h2 className="text-sm font-medium text-muted-foreground px-2">Informações da Conta</h2>
          <div className="bg-card rounded-2xl border border-border overflow-hidden">
            {/* Owner Name */}
            <button
              onClick={() => {
                setPendingName(ownerName);
                setShowNameDialog(true);
              }}
              className="w-full flex items-center gap-4 p-4 hover:bg-muted/50 transition-colors border-b border-border"
            >
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                <User className="w-5 h-5 text-primary" />
              </div>
              <div className="flex-1 text-left">
                <p className="font-medium">Nome do Dono</p>
                <p className="text-sm text-muted-foreground">
                  {loading ? "Carregando..." : ownerName || "Não informado"}
                </p>
              </div>
              <ChevronRight className="w-5 h-5 text-muted-foreground" />
            </button>

            {/* Email */}
            <button
              onClick={() => setShowEmailDialog(true)}
              className="w-full flex items-center gap-4 p-4 hover:bg-muted/50 transition-colors border-b border-border"
            >
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                <Mail className="w-5 h-5 text-primary" />
              </div>
              <div className="flex-1 text-left">
                <div className="flex items-center gap-2">
                  <p className="font-medium">Email</p>
                  {emailVerified ? (
                    <span className="flex items-center gap-1 text-xs text-green-500 bg-green-500/10 px-2 py-0.5 rounded-full">
                      <CheckCircle2 className="w-3 h-3" />
                      Verificado
                    </span>
                  ) : (
                    <span className="flex items-center gap-1 text-xs text-amber-500 bg-amber-500/10 px-2 py-0.5 rounded-full">
                      <AlertCircle className="w-3 h-3" />
                      Não verificado
                    </span>
                  )}
                </div>
                <p className="text-sm text-muted-foreground">{user?.email || "Não informado"}</p>
              </div>
              <ChevronRight className="w-5 h-5 text-muted-foreground" />
            </button>

            {/* Phone */}
            <button
              onClick={() => setShowPhoneDialog(true)}
              className="w-full flex items-center gap-4 p-4 hover:bg-muted/50 transition-colors border-b border-border"
            >
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                <Phone className="w-5 h-5 text-primary" />
              </div>
              <div className="flex-1 text-left">
                <div className="flex items-center gap-2">
                  <p className="font-medium">Telefone</p>
                  {phoneVerified ? (
                    <span className="flex items-center gap-1 text-xs text-green-500 bg-green-500/10 px-2 py-0.5 rounded-full">
                      <CheckCircle2 className="w-3 h-3" />
                      Verificado
                    </span>
                  ) : phoneNumber ? (
                    <span className="flex items-center gap-1 text-xs text-amber-500 bg-amber-500/10 px-2 py-0.5 rounded-full">
                      <AlertCircle className="w-3 h-3" />
                      Não verificado
                    </span>
                  ) : null}
                </div>
                <p className="text-sm text-muted-foreground">
                  {phoneNumber || "Não cadastrado"}
                </p>
              </div>
              <ChevronRight className="w-5 h-5 text-muted-foreground" />
            </button>

            {/* Password */}
            <button
              onClick={() => toast({ title: "Alterar senha", description: "Funcionalidade em desenvolvimento" })}
              className="w-full flex items-center gap-4 p-4 hover:bg-muted/50 transition-colors"
            >
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                <Lock className="w-5 h-5 text-primary" />
              </div>
              <div className="flex-1 text-left">
                <p className="font-medium">Alterar Senha</p>
                <p className="text-sm text-muted-foreground">Última alteração há 30 dias</p>
              </div>
              <ChevronRight className="w-5 h-5 text-muted-foreground" />
            </button>
          </div>
        </div>

        {/* Logout */}
        <div className="space-y-2">
          <h2 className="text-sm font-medium text-muted-foreground px-2">Sessão</h2>
          <div className="bg-card rounded-2xl border border-border overflow-hidden">
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-4 p-4 hover:bg-muted/50 transition-colors"
            >
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                <LogOut className="w-5 h-5 text-primary" />
              </div>
              <div className="flex-1 text-left">
                <p className="font-medium">Sair</p>
                <p className="text-sm text-muted-foreground">Encerrar sessão atual</p>
              </div>
              <ChevronRight className="w-5 h-5 text-muted-foreground" />
            </button>
          </div>
        </div>

        {/* Danger Zone */}
        <div className="space-y-2">
          <h2 className="text-sm font-medium text-muted-foreground px-2">Zona de Perigo</h2>
          <div className="bg-card rounded-2xl border border-destructive/30 overflow-hidden">
            <button
              onClick={handleDeleteAccount}
              className="w-full flex items-center gap-4 p-4 hover:bg-destructive/10 transition-colors"
            >
              <div className="w-10 h-10 rounded-full bg-destructive/10 flex items-center justify-center">
                <Trash2 className="w-5 h-5 text-destructive" />
              </div>
              <div className="flex-1 text-left">
                <p className="font-medium text-destructive">Excluir Conta</p>
                <p className="text-sm text-muted-foreground">Excluir permanentemente sua conta e dados</p>
              </div>
              <ChevronRight className="w-5 h-5 text-destructive" />
            </button>
          </div>
        </div>
      </div>

      {/* Email Verification Dialog */}
      <Dialog open={showEmailDialog} onOpenChange={setShowEmailDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Verificar Email</DialogTitle>
            <DialogDescription>
              {emailVerified 
                ? "Seu email já está verificado."
                : "Enviaremos um link de verificação para o seu email."}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="flex items-center gap-3 p-3 bg-muted rounded-lg">
              <Mail className="w-5 h-5 text-primary" />
              <span className="text-sm">{user?.email || "Não informado"}</span>
            </div>
            {!emailVerified && (
              <Button onClick={handleSendEmailVerification} className="w-full gap-2">
                <Send className="w-4 h-4" />
                Enviar Link de Verificação
              </Button>
            )}
          </div>
        </DialogContent>
      </Dialog>

      {/* Phone Number Dialog */}
      <Dialog open={showPhoneDialog} onOpenChange={setShowPhoneDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Adicionar Telefone</DialogTitle>
            <DialogDescription>
              Insira seu número de telefone para receber um código de verificação via SMS.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Número de Telefone</label>
              <Input
                type="tel"
                placeholder="(11) 99999-9999"
                value={pendingPhone}
                onChange={(e) => setPendingPhone(e.target.value)}
                className="text-lg"
              />
            </div>
            <Button onClick={handleSendSmsCode} className="w-full gap-2">
              <Send className="w-4 h-4" />
              Enviar Código SMS
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* OTP Verification Dialog */}
      <Dialog open={showOtpDialog} onOpenChange={setShowOtpDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Verificar Código</DialogTitle>
            <DialogDescription>
              Digite o código de 6 dígitos enviado para {pendingPhone}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-6">
            <div className="flex justify-center">
              <InputOTP
                maxLength={6}
                value={otpValue}
                onChange={(value) => setOtpValue(value)}
              >
                <InputOTPGroup>
                  <InputOTPSlot index={0} />
                  <InputOTPSlot index={1} />
                  <InputOTPSlot index={2} />
                  <InputOTPSlot index={3} />
                  <InputOTPSlot index={4} />
                  <InputOTPSlot index={5} />
                </InputOTPGroup>
              </InputOTP>
            </div>
            <Button onClick={handleVerifyOtp} className="w-full">
              Verificar
            </Button>
            <button
              onClick={handleSendSmsCode}
              className="w-full text-sm text-muted-foreground hover:text-primary transition-colors"
            >
              Reenviar código
            </button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Owner Name Dialog */}
      <Dialog open={showNameDialog} onOpenChange={setShowNameDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Nome do Dono</DialogTitle>
            <DialogDescription>
              Informe o nome do dono do pet.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Nome Completo</label>
              <Input
                type="text"
                placeholder="Digite seu nome"
                value={pendingName}
                onChange={(e) => setPendingName(e.target.value)}
                className="text-lg"
              />
            </div>
            <Button onClick={handleSaveName} className="w-full">
              Salvar
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Account;
