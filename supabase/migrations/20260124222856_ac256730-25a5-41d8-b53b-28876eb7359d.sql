-- Add analytics columns to store_products table
ALTER TABLE public.store_products 
ADD COLUMN IF NOT EXISTS sales_count integer NOT NULL DEFAULT 0,
ADD COLUMN IF NOT EXISTS views_count integer NOT NULL DEFAULT 0;

-- Add index for sorting by these metrics
CREATE INDEX IF NOT EXISTS idx_store_products_sales ON public.store_products(sales_count DESC);
CREATE INDEX IF NOT EXISTS idx_store_products_views ON public.store_products(views_count DESC);