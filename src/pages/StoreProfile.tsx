import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { User, Mail, Phone, MapPin, Loader2, Save } from 'lucide-react';
import { User as SupabaseUser } from '@supabase/supabase-js';
import StoreLayout from '@/components/store/StoreLayout';
import { useStoreTheme } from '@/hooks/useStoreTheme';

type Profile = {
  full_name: string | null;
  phone: string | null;
  address: string | null;
  city: string | null;
};

const StoreProfile = () => {
  const [user, setUser] = useState<SupabaseUser | null>(null);
  const [profile, setProfile] = useState<Profile>({
    full_name: '',
    phone: '',
    address: '',
    city: '',
  });
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();
  const { theme } = useStoreTheme();

  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      setUser(session?.user ?? null);
      if (!session?.user) {
        navigate('/store/auth');
      }
    });

    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!session?.user) {
        navigate('/store/auth');
      } else {
        setUser(session.user);
        fetchProfile(session.user.id);
      }
    });

    return () => subscription.unsubscribe();
  }, [navigate]);

  const fetchProfile = async (userId: string) => {
    setIsLoading(true);
    const { data, error } = await supabase
      .from('customer_profiles')
      .select('*')
      .eq('user_id', userId)
      .maybeSingle();

    if (error) {
      console.error('Error fetching profile:', error);
    } else if (data) {
      setProfile({
        full_name: data.full_name || '',
        phone: data.phone || '',
        address: data.address || '',
        city: data.city || '',
      });
    }
    setIsLoading(false);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    setIsSaving(true);
    const { error } = await supabase
      .from('customer_profiles')
      .update({
        full_name: profile.full_name,
        phone: profile.phone,
        address: profile.address,
        city: profile.city,
      })
      .eq('user_id', user.id);

    setIsSaving(false);

    if (error) {
      toast({
        title: 'Error',
        description: 'Failed to update profile',
        variant: 'destructive',
      });
    } else {
      toast({
        title: 'Profile updated',
        description: 'Your profile has been saved',
      });
    }
  };

  if (isLoading) {
    return (
      <StoreLayout>
        <div className="flex items-center justify-center py-16">
          <Loader2 className="w-8 h-8 animate-spin" style={{ color: theme.primaryColor }} />
        </div>
      </StoreLayout>
    );
  }

  return (
    <StoreLayout>
      <div className="container mx-auto px-4 py-8 max-w-2xl">
        <h1 className="text-2xl font-bold mb-8" style={{ color: theme.textColor }}>My Profile</h1>
        
        <Card style={{ borderRadius: theme.borderRadius }}>
          <CardHeader>
            <CardTitle className="flex items-center gap-2" style={{ color: theme.textColor }}>
              <User className="w-5 h-5" />
              Profile Information
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSave} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email" style={{ color: theme.textColor }}>Email</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2" size={16} style={{ color: `${theme.textColor}50` }} />
                  <Input
                    id="email"
                    type="email"
                    value={user?.email || ''}
                    disabled
                    className="pl-10"
                    style={{ borderRadius: theme.borderRadius, backgroundColor: `${theme.primaryColor}08` }}
                  />
                </div>
                <p className="text-xs" style={{ color: `${theme.textColor}70` }}>Email cannot be changed</p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="fullName" style={{ color: theme.textColor }}>Full Name</Label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2" size={16} style={{ color: `${theme.textColor}50` }} />
                  <Input
                    id="fullName"
                    type="text"
                    placeholder="Ahmed Hassan"
                    value={profile.full_name || ''}
                    onChange={(e) => setProfile({ ...profile, full_name: e.target.value })}
                    className="pl-10"
                    style={{ borderRadius: theme.borderRadius }}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone" style={{ color: theme.textColor }}>Phone Number</Label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2" size={16} style={{ color: `${theme.textColor}50` }} />
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="+20 1234567890"
                    value={profile.phone || ''}
                    onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                    className="pl-10"
                    style={{ borderRadius: theme.borderRadius }}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="city" style={{ color: theme.textColor }}>City</Label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2" size={16} style={{ color: `${theme.textColor}50` }} />
                  <Input
                    id="city"
                    type="text"
                    placeholder="Cairo"
                    value={profile.city || ''}
                    onChange={(e) => setProfile({ ...profile, city: e.target.value })}
                    className="pl-10"
                    style={{ borderRadius: theme.borderRadius }}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="address" style={{ color: theme.textColor }}>Address</Label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2" size={16} style={{ color: `${theme.textColor}50` }} />
                  <Input
                    id="address"
                    type="text"
                    placeholder="Street address, building, apartment..."
                    value={profile.address || ''}
                    onChange={(e) => setProfile({ ...profile, address: e.target.value })}
                    className="pl-10"
                    style={{ borderRadius: theme.borderRadius }}
                  />
                </div>
              </div>

              <Button 
                type="submit" 
                className="w-full text-white hover:opacity-90" 
                disabled={isSaving}
                style={{ 
                  background: `linear-gradient(135deg, ${theme.primaryColor}, ${theme.secondaryColor})`,
                  borderRadius: theme.borderRadius,
                }}
              >
                {isSaving ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin mr-2" />
                    Saving...
                  </>
                ) : (
                  <>
                    <Save className="w-4 h-4 mr-2" />
                    Save Changes
                  </>
                )}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </StoreLayout>
  );
};

export default StoreProfile;
