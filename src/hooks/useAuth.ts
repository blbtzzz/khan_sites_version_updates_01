import { useState, useEffect, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { User } from '@supabase/supabase-js';

interface UserProfile {
  id: string;
  email: string;
  fullName: string;
  firstName: string;
  avatarUrl: string | null;
}

export const useAuth = () => {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchProfile = useCallback(async (userId: string, userEmail: string, userMetaName?: string) => {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('user_id', userId)
        .maybeSingle();

      if (error) {
        console.error('Error fetching profile:', error);
      }

      // If no profile exists, create one
      if (!data) {
        const fullName = userMetaName || userEmail.split('@')[0] || 'User';
        const { error: insertError } = await supabase
          .from('profiles')
          .insert({
            user_id: userId,
            full_name: fullName
          });
        
        if (insertError) {
          console.error('Error creating profile:', insertError);
        }
        
        setProfile({
          id: userId,
          email: userEmail,
          fullName: fullName,
          firstName: fullName.split(' ')[0] || 'User',
          avatarUrl: null
        });
        return;
      }

      const fullName = data?.full_name || userMetaName || userEmail.split('@')[0] || 'User';
      
      setProfile({
        id: userId,
        email: userEmail,
        fullName: fullName,
        firstName: fullName.split(' ')[0] || 'User',
        avatarUrl: data?.avatar_url || null
      });
    } catch (err) {
      console.error('Error in fetchProfile:', err);
    }
  }, []);

  const updateProfile = useCallback(async (updates: { full_name?: string; avatar_url?: string }) => {
    if (!user) return { success: false, error: 'Not authenticated' };

    try {
      // Use upsert to handle both insert and update in one call
      const { error } = await supabase
        .from('profiles')
        .upsert({
          user_id: user.id,
          ...updates,
          updated_at: new Date().toISOString()
        }, {
          onConflict: 'user_id'
        });

      if (error) {
        console.error('Error updating profile:', error);
        return { success: false, error: error.message };
      }

      // Refresh profile data
      await fetchProfile(user.id, user.email || '', user.user_metadata?.full_name);
      
      return { success: true };
    } catch (err) {
      console.error('Error in updateProfile:', err);
      return { success: false, error: 'An error occurred' };
    }
  }, [user, fetchProfile]);

  const uploadAvatar = useCallback(async (file: File) => {
    if (!user) return { success: false, error: 'Not authenticated', url: null };

    try {
      const fileExt = file.name.split('.').pop();
      const fileName = `${user.id}/avatar.${fileExt}`;

      // Upload to storage
      const { error: uploadError } = await supabase.storage
        .from('avatars')
        .upload(fileName, file, { upsert: true });

      if (uploadError) {
        console.error('Upload error:', uploadError);
        return { success: false, error: uploadError.message, url: null };
      }

      // Get public URL
      const { data: urlData } = supabase.storage
        .from('avatars')
        .getPublicUrl(fileName);

      const avatarUrl = urlData.publicUrl;

      // Update profile with new avatar URL
      await updateProfile({ avatar_url: avatarUrl });

      return { success: true, url: avatarUrl };
    } catch (err) {
      console.error('Error uploading avatar:', err);
      return { success: false, error: 'Upload failed', url: null };
    }
  }, [user, updateProfile]);

  useEffect(() => {
    // Set up auth state listener BEFORE getting session
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        setUser(session?.user ?? null);
        
        if (session?.user) {
          await fetchProfile(
            session.user.id,
            session.user.email || '',
            session.user.user_metadata?.full_name
          );
        } else {
          setProfile(null);
        }
        
        setLoading(false);
      }
    );

    // Get initial session
    supabase.auth.getSession().then(async ({ data: { session } }) => {
      setUser(session?.user ?? null);
      
      if (session?.user) {
        await fetchProfile(
          session.user.id,
          session.user.email || '',
          session.user.user_metadata?.full_name
        );
      }
      
      setLoading(false);
    });

    return () => {
      subscription.unsubscribe();
    };
  }, [fetchProfile]);

  return { user, profile, loading, updateProfile, uploadAvatar, refetchProfile: () => user && fetchProfile(user.id, user.email || '', user.user_metadata?.full_name) };
};
