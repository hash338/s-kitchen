DROP POLICY IF EXISTS "Menu images are readable" ON storage.objects;
CREATE POLICY "Admins can read menu images" ON storage.objects FOR SELECT TO authenticated
USING (bucket_id = 'menu-images' AND public.has_role(auth.uid(), 'admin'::public.app_role));