-- Update RLS policies to allow public uploads (open-source archive)

-- Drop the old admin-only insert policy for books
DROP POLICY IF EXISTS "books_admin_insert" ON public.books;

-- Create new policy allowing anyone to insert books
CREATE POLICY "books_public_insert" ON public.books FOR INSERT WITH CHECK (true);

-- Drop the old admin-only insert policy for book_files
DROP POLICY IF EXISTS "book_files_admin_insert" ON public.book_files;

-- Create new policy allowing anyone to insert book files
CREATE POLICY "book_files_public_insert" ON public.book_files FOR INSERT WITH CHECK (true);

-- Keep admin policies for updates and deletes (moderate content if needed)
-- Anyone can upload, but only admins can delete spam if necessary
