-- Create review sessions table
CREATE TABLE public.review_sessions (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
  ip TEXT,
  device TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.review_sessions ENABLE ROW LEVEL SECURITY;

-- Allow anyone to read sessions (needed for realtime)
CREATE POLICY "Anyone can read review sessions" 
ON public.review_sessions 
FOR SELECT 
USING (true);

-- Allow anyone to insert sessions (no auth required)
CREATE POLICY "Anyone can create review sessions" 
ON public.review_sessions 
FOR INSERT 
WITH CHECK (true);

-- Allow anyone to update sessions (for edge function)
CREATE POLICY "Anyone can update review sessions" 
ON public.review_sessions 
FOR UPDATE 
USING (true);

-- Enable realtime
ALTER PUBLICATION supabase_realtime ADD TABLE public.review_sessions;