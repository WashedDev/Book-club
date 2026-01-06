-- Create books storage bucket
INSERT INTO storage.buckets (id, name, public)
VALUES ('books', 'books', true)
ON CONFLICT DO NOTHING;

-- Set up RLS policies for public uploads to books bucket
CREATE POLICY "Allow public uploads to books bucket"
  ON storage.objects
  FOR INSERT
  WITH CHECK (bucket_id = 'books');

CREATE POLICY "Allow public reads from books bucket"
  ON storage.objects
  FOR SELECT
  USING (bucket_id = 'books');
