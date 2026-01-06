-- Create books table
CREATE TABLE IF NOT EXISTS public.books (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  author TEXT NOT NULL,
  description TEXT,
  cover_url TEXT,
  category TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Create book_files table for storing different formats
CREATE TABLE IF NOT EXISTS public.book_files (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  book_id UUID NOT NULL REFERENCES public.books(id) ON DELETE CASCADE,
  format TEXT NOT NULL, -- 'pdf', 'epub', 'mobi'
  file_url TEXT NOT NULL,
  file_size INT,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Create admin_users table to store admin metadata
CREATE TABLE IF NOT EXISTS public.admin_users (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  is_admin BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE public.books ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.book_files ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.admin_users ENABLE ROW LEVEL SECURITY;

-- Books: Public read access, admin write access
CREATE POLICY "books_public_read" ON public.books FOR SELECT USING (true);
CREATE POLICY "books_admin_insert" ON public.books FOR INSERT WITH CHECK (
  EXISTS (SELECT 1 FROM public.admin_users WHERE id = auth.uid() AND is_admin = true)
);
CREATE POLICY "books_admin_update" ON public.books FOR UPDATE USING (
  EXISTS (SELECT 1 FROM public.admin_users WHERE id = auth.uid() AND is_admin = true)
);
CREATE POLICY "books_admin_delete" ON public.books FOR DELETE USING (
  EXISTS (SELECT 1 FROM public.admin_users WHERE id = auth.uid() AND is_admin = true)
);

-- Book files: Public read access, admin write access
CREATE POLICY "book_files_public_read" ON public.book_files FOR SELECT USING (true);
CREATE POLICY "book_files_admin_insert" ON public.book_files FOR INSERT WITH CHECK (
  EXISTS (SELECT 1 FROM public.admin_users WHERE id = auth.uid() AND is_admin = true)
);
CREATE POLICY "book_files_admin_delete" ON public.book_files FOR DELETE USING (
  EXISTS (SELECT 1 FROM public.admin_users WHERE id = auth.uid() AND is_admin = true)
);

-- Admin users: Only admins can view
CREATE POLICY "admin_users_own_read" ON public.admin_users FOR SELECT USING (auth.uid() = id);
