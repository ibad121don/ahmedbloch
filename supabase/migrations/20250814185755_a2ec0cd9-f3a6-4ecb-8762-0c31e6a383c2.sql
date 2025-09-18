-- Create products table
CREATE TABLE public.products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  brand TEXT NOT NULL,
  price INTEGER NOT NULL, -- Price in cents
  description TEXT,
  image_url TEXT,
  specs JSONB,
  stock INTEGER NOT NULL DEFAULT 0,
  is_new BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Create profiles table for user data
CREATE TABLE public.profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE UNIQUE NOT NULL,
  first_name TEXT,
  last_name TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Create user roles enum and table
CREATE TYPE public.app_role AS ENUM ('admin', 'user');

CREATE TABLE public.user_roles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  role app_role NOT NULL DEFAULT 'user',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (user_id, role)
);

-- Create orders table for Stripe payments
CREATE TABLE public.orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  stripe_session_id TEXT UNIQUE,
  amount INTEGER NOT NULL, -- Amount in cents
  currency TEXT DEFAULT 'usd',
  status TEXT DEFAULT 'pending', -- pending, paid, failed, cancelled
  items JSONB NOT NULL, -- Store cart items as JSON
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;

-- Products policies (public read, admin write)
CREATE POLICY "Products are viewable by everyone" 
ON public.products FOR SELECT 
USING (true);

CREATE POLICY "Admins can manage products" 
ON public.products FOR ALL 
USING (EXISTS (
  SELECT 1 FROM public.user_roles 
  WHERE user_id = auth.uid() AND role = 'admin'
));

-- Profiles policies
CREATE POLICY "Users can view their own profile" 
ON public.profiles FOR SELECT 
USING (user_id = auth.uid());

CREATE POLICY "Users can update their own profile" 
ON public.profiles FOR UPDATE 
USING (user_id = auth.uid());

CREATE POLICY "Users can insert their own profile" 
ON public.profiles FOR INSERT 
WITH CHECK (user_id = auth.uid());

-- User roles policies
CREATE POLICY "Users can view their own roles" 
ON public.user_roles FOR SELECT 
USING (user_id = auth.uid());

CREATE POLICY "Admins can manage all roles" 
ON public.user_roles FOR ALL 
USING (EXISTS (
  SELECT 1 FROM public.user_roles 
  WHERE user_id = auth.uid() AND role = 'admin'
));

-- Orders policies
CREATE POLICY "Users can view their own orders" 
ON public.orders FOR SELECT 
USING (user_id = auth.uid());

CREATE POLICY "Orders can be created by authenticated users" 
ON public.orders FOR INSERT 
WITH CHECK (user_id = auth.uid());

CREATE POLICY "Edge functions can update orders" 
ON public.orders FOR UPDATE 
USING (true);

-- Create function to handle new user profiles
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER SET search_path = ''
AS $$
BEGIN
  INSERT INTO public.profiles (user_id, first_name, last_name)
  VALUES (new.id, new.raw_user_meta_data ->> 'first_name', new.raw_user_meta_data ->> 'last_name');
  
  INSERT INTO public.user_roles (user_id, role)
  VALUES (new.id, 'user');
  
  RETURN new;
END;
$$;

-- Trigger to create profile and role on user signup
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Insert sample products
INSERT INTO public.products (name, brand, price, description, specs, stock, is_new) VALUES
('Galaxy S24 Ultra', 'Samsung', 119900, 'The most powerful Galaxy smartphone with advanced AI features and S Pen.', 
 '{"screen":"6.8\" Dynamic AMOLED 2X","camera":"200MP + 50MP + 12MP + 10MP","battery":"5000mAh","storage":"256GB","ram":"12GB"}', 15, true),
('iPhone 15 Pro', 'iPhone', 99900, 'Pro camera system. Pro performance. Titanium design.',
 '{"screen":"6.1\" Super Retina XDR","camera":"48MP + 12MP + 12MP","battery":"3274mAh","storage":"128GB","ram":"8GB"}', 23, true),
('Galaxy A54 5G', 'Samsung', 44900, 'Awesome camera. Awesome performance. All-day battery.',
 '{"screen":"6.4\" Super AMOLED","camera":"50MP + 12MP + 5MP","battery":"5000mAh","storage":"128GB","ram":"6GB"}', 31, false),
('Rhythm Pro Max', 'Rhythm Mobile', 29900, 'Premium features at an affordable price. Perfect for everyday use.',
 '{"screen":"6.2\" IPS LCD","camera":"48MP + 8MP + 2MP","battery":"4500mAh","storage":"128GB","ram":"6GB"}', 18, false),
('iPhone 15', 'iPhone', 79900, 'A total powerhouse with Dynamic Island and advanced dual-camera system.',
 '{"screen":"6.1\" Super Retina XDR","camera":"48MP + 12MP","battery":"3349mAh","storage":"128GB","ram":"6GB"}', 27, false),
('Zopo Flash 5G', 'Zopo', 19900, 'Fast 5G connectivity at an unbeatable price point.',
 '{"screen":"6.0\" HD+ Display","camera":"32MP + 5MP","battery":"4000mAh","storage":"64GB","ram":"4GB"}', 12, false),
('Galaxy S23', 'Samsung', 79900, 'Epic nights. Smooth days. The Galaxy experience.',
 '{"screen":"6.1\" Dynamic AMOLED 2X","camera":"50MP + 12MP + 10MP","battery":"3900mAh","storage":"128GB","ram":"8GB"}', 20, false),
('Rhythm Lite', 'Rhythm Mobile', 14900, 'Essential smartphone features without breaking the bank.',
 '{"screen":"5.8\" IPS LCD","camera":"24MP + 2MP","battery":"3500mAh","storage":"64GB","ram":"4GB"}', 25, false);