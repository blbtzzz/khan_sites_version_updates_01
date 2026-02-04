import { useState, useEffect, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { User } from '@supabase/supabase-js';

export type SubscriptionPlan = 'free-trial' | 'starter' | 'professional' | 'enterprise';

export interface UserSettings {
  storeName: string;
  storeUrl: string;
  currency: string;
  timezone: string;
  notificationsEmail: boolean;
  notificationsOrders: boolean;
  notificationsMarketing: boolean;
  notificationsUpdates: boolean;
  securityTwoFactor: boolean;
  securityLoginAlerts: boolean;
  securitySessionTimeout: boolean;
  securityIpRestriction: boolean;
  securityPasswordExpiry: boolean;
  subscriptionPlan: SubscriptionPlan;
  subscriptionStartDate: string | null;
  subscriptionEndDate: string | null;
}

const defaultSettings: UserSettings = {
  storeName: 'My Store',
  storeUrl: '',
  currency: 'EGP',
  timezone: 'Africa/Cairo',
  notificationsEmail: true,
  notificationsOrders: true,
  notificationsMarketing: false,
  notificationsUpdates: true,
  securityTwoFactor: false,
  securityLoginAlerts: true,
  securitySessionTimeout: true,
  securityIpRestriction: false,
  securityPasswordExpiry: false,
  subscriptionPlan: 'starter',
  subscriptionStartDate: null,
  subscriptionEndDate: null,
};

export const useUserSettings = () => {
  const [user, setUser] = useState<User | null>(null);
  const [settings, setSettings] = useState<UserSettings>(defaultSettings);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [initialized, setInitialized] = useState(false);

  // Listen for auth state changes
  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (event, session) => {
        setUser(session?.user ?? null);
        setInitialized(true);
      }
    );

    // Get initial session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      setInitialized(true);
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  const fetchSettings = useCallback(async () => {
    if (!user) {
      setSettings(defaultSettings);
      setLoading(false);
      return;
    }

    try {
      const { data, error } = await supabase
        .from('user_settings')
        .select('*')
        .eq('user_id', user.id)
        .maybeSingle();

      if (error) {
        console.error('Error fetching settings:', error);
        setSettings(defaultSettings);
      } else if (data) {
        setSettings({
          storeName: data.store_name || 'My Store',
          storeUrl: data.store_url || '',
          currency: data.currency || 'EGP',
          timezone: data.timezone || 'Africa/Cairo',
          notificationsEmail: data.notifications_email ?? true,
          notificationsOrders: data.notifications_orders ?? true,
          notificationsMarketing: data.notifications_marketing ?? false,
          notificationsUpdates: data.notifications_updates ?? true,
          securityTwoFactor: data.security_two_factor ?? false,
          securityLoginAlerts: data.security_login_alerts ?? true,
          securitySessionTimeout: data.security_session_timeout ?? true,
          securityIpRestriction: data.security_ip_restriction ?? false,
          securityPasswordExpiry: data.security_password_expiry ?? false,
          subscriptionPlan: (data as any).subscription_plan || 'starter',
          subscriptionStartDate: (data as any).subscription_start_date || null,
          subscriptionEndDate: (data as any).subscription_end_date || null,
        });
      } else {
        // No settings found, create default settings for this user
        const { error: insertError } = await supabase
          .from('user_settings')
          .insert({
            user_id: user.id,
            store_name: 'My Store',
            currency: 'EGP',
            timezone: 'Africa/Cairo',
            notifications_email: true,
            notifications_orders: true,
            notifications_marketing: false,
            notifications_updates: true,
            security_two_factor: false,
            security_login_alerts: true,
            security_session_timeout: true,
            security_ip_restriction: false,
            security_password_expiry: false,
          });
        
        if (insertError) {
          console.error('Error creating default settings:', insertError);
        }
        setSettings(defaultSettings);
      }
    } catch (err) {
      console.error('Error in fetchSettings:', err);
      setSettings(defaultSettings);
    } finally {
      setLoading(false);
    }
  }, [user]);

  const updateSettings = useCallback(async (updates: Partial<UserSettings>) => {
    // Get fresh session to ensure we have the latest auth state
    const { data: { session } } = await supabase.auth.getSession();
    const currentUser = session?.user;
    
    if (!currentUser) {
      return { success: false, error: 'Not authenticated. Please log in first.' };
    }

    setSaving(true);
    try {
      // Build the upsert object with proper typing
      const upsertData = {
        user_id: currentUser.id,
        updated_at: new Date().toISOString(),
        ...(updates.storeName !== undefined && { store_name: updates.storeName }),
        ...(updates.storeUrl !== undefined && { store_url: updates.storeUrl }),
        ...(updates.currency !== undefined && { currency: updates.currency }),
        ...(updates.timezone !== undefined && { timezone: updates.timezone }),
        ...(updates.notificationsEmail !== undefined && { notifications_email: updates.notificationsEmail }),
        ...(updates.notificationsOrders !== undefined && { notifications_orders: updates.notificationsOrders }),
        ...(updates.notificationsMarketing !== undefined && { notifications_marketing: updates.notificationsMarketing }),
        ...(updates.notificationsUpdates !== undefined && { notifications_updates: updates.notificationsUpdates }),
        ...(updates.securityTwoFactor !== undefined && { security_two_factor: updates.securityTwoFactor }),
        ...(updates.securityLoginAlerts !== undefined && { security_login_alerts: updates.securityLoginAlerts }),
        ...(updates.securitySessionTimeout !== undefined && { security_session_timeout: updates.securitySessionTimeout }),
        ...(updates.securityIpRestriction !== undefined && { security_ip_restriction: updates.securityIpRestriction }),
        ...(updates.securityPasswordExpiry !== undefined && { security_password_expiry: updates.securityPasswordExpiry }),
        ...(updates.subscriptionPlan !== undefined && { subscription_plan: updates.subscriptionPlan }),
        ...(updates.subscriptionStartDate !== undefined && { subscription_start_date: updates.subscriptionStartDate }),
        ...(updates.subscriptionEndDate !== undefined && { subscription_end_date: updates.subscriptionEndDate }),
      };

      // Use upsert to handle both insert and update in one call
      const { error } = await supabase
        .from('user_settings')
        .upsert(upsertData, {
          onConflict: 'user_id'
        });

      if (error) {
        console.error('Error updating settings:', error);
        return { success: false, error: error.message };
      }

      // Update local state immediately
      setSettings(prev => ({ ...prev, ...updates }));
      
      return { success: true };
    } catch (err) {
      console.error('Error in updateSettings:', err);
      return { success: false, error: 'An error occurred while saving settings' };
    } finally {
      setSaving(false);
    }
  }, []);

  const changePassword = useCallback(async (currentPassword: string, newPassword: string) => {
    // Get fresh session
    const { data: { session } } = await supabase.auth.getSession();
    const currentUser = session?.user;
    
    if (!currentUser) return { success: false, error: 'Not authenticated. Please log in first.' };

    try {
      // First verify current password by re-authenticating
      const { error: signInError } = await supabase.auth.signInWithPassword({
        email: currentUser.email || '',
        password: currentPassword,
      });

      if (signInError) {
        return { success: false, error: 'Current password is incorrect' };
      }

      // Update to new password
      const { error: updateError } = await supabase.auth.updateUser({
        password: newPassword
      });

      if (updateError) {
        return { success: false, error: updateError.message };
      }

      return { success: true };
    } catch (err) {
      console.error('Error changing password:', err);
      return { success: false, error: 'An error occurred while changing password' };
    }
  }, []);

  // Fetch settings when user changes
  useEffect(() => {
    if (initialized) {
      fetchSettings();
    }
  }, [fetchSettings, initialized]);

  return {
    settings,
    loading,
    saving,
    updateSettings,
    changePassword,
    refetch: fetchSettings,
    isAuthenticated: !!user,
  };
};
