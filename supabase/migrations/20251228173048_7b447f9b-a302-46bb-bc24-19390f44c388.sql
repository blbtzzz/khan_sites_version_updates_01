-- Create customer profiles table
CREATE TABLE public.customer_profiles (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL UNIQUE REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT,
  phone TEXT,
  address TEXT,
  city TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.customer_profiles ENABLE ROW LEVEL SECURITY;

-- Policies for customer profiles
CREATE POLICY "Customers can view their own profile"
ON public.customer_profiles
FOR SELECT
USING (auth.uid() = user_id);

CREATE POLICY "Customers can insert their own profile"
ON public.customer_profiles
FOR INSERT
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Customers can update their own profile"
ON public.customer_profiles
FOR UPDATE
USING (auth.uid() = user_id);

-- Create products table for store
CREATE TABLE public.store_products (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  price DECIMAL(10,2) NOT NULL,
  image_url TEXT,
  category TEXT,
  stock INTEGER NOT NULL DEFAULT 0,
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Public read access for products
ALTER TABLE public.store_products ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view active products"
ON public.store_products
FOR SELECT
USING (is_active = true);

-- Create shopping cart table
CREATE TABLE public.cart_items (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  product_id UUID NOT NULL REFERENCES public.store_products(id) ON DELETE CASCADE,
  quantity INTEGER NOT NULL DEFAULT 1,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  UNIQUE(user_id, product_id)
);

-- Enable RLS
ALTER TABLE public.cart_items ENABLE ROW LEVEL SECURITY;

-- Cart policies
CREATE POLICY "Customers can view their own cart"
ON public.cart_items
FOR SELECT
USING (auth.uid() = user_id);

CREATE POLICY "Customers can add to their own cart"
ON public.cart_items
FOR INSERT
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Customers can update their own cart"
ON public.cart_items
FOR UPDATE
USING (auth.uid() = user_id);

CREATE POLICY "Customers can remove from their own cart"
ON public.cart_items
FOR DELETE
USING (auth.uid() = user_id);

-- Create orders table
CREATE TABLE public.customer_orders (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  total DECIMAL(10,2) NOT NULL,
  status TEXT NOT NULL DEFAULT 'Pending',
  shipping_address TEXT,
  shipping_city TEXT,
  phone TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.customer_orders ENABLE ROW LEVEL SECURITY;

-- Order policies
CREATE POLICY "Customers can view their own orders"
ON public.customer_orders
FOR SELECT
USING (auth.uid() = user_id);

CREATE POLICY "Customers can create their own orders"
ON public.customer_orders
FOR INSERT
WITH CHECK (auth.uid() = user_id);

-- Create order items table
CREATE TABLE public.order_items (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  order_id UUID NOT NULL REFERENCES public.customer_orders(id) ON DELETE CASCADE,
  product_id UUID NOT NULL REFERENCES public.store_products(id) ON DELETE SET NULL,
  product_name TEXT NOT NULL,
  quantity INTEGER NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.order_items ENABLE ROW LEVEL SECURITY;

-- Order items inherit order access
CREATE POLICY "Customers can view their own order items"
ON public.order_items
FOR SELECT
USING (
  EXISTS (
    SELECT 1 FROM public.customer_orders
    WHERE id = order_items.order_id
    AND user_id = auth.uid()
  )
);

CREATE POLICY "Customers can insert order items for their orders"
ON public.order_items
FOR INSERT
WITH CHECK (
  EXISTS (
    SELECT 1 FROM public.customer_orders
    WHERE id = order_items.order_id
    AND user_id = auth.uid()
  )
);

-- Trigger for updating timestamps
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SET search_path = public;

CREATE TRIGGER update_customer_profiles_updated_at
BEFORE UPDATE ON public.customer_profiles
FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_store_products_updated_at
BEFORE UPDATE ON public.store_products
FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_customer_orders_updated_at
BEFORE UPDATE ON public.customer_orders
FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- Create profile on signup
CREATE OR REPLACE FUNCTION public.handle_new_customer()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER SET search_path = public
AS $$
BEGIN
  INSERT INTO public.customer_profiles (user_id, full_name)
  VALUES (NEW.id, NEW.raw_user_meta_data ->> 'full_name');
  RETURN NEW;
END;
$$;

CREATE TRIGGER on_auth_user_created_customer
AFTER INSERT ON auth.users
FOR EACH ROW EXECUTE FUNCTION public.handle_new_customer();

-- Insert sample products
INSERT INTO public.store_products (name, description, price, category, stock, image_url) VALUES
('Fresh Egyptian Oranges', 'Sweet and juicy oranges from the Nile Delta', 25.00, 'Fruits', 100, 'https://images.unsplash.com/photo-1547514701-42782101795e?w=400'),
('Basmati Rice 5kg', 'Premium quality long grain rice', 120.00, 'Grains', 50, 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400'),
('Egyptian Cotton T-Shirt', 'Comfortable premium cotton t-shirt', 150.00, 'Clothing', 30, 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400'),
('Tahini Paste 500g', 'Traditional sesame paste for cooking', 45.00, 'Food', 80, 'https://images.unsplash.com/photo-1635864509498-fa5f49a7ec4a?w=400'),
('Hibiscus Tea 250g', 'Traditional Egyptian Karkade tea', 35.00, 'Beverages', 120, 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=400'),
('Handmade Leather Bag', 'Artisan crafted genuine leather bag', 450.00, 'Accessories', 15, 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400');