-- GALAS NOCENG: pindahkan bucket galeri ke PRIVATE dan gunakan signed URLs.
-- Jalankan setelah deploy kode yang memakai createSignedUrl.

UPDATE storage.buckets
SET public = false,
    file_size_limit = 8388608,
    allowed_mime_types = ARRAY['image/jpeg','image/png','image/webp']
WHERE id = 'reunion-gallery';

-- Hak baca objek diberikan lewat policy di bawah, bukan akses publik tanpa otorisasi.
GRANT SELECT ON storage.objects TO anon, authenticated;

DROP POLICY IF EXISTS "Approved photos and admins can read reunion objects" ON storage.objects;
CREATE POLICY "Approved photos and admins can read reunion objects"
ON storage.objects
FOR SELECT
TO anon, authenticated
USING (
  bucket_id = 'reunion-gallery'
  AND (
    EXISTS (
      SELECT 1
      FROM public.gallery_photos AS p
      WHERE p.storage_path = storage.objects.name
        AND p.status = 'approved'
    )
    OR (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'
  )
);

-- Pastikan upload publik tetap dibatasi ke bucket reuni dan ekstensi gambar.
DROP POLICY IF EXISTS "Anyone can upload reunion photos" ON storage.objects;
CREATE POLICY "Anyone can upload reunion photos"
ON storage.objects
FOR INSERT
TO anon, authenticated
WITH CHECK (
  bucket_id = 'reunion-gallery'
  AND lower(storage.extension(name)) IN ('jpg','jpeg','png','webp')
);
