import { useCallback, useEffect, useState } from 'react';
import { supabase } from '@/integrations/supabase/client';

/**
 * Hook that provides user-scoped localStorage utilities.
 * All keys are automatically prefixed with the user's ID to ensure
 * data isolation between different accounts on the same device.
 */
export const useUserStorage = () => {
  const [userId, setUserId] = useState<string | null>(null);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    // Get initial session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUserId(session?.user?.id ?? null);
      setIsReady(true);
    });

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (event, session) => {
        const newUserId = session?.user?.id ?? null;
        
        // If user changed (login/logout), clear any cached data
        if (userId !== null && newUserId !== userId) {
          // User switched - the new user will get their own data
        }
        
        setUserId(newUserId);
        setIsReady(true);
      }
    );

    return () => {
      subscription.unsubscribe();
    };
  }, [userId]);

  /**
   * Get a user-scoped key for localStorage
   */
  const getUserKey = useCallback((key: string): string | null => {
    if (!userId) return null;
    return `user_${userId}_${key}`;
  }, [userId]);

  /**
   * Get an item from user-scoped localStorage
   */
  const getItem = useCallback(<T = unknown>(key: string, fallback: T | null = null): T | null => {
    if (!userId) return fallback;
    const userKey = `user_${userId}_${key}`;
    const item = localStorage.getItem(userKey);
    if (!item) return fallback;
    try {
      return JSON.parse(item) as T;
    } catch {
      return fallback;
    }
  }, [userId]);

  /**
   * Set an item in user-scoped localStorage
   */
  const setItem = useCallback(<T = unknown>(key: string, value: T): boolean => {
    if (!userId) {
      console.warn('Cannot save to user storage: no user logged in');
      return false;
    }
    const userKey = `user_${userId}_${key}`;
    try {
      localStorage.setItem(userKey, JSON.stringify(value));
      return true;
    } catch (e) {
      console.error('Failed to save to localStorage:', e);
      return false;
    }
  }, [userId]);

  /**
   * Remove an item from user-scoped localStorage
   */
  const removeItem = useCallback((key: string): boolean => {
    if (!userId) return false;
    const userKey = `user_${userId}_${key}`;
    localStorage.removeItem(userKey);
    return true;
  }, [userId]);

  /**
   * Migrate old shared storage to user-scoped storage (one-time migration)
   */
  const migrateFromSharedStorage = useCallback((sharedKey: string, userKey: string): boolean => {
    if (!userId) return false;
    
    const userScopedKey = `user_${userId}_${userKey}`;
    
    // Check if user already has their own data
    const existingUserData = localStorage.getItem(userScopedKey);
    if (existingUserData) {
      // User already has data, don't overwrite
      return false;
    }
    
    // Check if there's shared data to migrate
    const sharedData = localStorage.getItem(sharedKey);
    if (!sharedData) return false;
    
    // Note: We don't migrate shared data anymore to prevent cross-user data
    // Instead, new users start fresh
    return false;
  }, [userId]);

  return {
    userId,
    isReady,
    getItem,
    setItem,
    removeItem,
    getUserKey,
    migrateFromSharedStorage,
  };
};

// Storage keys constants
export const STORAGE_KEYS = {
  WEBSITE_DRAFT: 'website_draft',
  USER_WEBSITES: 'user_websites',
} as const;
