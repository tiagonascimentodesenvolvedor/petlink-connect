import { MapPin, ArrowLeft, Bell, Shield, Globe, Moon, HelpCircle, LogOut, ChevronRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import { useState } from "react";
import { toast } from "@/hooks/use-toast";

const Settings = () => {
  const navigate = useNavigate();
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(true);
  const [searchRadius, setSearchRadius] = useState(() => {
    const saved = localStorage.getItem('petmatch-search-radius');
    return saved ? parseInt(saved, 10) : 25;
  });

  const handleRadiusChange = (value: number[]) => {
    const newRadius = value[0];
    setSearchRadius(newRadius);
    localStorage.setItem('petmatch-search-radius', newRadius.toString());
  };

  const settingsGroups = [
    {
      title: "Busca",
      items: [
        {
          icon: MapPin,
          label: "Raio de Busca",
          description: `Encontre pets em até ${searchRadius}km de distância`,
          type: "slider" as const,
          value: searchRadius,
          onChange: handleRadiusChange,
        },
      ],
    },
    {
      title: "Preferências",
      items: [
        {
          icon: Bell,
          label: "Notificações",
          description: "Receba alertas de matches e mensagens",
          type: "toggle" as const,
          value: notifications,
          onChange: setNotifications,
        },
        {
          icon: Moon,
          label: "Modo Escuro",
          description: "Tema escuro para o aplicativo",
          type: "toggle" as const,
          value: darkMode,
          onChange: setDarkMode,
        },
        {
          icon: Globe,
          label: "Idioma",
          description: "Português (Brasil)",
          type: "link" as const,
          onClick: () => toast({ title: "Em breve", description: "Opção de idioma em desenvolvimento" }),
        },
      ],
    },
    {
      title: "Conta",
      items: [
        {
          icon: Shield,
          label: "Privacidade",
          description: "Configurações de privacidade e segurança",
          type: "link" as const,
          onClick: () => toast({ title: "Em breve", description: "Configurações de privacidade em desenvolvimento" }),
        },
        {
          icon: HelpCircle,
          label: "Ajuda e Suporte",
          description: "Central de ajuda e FAQ",
          type: "link" as const,
          onClick: () => toast({ title: "Em breve", description: "Central de ajuda em desenvolvimento" }),
        },
      ],
    },
  ];

  const handleLogout = () => {
    toast({
      title: "Saindo...",
      description: "Você foi desconectado com sucesso",
    });
    navigate("/auth");
  };

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <div className="sticky top-0 bg-background/80 backdrop-blur-lg border-b border-border z-10">
        <div className="max-w-md mx-auto px-4 py-4 flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <h1 className="text-xl font-bold">Configurações</h1>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-md mx-auto px-4 py-6 space-y-6">
        {settingsGroups.map((group) => (
          <div key={group.title} className="space-y-3">
            <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider px-1">
              {group.title}
            </h2>
            <div className="bg-card rounded-2xl border border-border overflow-hidden">
              {group.items.map((item, index) => (
                <div
                  key={item.label}
                  className={`flex items-center justify-between p-4 ${
                    index !== group.items.length - 1 ? "border-b border-border" : ""
                  } ${item.type === "link" ? "cursor-pointer hover:bg-muted/50 transition-colors" : ""}`}
                  onClick={item.type === "link" ? item.onClick : undefined}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-muted flex items-center justify-center">
                      <item.icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium">{item.label}</p>
                      <p className="text-sm text-muted-foreground">{item.description}</p>
                    </div>
                  </div>
                  {item.type === "toggle" ? (
                    <Switch
                      checked={item.value}
                      onCheckedChange={item.onChange}
                    />
                  ) : item.type === "slider" ? (
                    <div className="w-32">
                      <Slider
                        value={[item.value as number]}
                        onValueChange={item.onChange as (value: number[]) => void}
                        min={5}
                        max={100}
                        step={5}
                        className="w-full"
                      />
                    </div>
                  ) : (
                    <ChevronRight className="w-5 h-5 text-muted-foreground" />
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}

        {/* Logout Button */}
        <Button
          variant="destructive"
          className="w-full mt-8"
          onClick={handleLogout}
        >
          <LogOut className="w-4 h-4 mr-2" />
          Sair da Conta
        </Button>

        {/* Version */}
        <p className="text-center text-sm text-muted-foreground pt-4">
          Versão 1.0.0
        </p>
      </div>
    </div>
  );
};

export default Settings;
