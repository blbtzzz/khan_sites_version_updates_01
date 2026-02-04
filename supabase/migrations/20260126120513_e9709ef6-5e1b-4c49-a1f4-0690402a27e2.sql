-- Create user_settings table for storing user preferences
CREATE TABLE public.user_settings (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL UNIQUE,
  store_name TEXT DEFAULT 'My Store',
  store_url TEXT,
  currency TEXT DEFAULT 'EGP',
  timezone TEXT DEFAULT 'Africa/Cairo',
  notifications_email BOOLEAN DEFAULT true,
  notifications_orders BOOLEAN DEFAULT true,
  notifications_marketing BOOLEAN DEFAULT false,
  notifications_updates BOOLEAN DEFAULT true,
  security_two_factor BOOLEAN DEFAULT false,
  security_login_alerts BOOLEAN DEFAULT true,
  security_session_timeout BOOLEAN DEFAULT true,
  security_ip_restriction BOOLEAN DEFAULT false,
  security_password_expiry BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.user_settings ENABLE ROW LEVEL SECURITY;

-- Create policies
CREATE POLICY "Users can view their own settings"
ON public.user_settings
FOR SELECT
USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own settings"
ON public.user_settings
FOR INSERT
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own settings"
ON public.user_settings
FOR UPDATE
USING (auth.uid() = user_id);

-- Add trigger for updated_at
CREATE TRIGGER update_user_settings_updated_at
BEFORE UPDATE ON public.user_settings
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();