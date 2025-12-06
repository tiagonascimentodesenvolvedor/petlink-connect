import { ArrowLeft, Mail, Phone, Lock, Trash2, ChevronRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { toast } from "@/hooks/use-toast";

const Account = () => {
  const navigate = useNavigate();

  const accountItems = [
    {
      icon: Mail,
      label: "Email",
      description: "usuario@email.com",
      action: () => toast({ title: "Alterar email", description: "Funcionalidade em desenvolvimento" }),
    },
    {
      icon: Phone,
      label: "Telefone",
      description: "Não cadastrado",
      action: () => toast({ title: "Adicionar telefone", description: "Funcionalidade em desenvolvimento" }),
    },
    {
      icon: Lock,
      label: "Alterar Senha",
      description: "Última alteração há 30 dias",
      action: () => toast({ title: "Alterar senha", description: "Funcionalidade em desenvolvimento" }),
    },
  ];

  const handleDeleteAccount = () => {
    toast({
      title: "Excluir conta",
      description: "Esta ação não pode ser desfeita. Funcionalidade em desenvolvimento.",
      variant: "destructive",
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
            {accountItems.map((item, index) => (
              <button
                key={item.label}
                onClick={item.action}
                className={`w-full flex items-center gap-4 p-4 hover:bg-muted/50 transition-colors ${
                  index !== accountItems.length - 1 ? "border-b border-border" : ""
                }`}
              >
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <item.icon className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1 text-left">
                  <p className="font-medium">{item.label}</p>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </div>
                <ChevronRight className="w-5 h-5 text-muted-foreground" />
              </button>
            ))}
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
    </div>
  );
};

export default Account;