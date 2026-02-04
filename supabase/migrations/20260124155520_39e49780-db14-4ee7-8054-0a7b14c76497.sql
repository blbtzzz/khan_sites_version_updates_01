-- Add RLS policies for store_products management
-- Store owners (authenticated users) can manage their products

-- Allow authenticated users to INSERT products
CREATE POLICY "Authenticated users can add products"
ON public.store_products
FOR INSERT
TO authenticated
WITH CHECK (true);

-- Allow authenticated users to UPDATE products
CREATE POLICY "Authenticated users can update products"
ON public.store_products
FOR UPDATE
TO authenticated
USING (true)
WITH CHECK (true);

-- Allow authenticated users to DELETE products
CREATE POLICY "Authenticated users can delete products"
ON public.store_products
FOR DELETE
TO authenticated
USING (true);