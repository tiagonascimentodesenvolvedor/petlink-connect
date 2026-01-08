import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { ArrowLeft, X, Plus } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { ImageCropper } from "@/components/ImageCropper";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";

const availableInterests = [
  "Brincar", "Nadar", "Petiscos", "Buscar", "Caminhadas", 
  "Correr", "Dormir", "Socializar", "Treinamento", "Parques"
];

const EditProfile = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [petId, setPetId] = useState<string | null>(null);
  
  const [images, setImages] = useState<string[]>([]);
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [breed, setBreed] = useState("");
  const [gender, setGender] = useState("");
  const [location, setLocation] = useState("");
  const [about, setAbout] = useState("");
  const [interests, setInterests] = useState<string[]>([]);
  const [lookingFor, setLookingFor] = useState("");
  
  // Crop state
  const [cropperOpen, setCropperOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);

  // Load existing pet data
  useEffect(() => {
    const loadPetData = async () => {
      if (!user) return;
      
      try {
        const { data, error } = await supabase
          .from("pets")
          .select("*")
          .eq("user_id", user.id)
          .maybeSingle();

        if (error) throw error;

        if (data) {
          setPetId(data.id);
          setName(data.name || "");
          setAge(data.age?.toString() || "");
          setBreed(data.breed || "");
          setGender(data.gender || "");
          setLocation(data.location || "");
          setAbout(data.about || "");
          setInterests(data.interests || []);
          setLookingFor(data.looking_for || "");
          setImages(data.images || []);
        }
      } catch (error) {
        console.error("Error loading pet data:", error);
        toast({
          title: "Erro ao carregar dados",
          description: "Não foi possível carregar os dados do pet.",
          variant: "destructive",
        });
      } finally {
        setLoading(false);
      }
    };

    loadPetData();
  }, [user]);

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

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast({
        title: "Arquivo inválido",
        description: "Por favor, selecione uma imagem.",
        variant: "destructive",
      });
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      toast({
        title: "Arquivo muito grande",
        description: "A imagem deve ter no máximo 10MB.",
        variant: "destructive",
      });
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result as string;
      setSelectedImage(result);
      setEditingIndex(null);
      setCropperOpen(true);
    };
    reader.readAsDataURL(file);
    
    // Reset input
    event.target.value = "";
  };

  const handleImageClick = (index: number) => {
    setSelectedImage(images[index]);
    setEditingIndex(index);
    setCropperOpen(true);
  };

  const handleCropComplete = (croppedImageUrl: string) => {
    if (editingIndex !== null) {
      // Editing existing image
      setImages(images.map((img, i) => (i === editingIndex ? croppedImageUrl : img)));
      toast({
        title: "Foto atualizada",
        description: "Sua foto foi ajustada com sucesso.",
      });
    } else {
      // Adding new image
      setImages([...images, croppedImageUrl]);
      toast({
        title: "Foto adicionada",
        description: "Nova foto adicionada ao seu perfil.",
      });
    }
    setSelectedImage(null);
    setEditingIndex(null);
  };

  const handleAddImage = () => {
    if (images.length >= 6) {
      toast({
        title: "Limite atingido",
        description: "Você pode ter no máximo 6 fotos.",
      });
      return;
    }
    fileInputRef.current?.click();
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

  const handleSave = async () => {
    if (!user) return;
    
    if (!name.trim()) {
      toast({
        title: "Nome obrigatório",
        description: "Por favor, informe o nome do pet.",
        variant: "destructive",
      });
      return;
    }

    setSaving(true);

    try {
      const petData = {
        user_id: user.id,
        name: name.trim(),
        age: age ? parseInt(age) : null,
        breed: breed.trim() || null,
        gender: gender.trim() || null,
        location: location.trim() || null,
        about: about.trim() || null,
        interests,
        looking_for: lookingFor.trim() || null,
        images,
      };

      if (petId) {
        // Update existing pet
        const { error } = await supabase
          .from("pets")
          .update(petData)
          .eq("id", petId);

        if (error) throw error;
      } else {
        // Create new pet
        const { data, error } = await supabase
          .from("pets")
          .insert(petData)
          .select()
          .single();

        if (error) throw error;
        setPetId(data.id);
      }

      toast({
        title: "Perfil salvo!",
        description: "Os dados do pet foram salvos com sucesso.",
      });
      navigate("/profile");
    } catch (error) {
      console.error("Error saving pet:", error);
      toast({
        title: "Erro ao salvar",
        description: "Não foi possível salvar os dados do pet.",
        variant: "destructive",
      });
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-8">
      {/* Header */}
      <div className="sticky top-0 z-50 bg-background/95 backdrop-blur-md border-b border-border">
        <div className="flex items-center justify-between p-4 pt-safe">
          <Button variant="ghost" size="icon" onClick={() => navigate("/profile")}>
            <ArrowLeft className="w-6 h-6" />
          </Button>
          <h1 className="text-lg font-semibold">Editar Perfil</h1>
          <Button 
            variant="ghost" 
            className="text-primary font-semibold" 
            onClick={handleSave}
            disabled={saving}
          >
            {saving ? "Salvando..." : "Salvar"}
          </Button>
        </div>
      </div>

      <div className="p-4 space-y-6">
        {/* Hidden file input */}
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileSelect}
          className="hidden"
        />

        {/* Image Cropper Dialog */}
        {selectedImage && (
          <ImageCropper
            imageSrc={selectedImage}
            isOpen={cropperOpen}
            onClose={() => {
              setCropperOpen(false);
              setSelectedImage(null);
              setEditingIndex(null);
            }}
            onCropComplete={handleCropComplete}
            aspectRatio={1}
          />
        )}

        {/* Photos Section */}
        <div>
          <Label className="text-base font-semibold mb-3 block">Fotos</Label>
          <div className="grid grid-cols-3 gap-2">
            {images.map((image, index) => (
              <div key={index} className="relative aspect-square rounded-xl overflow-hidden group">
                <img
                  src={image}
                  alt={`Foto ${index + 1}`}
                  className="w-full h-full object-cover cursor-pointer hover:opacity-90 transition-opacity"
                  onClick={() => handleImageClick(index)}
                />
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleRemoveImage(index);
                  }}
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
            Adicione até 6 fotos. Toque em uma foto para ajustá-la.
          </p>
        </div>

        {/* Basic Info */}
        <div className="space-y-4">
          <div>
            <Label htmlFor="name">Nome do Pet *</Label>
            <Input
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-1.5"
              placeholder="Nome do seu pet"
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
                placeholder="Ex: 3"
              />
            </div>
            <div>
              <Label htmlFor="breed">Raça</Label>
              <Input
                id="breed"
                value={breed}
                onChange={(e) => setBreed(e.target.value)}
                className="mt-1.5"
                placeholder="Ex: Golden Retriever"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="gender">Gênero</Label>
              <Input
                id="gender"
                value={gender}
                onChange={(e) => setGender(e.target.value)}
                className="mt-1.5"
                placeholder="Ex: Macho, Fêmea"
              />
            </div>
            <div>
              <Label htmlFor="location">Localização</Label>
              <Input
                id="location"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="mt-1.5"
                placeholder="Ex: São Paulo, SP"
              />
            </div>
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
            placeholder="Conte um pouco sobre seu pet..."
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
          disabled={saving}
          className="w-full gradient-primary text-white border-0 h-12 text-base font-semibold"
        >
          {saving ? "Salvando..." : "Salvar Alterações"}
        </Button>
      </div>
    </div>
  );
};

export default EditProfile;
