import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { ArrowLeft, Camera, X, Plus } from "lucide-react";
import { toast } from "@/hooks/use-toast";

const initialImages = [
  "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=800&q=80",
  "https://images.unsplash.com/photo-1552053831-71594a27632d?w=800&q=80",
  "https://images.unsplash.com/photo-1561037404-61cd46aa615b?w=800&q=80",
  "https://images.unsplash.com/photo-1598133894008-61f7fdb8cc3a?w=800&q=80",
];

const availableInterests = [
  "Brincar", "Nadar", "Petiscos", "Buscar", "Caminhadas", 
  "Correr", "Dormir", "Socializar", "Treinamento", "Parques"
];

const EditProfile = () => {
  const navigate = useNavigate();
  const [images, setImages] = useState<string[]>(initialImages);
  const [name, setName] = useState("Charlie");
  const [age, setAge] = useState("3");
  const [breed, setBreed] = useState("Golden Retriever");
  const [location, setLocation] = useState("São Paulo, SP");
  const [about, setAbout] = useState(
    "Filhote amigável e cheio de energia que adora fazer novos amigos! Sempre pronto para aventuras e carinho na barriga."
  );
  const [interests, setInterests] = useState<string[]>(["Brincar", "Nadar", "Petiscos", "Buscar", "Caminhadas"]);
  const [lookingFor, setLookingFor] = useState("Amigos para Brincar");

  const handleRemoveImage = (index: number) => {
    if (images.length > 1) {
      setImages(images.filter((_, i) => i !== index));
    } else {
      toast({
        title: "Atenção",
        description: "Você precisa ter pelo menos uma foto.",
        variant: "destructive",
      });
    }
  };

  const handleAddImage = () => {
    toast({
      title: "Em breve",
      description: "Upload de fotos será habilitado em breve!",
    });
  };

  const toggleInterest = (interest: string) => {
    if (interests.includes(interest)) {
      setInterests(interests.filter((i) => i !== interest));
    } else if (interests.length < 5) {
      setInterests([...interests, interest]);
    } else {
      toast({
        title: "Limite atingido",
        description: "Você pode selecionar no máximo 5 interesses.",
      });
    }
  };

  const handleSave = () => {
    toast({
      title: "Perfil atualizado!",
      description: "Suas alterações foram salvas com sucesso.",
    });
    navigate("/profile");
  };

  return (
    <div className="min-h-screen bg-background pb-8">
      {/* Header */}
      <div className="sticky top-0 z-50 bg-background/95 backdrop-blur-md border-b border-border">
        <div className="flex items-center justify-between p-4 pt-safe">
          <Button variant="ghost" size="icon" onClick={() => navigate("/profile")}>
            <ArrowLeft className="w-6 h-6" />
          </Button>
          <h1 className="text-lg font-semibold">Editar Perfil</h1>
          <Button variant="ghost" className="text-primary font-semibold" onClick={handleSave}>
            Salvar
          </Button>
        </div>
      </div>

      <div className="p-4 space-y-6">
        {/* Photos Section */}
        <div>
          <Label className="text-base font-semibold mb-3 block">Fotos</Label>
          <div className="grid grid-cols-3 gap-2">
            {images.map((image, index) => (
              <div key={index} className="relative aspect-square rounded-xl overflow-hidden group">
                <img
                  src={image}
                  alt={`Foto ${index + 1}`}
                  className="w-full h-full object-cover"
                />
                <button
                  onClick={() => handleRemoveImage(index)}
                  className="absolute top-1 right-1 w-6 h-6 bg-black/60 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <X className="w-4 h-4 text-white" />
                </button>
                {index === 0 && (
                  <div className="absolute bottom-0 left-0 right-0 bg-primary/90 text-primary-foreground text-xs py-1 text-center">
                    Principal
                  </div>
                )}
              </div>
            ))}
            {images.length < 6 && (
              <button
                onClick={handleAddImage}
                className="aspect-square rounded-xl border-2 border-dashed border-muted-foreground/30 flex flex-col items-center justify-center gap-1 hover:border-primary/50 transition-colors"
              >
                <Plus className="w-6 h-6 text-muted-foreground" />
                <span className="text-xs text-muted-foreground">Adicionar</span>
              </button>
            )}
          </div>
          <p className="text-xs text-muted-foreground mt-2">
            Adicione até 6 fotos. A primeira será sua foto principal.
          </p>
        </div>

        {/* Basic Info */}
        <div className="space-y-4">
          <div>
            <Label htmlFor="name">Nome do Pet</Label>
            <Input
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-1.5"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="age">Idade (anos)</Label>
              <Input
                id="age"
                type="number"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                className="mt-1.5"
              />
            </div>
            <div>
              <Label htmlFor="breed">Raça</Label>
              <Input
                id="breed"
                value={breed}
                onChange={(e) => setBreed(e.target.value)}
                className="mt-1.5"
              />
            </div>
          </div>

          <div>
            <Label htmlFor="location">Localização</Label>
            <Input
              id="location"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="mt-1.5"
            />
          </div>
        </div>

        {/* About */}
        <div>
          <Label htmlFor="about">Sobre</Label>
          <Textarea
            id="about"
            value={about}
            onChange={(e) => setAbout(e.target.value)}
            className="mt-1.5 min-h-[100px]"
            maxLength={300}
          />
          <p className="text-xs text-muted-foreground mt-1 text-right">
            {about.length}/300
          </p>
        </div>

        {/* Interests */}
        <div>
          <Label className="text-base font-semibold mb-3 block">
            Interesses ({interests.length}/5)
          </Label>
          <div className="flex flex-wrap gap-2">
            {availableInterests.map((interest) => (
              <Badge
                key={interest}
                variant={interests.includes(interest) ? "default" : "secondary"}
                className={`cursor-pointer transition-all ${
                  interests.includes(interest)
                    ? "gradient-primary text-white border-0"
                    : "bg-muted hover:bg-muted/80"
                }`}
                onClick={() => toggleInterest(interest)}
              >
                {interest}
              </Badge>
            ))}
          </div>
        </div>

        {/* Looking For */}
        <div>
          <Label htmlFor="lookingFor">Procurando</Label>
          <Input
            id="lookingFor"
            value={lookingFor}
            onChange={(e) => setLookingFor(e.target.value)}
            className="mt-1.5"
            placeholder="Ex: Amigos para Brincar, Parceiro para Cruzar..."
          />
        </div>

        {/* Save Button */}
        <Button
          onClick={handleSave}
          className="w-full gradient-primary text-white border-0 h-12 text-base font-semibold"
        >
          Salvar Alterações
        </Button>
      </div>
    </div>
  );
};

export default EditProfile;
