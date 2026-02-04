-- Create storage bucket for website assets
INSERT INTO storage.buckets (id, name, public)
VALUES ('website-assets', 'website-assets', true);

-- Allow authenticated users to upload files
CREATE POLICY "Authenticated users can upload website assets"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (bucket_id = 'website-assets');

-- Allow public read access to website assets
CREATE POLICY "Public can view website assets"
ON storage.objects FOR SELECT
TO public
USING (bucket_id = 'website-assets');

-- Allow authenticated users to update their uploads
CREATE POLICY "Authenticated users can update website assets"
ON storage.objects FOR UPDATE
TO authenticated
USING (bucket_id = 'website-assets');

-- Allow authenticated users to delete their uploads
CREATE POLICY "Authenticated users can delete website assets"
ON storage.objects FOR DELETE
TO authenticated
USING (bucket_id = 'website-assets');