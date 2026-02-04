-- Add subscription_plan column to user_settings table
ALTER TABLE public.user_settings 
ADD COLUMN subscription_plan text DEFAULT 'starter';

-- Add subscription_start_date to track when the plan started
ALTER TABLE public.user_settings 
ADD COLUMN subscription_start_date timestamp with time zone DEFAULT now();

-- Add subscription_end_date for plan expiration (null means ongoing)
ALTER TABLE public.user_settings 
ADD COLUMN subscription_end_date timestamp with time zone DEFAULT NULL;