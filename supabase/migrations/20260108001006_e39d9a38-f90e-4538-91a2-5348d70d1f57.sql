-- Create pets table
CREATE TABLE public.pets (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  age INTEGER,
  breed TEXT,
  gender TEXT,
  images TEXT[] DEFAULT '{}',
  interests TEXT[] DEFAULT '{}',
  about TEXT,
  location TEXT,
  looking_for TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.pets ENABLE ROW LEVEL SECURITY;

-- Users can view all pets (for discovery)
CREATE POLICY "Anyone can view pets"
ON public.pets
FOR SELECT
USING (true);

-- Users can create their own pets
CREATE POLICY "Users can create their own pets"
ON public.pets
FOR INSERT
WITH CHECK (auth.uid() = user_id);

-- Users can update their own pets
CREATE POLICY "Users can update their own pets"
ON public.pets
FOR UPDATE
USING (auth.uid() = user_id);

-- Users can delete their own pets
CREATE POLICY "Users can delete their own pets"
ON public.pets
FOR DELETE
USING (auth.uid() = user_id);

-- Add trigger for automatic timestamp updates
CREATE TRIGGER update_pets_updated_at
BEFORE UPDATE ON public.pets
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();