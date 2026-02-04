import { useState, useRef, useEffect } from 'react';
import { SidebarProvider } from '@/components/ui/sidebar';
import { AppSidebar } from '@/components/AppSidebar';
import { DashboardHeader } from '@/components/DashboardHeader';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/hooks/useAuth';
import { useUserSettings } from '@/hooks/useUserSettings';
import { User, Bell, Shield, Globe, Smartphone, Key, Lock, Eye, EyeOff, ShieldCheck, AlertTriangle, Upload, Loader2 } from 'lucide-react';

const DashboardSettings = () => {
  const { toast } = useToast();
  const { isRTL } = useLanguage();
  const { profile, loading: profileLoading, updateProfile, uploadAvatar } = useAuth();
  const { settings, loading: settingsLoading, saving, updateSettings, changePassword, isAuthenticated } = useUserSettings();
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  // Profile state
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [isUploading, setIsUploading] = useState(false);

  // Password state
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [isChangingPassword, setIsChangingPassword] = useState(false);

  // Store settings state
  const [storeName, setStoreName] = useState('');
  const [storeUrl, setStoreUrl] = useState('');
  const [currency, setCurrency] = useState('EGP');
  const [timezone, setTimezone] = useState('Africa/Cairo');

  // Sync profile data when it changes
  useEffect(() => {
    if (profile) {
      const nameParts = profile.fullName?.split(' ') || [];
      setFirstName(nameParts[0] || '');
      setLastName(nameParts.slice(1).join(' ') || '');
    }
  }, [profile]);

  // Sync settings data when it changes
  useEffect(() => {
    if (!settingsLoading && settings) {
      setStoreName(settings.storeName || 'My Store');
      setStoreUrl(settings.storeUrl || '');
      setCurrency(settings.currency || 'EGP');
      setTimezone(settings.timezone || 'Africa/Cairo');
    }
  }, [settings, settingsLoading]);

  const handleSaveProfile = async () => {
    setIsSaving(true);
    const fullName = `${firstName} ${lastName}`.trim();
    
    const result = await updateProfile({ full_name: fullName });
    
    if (result.success) {
      toast({
        title: isRTL ? "تم حفظ الملف الشخصي" : "Profile saved",
        description: isRTL ? "تم تحديث ملفك الشخصي بنجاح" : "Your profile has been updated successfully",
      });
    } else {
      toast({
        title: isRTL ? "حدث خطأ" : "Error",
        description: result.error || (isRTL ? "فشل في حفظ الملف الشخصي" : "Failed to save profile"),
        variant: "destructive"
      });
    }
    setIsSaving(false);
  };

  const handleAvatarUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      toast({
        title: isRTL ? "نوع ملف غير صالح" : "Invalid file type",
        description: isRTL ? "يرجى اختيار صورة" : "Please select an image file",
        variant: "destructive"
      });
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      toast({
        title: isRTL ? "الملف كبير جداً" : "File too large",
        description: isRTL ? "الحد الأقصى 2 ميجابايت" : "Maximum size is 2MB",
        variant: "destructive"
      });
      return;
    }

    setIsUploading(true);
    const result = await uploadAvatar(file);
    
    if (result.success) {
      toast({
        title: isRTL ? "تم تحديث الصورة" : "Avatar updated",
        description: isRTL ? "تم تحديث صورة ملفك الشخصي" : "Your profile picture has been updated",
      });
    } else {
      toast({
        title: isRTL ? "فشل الرفع" : "Upload failed",
        description: result.error || (isRTL ? "فشل في رفع الصورة" : "Failed to upload avatar"),
        variant: "destructive"
      });
    }
    setIsUploading(false);
  };

  const handleChangePassword = async () => {
    if (!currentPassword || !newPassword || !confirmPassword) {
      toast({
        title: isRTL ? "حقول مطلوبة" : "Required fields",
        description: isRTL ? "يرجى ملء جميع حقول كلمة المرور" : "Please fill in all password fields",
        variant: "destructive"
      });
      return;
    }

    if (newPassword !== confirmPassword) {
      toast({
        title: isRTL ? "كلمات المرور غير متطابقة" : "Passwords don't match",
        description: isRTL ? "كلمة المرور الجديدة وتأكيدها غير متطابقين" : "New password and confirmation don't match",
        variant: "destructive"
      });
      return;
    }

    if (newPassword.length < 6) {
      toast({
        title: isRTL ? "كلمة المرور قصيرة" : "Password too short",
        description: isRTL ? "كلمة المرور يجب أن تكون 6 أحرف على الأقل" : "Password must be at least 6 characters",
        variant: "destructive"
      });
      return;
    }

    setIsChangingPassword(true);
    const result = await changePassword(currentPassword, newPassword);
    
    if (result.success) {
      toast({
        title: isRTL ? "تم تغيير كلمة المرور" : "Password changed",
        description: isRTL ? "تم تحديث كلمة المرور بنجاح" : "Your password has been updated successfully",
      });
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
    } else {
      toast({
        title: isRTL ? "فشل تغيير كلمة المرور" : "Password change failed",
        description: result.error || (isRTL ? "حدث خطأ" : "An error occurred"),
        variant: "destructive"
      });
    }
    setIsChangingPassword(false);
  };

  const handleSaveNotifications = async () => {
    const result = await updateSettings({
      notificationsEmail: settings.notificationsEmail,
      notificationsOrders: settings.notificationsOrders,
      notificationsMarketing: settings.notificationsMarketing,
      notificationsUpdates: settings.notificationsUpdates,
    });

    if (result.success) {
      toast({
        title: isRTL ? "تم حفظ الإعدادات" : "Settings saved",
        description: isRTL ? "تم تحديث تفضيلات الإشعارات" : "Notification preferences updated",
      });
    } else {
      toast({
        title: isRTL ? "حدث خطأ" : "Error",
        description: result.error,
        variant: "destructive"
      });
    }
  };

  const handleNotificationChange = async (key: keyof typeof settings, value: boolean) => {
    const result = await updateSettings({ [key]: value });
    
    if (!result.success) {
      toast({
        title: isRTL ? 'حدث خطأ' : 'Error',
        description: result.error || (isRTL ? 'فشل في حفظ الإعدادات' : 'Failed to save settings'),
        variant: 'destructive'
      });
    }
  };

  const handleSecurityChange = async (key: keyof typeof settings, value: boolean) => {
    const result = await updateSettings({ [key]: value });
    
    if (result.success) {
      const settingNames: Record<string, { en: string; ar: string }> = {
        securityTwoFactor: { en: 'Two-Factor Authentication', ar: 'المصادقة الثنائية' },
        securityLoginAlerts: { en: 'Login Alerts', ar: 'تنبيهات تسجيل الدخول' },
        securitySessionTimeout: { en: 'Session Timeout', ar: 'انتهاء الجلسة' },
        securityIpRestriction: { en: 'IP Restriction', ar: 'تقييد IP' },
        securityPasswordExpiry: { en: 'Password Expiry', ar: 'انتهاء كلمة المرور' },
      };
      
      toast({
        title: value 
          ? (isRTL ? 'تم التفعيل' : 'Enabled') 
          : (isRTL ? 'تم التعطيل' : 'Disabled'),
        description: isRTL 
          ? `${settingNames[key]?.ar || key} ${value ? 'مفعل الآن' : 'معطل الآن'}`
          : `${settingNames[key]?.en || key} is now ${value ? 'enabled' : 'disabled'}`,
      });
    } else {
      toast({
        title: isRTL ? 'حدث خطأ' : 'Error',
        description: result.error || (isRTL ? 'فشل في حفظ الإعدادات' : 'Failed to save settings'),
        variant: 'destructive'
      });
    }
  };

  const handleSaveStoreSettings = async () => {
    const result = await updateSettings({
      storeName,
      storeUrl,
      currency,
      timezone,
    });

    if (result.success) {
      // Also sync store name to website draft and user_websites
      const draftData = localStorage.getItem('website_draft');
      if (draftData) {
        try {
          const draft = JSON.parse(draftData);
          const updatedDraft = { ...draft, name: storeName };
          localStorage.setItem('website_draft', JSON.stringify(updatedDraft));
          
          // Update user_websites list
          const websitesData = localStorage.getItem('user_websites');
          if (websitesData) {
            const websites = JSON.parse(websitesData);
            const updatedWebsites = websites.map((w: any) => 
              w.id === draft.id ? { ...w, name: storeName } : w
            );
            localStorage.setItem('user_websites', JSON.stringify(updatedWebsites));
          }
        } catch (e) {
          console.error('Failed to sync store name to website:', e);
        }
      }
      
      toast({
        title: isRTL ? "تم حفظ إعدادات المتجر" : "Store settings saved",
        description: isRTL ? "تم تحديث إعدادات المتجر بنجاح" : "Store settings updated successfully",
      });
    } else {
      toast({
        title: isRTL ? "حدث خطأ" : "Error",
        description: result.error,
        variant: "destructive"
      });
    }
  };

  const handleRevokeAllSessions = () => {
    toast({
      title: isRTL ? "تم إلغاء الجلسات" : "Sessions Revoked",
      description: isRTL ? "تم تسجيل الخروج من جميع الجلسات الأخرى" : "All other sessions have been logged out",
    });
  };

  const activeSessions = [
    { device: isRTL ? 'ويندوز - كروم' : 'Windows PC - Chrome', location: isRTL ? 'القاهرة، مصر' : 'Cairo, Egypt', current: true, lastActive: isRTL ? 'الآن' : 'Now' },
    { device: isRTL ? 'آيفون 15 - سفاري' : 'iPhone 15 - Safari', location: isRTL ? 'القاهرة، مصر' : 'Cairo, Egypt', current: false, lastActive: isRTL ? 'منذ ساعتين' : '2 hours ago' },
  ];

  // Show loading state
  if (profileLoading || settingsLoading) {
    return (
      <SidebarProvider>
        <div className="min-h-screen flex w-full bg-background">
          <AppSidebar />
          <div className="flex-1">
            <DashboardHeader />
            <main className="p-6 flex items-center justify-center min-h-[60vh]">
              <Loader2 className="w-8 h-8 animate-spin text-primary" />
            </main>
          </div>
        </div>
      </SidebarProvider>
    );
  }

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-background">
        <AppSidebar />
        <div className="flex-1">
          <DashboardHeader />
          
          <main className="p-6">
            <div className="mb-8">
              <h1 className="text-2xl font-bold text-foreground mb-2">{isRTL ? 'الإعدادات' : 'Settings'}</h1>
              <p className="text-muted-foreground">{isRTL ? 'إدارة إعدادات حسابك ومتجرك' : 'Manage your account and store settings'}</p>
            </div>

            <Tabs defaultValue="profile" className="space-y-6">
              <TabsList className="bg-muted">
                <TabsTrigger value="profile" className="flex items-center gap-2">
                  <User className="w-4 h-4" />
                  {isRTL ? 'الملف الشخصي' : 'Profile'}
                </TabsTrigger>
                <TabsTrigger value="notifications" className="flex items-center gap-2">
                  <Bell className="w-4 h-4" />
                  {isRTL ? 'الإشعارات' : 'Notifications'}
                </TabsTrigger>
                <TabsTrigger value="security" className="flex items-center gap-2">
                  <Shield className="w-4 h-4" />
                  {isRTL ? 'الأمان' : 'Security'}
                </TabsTrigger>
                <TabsTrigger value="store" className="flex items-center gap-2">
                  <Globe className="w-4 h-4" />
                  {isRTL ? 'المتجر' : 'Store'}
                </TabsTrigger>
              </TabsList>

              {/* Profile Tab */}
              <TabsContent value="profile">
                <Card>
                  <CardHeader>
                    <CardTitle>{isRTL ? 'معلومات الملف الشخصي' : 'Profile Information'}</CardTitle>
                    <CardDescription>{isRTL ? 'تحديث بياناتك الشخصية' : 'Update your personal details'}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className={`flex items-center gap-6 ${isRTL ? 'flex-row-reverse' : ''}`}>
                      <div className="relative">
                        <Avatar className="w-20 h-20">
                          <AvatarImage src={profile?.avatarUrl || undefined} alt="Profile" />
                          <AvatarFallback className="bg-primary text-primary-foreground text-xl">
                            {profile?.fullName?.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2) || 'U'}
                          </AvatarFallback>
                        </Avatar>
                        {isUploading && (
                          <div className="absolute inset-0 flex items-center justify-center bg-black/50 rounded-full">
                            <Loader2 className="w-6 h-6 text-white animate-spin" />
                          </div>
                        )}
                      </div>
                      <div className="flex flex-col gap-2">
                        <input
                          ref={fileInputRef}
                          type="file"
                          accept="image/*"
                          onChange={handleAvatarUpload}
                          className="hidden"
                        />
                        <Button 
                          variant="outline"
                          onClick={() => fileInputRef.current?.click()}
                          disabled={isUploading}
                        >
                          <Upload className="w-4 h-4 me-2" />
                          {isRTL ? 'تغيير الصورة' : 'Change Avatar'}
                        </Button>
                        <p className="text-xs text-muted-foreground">
                          {isRTL ? 'الحد الأقصى 2 ميجابايت' : 'Max 2MB'}
                        </p>
                      </div>
                    </div>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="firstName">{isRTL ? 'الاسم الأول' : 'First Name'}</Label>
                        <Input 
                          id="firstName" 
                          value={firstName}
                          onChange={(e) => setFirstName(e.target.value)}
                        />
                      </div>
                      <div>
                        <Label htmlFor="lastName">{isRTL ? 'الاسم الأخير' : 'Last Name'}</Label>
                        <Input 
                          id="lastName" 
                          value={lastName}
                          onChange={(e) => setLastName(e.target.value)}
                        />
                      </div>
                      <div>
                        <Label htmlFor="email">{isRTL ? 'البريد الإلكتروني' : 'Email'}</Label>
                        <Input id="email" type="email" value={profile?.email || ''} disabled className="bg-muted" />
                        <p className="text-xs text-muted-foreground mt-1">
                          {isRTL ? 'البريد الإلكتروني لا يمكن تغييره' : 'Email cannot be changed'}
                        </p>
                      </div>
                    </div>
                    <Button 
                      onClick={handleSaveProfile} 
                      className="bg-accent hover:bg-accent/90 text-accent-foreground font-medium"
                      disabled={isSaving}
                    >
                      {isSaving && <Loader2 className="w-4 h-4 me-2 animate-spin" />}
                      {isRTL ? 'حفظ التغييرات' : 'Save Changes'}
                    </Button>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Notifications Tab */}
              <TabsContent value="notifications">
                <Card>
                  <CardHeader>
                    <CardTitle>{isRTL ? 'تفضيلات الإشعارات' : 'Notification Preferences'}</CardTitle>
                    <CardDescription>{isRTL ? 'اختر الإشعارات التي تريد استلامها' : 'Choose what notifications you receive'}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className={`flex items-center justify-between ${isRTL ? 'flex-row-reverse' : ''}`}>
                      <div className={isRTL ? 'text-end' : 'text-start'}>
                        <p className="font-medium text-foreground">{isRTL ? 'إشعارات البريد الإلكتروني' : 'Email Notifications'}</p>
                        <p className="text-sm text-muted-foreground">{isRTL ? 'استلام الإشعارات عبر البريد الإلكتروني' : 'Receive notifications via email'}</p>
                      </div>
                      <Switch 
                        checked={settings.notificationsEmail} 
                        onCheckedChange={(checked) => handleNotificationChange('notificationsEmail', checked)}
                        disabled={saving}
                      />
                    </div>
                    <div className={`flex items-center justify-between ${isRTL ? 'flex-row-reverse' : ''}`}>
                      <div className={isRTL ? 'text-end' : 'text-start'}>
                        <p className="font-medium text-foreground">{isRTL ? 'تحديثات الطلبات' : 'Order Updates'}</p>
                        <p className="text-sm text-muted-foreground">{isRTL ? 'تلقي إشعار عند استلام طلبات جديدة' : 'Get notified when you receive new orders'}</p>
                      </div>
                      <Switch 
                        checked={settings.notificationsOrders} 
                        onCheckedChange={(checked) => handleNotificationChange('notificationsOrders', checked)}
                        disabled={saving}
                      />
                    </div>
                    <div className={`flex items-center justify-between ${isRTL ? 'flex-row-reverse' : ''}`}>
                      <div className={isRTL ? 'text-end' : 'text-start'}>
                        <p className="font-medium text-foreground">{isRTL ? 'رسائل التسويق' : 'Marketing Emails'}</p>
                        <p className="text-sm text-muted-foreground">{isRTL ? 'استلام النصائح والتحديثات والعروض' : 'Receive tips, updates, and offers'}</p>
                      </div>
                      <Switch 
                        checked={settings.notificationsMarketing} 
                        onCheckedChange={(checked) => handleNotificationChange('notificationsMarketing', checked)}
                        disabled={saving}
                      />
                    </div>
                    <div className={`flex items-center justify-between ${isRTL ? 'flex-row-reverse' : ''}`}>
                      <div className={isRTL ? 'text-end' : 'text-start'}>
                        <p className="font-medium text-foreground">{isRTL ? 'تحديثات المنتج' : 'Product Updates'}</p>
                        <p className="text-sm text-muted-foreground">{isRTL ? 'تعرف على الميزات والتحسينات الجديدة' : 'Learn about new features and improvements'}</p>
                      </div>
                      <Switch 
                        checked={settings.notificationsUpdates} 
                        onCheckedChange={(checked) => handleNotificationChange('notificationsUpdates', checked)}
                        disabled={saving}
                      />
                    </div>
                    <Button onClick={handleSaveNotifications} disabled={saving}>
                      {saving && <Loader2 className="w-4 h-4 me-2 animate-spin" />}
                      {isRTL ? 'حفظ التفضيلات' : 'Save Preferences'}
                    </Button>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Security Tab */}
              <TabsContent value="security">
                <div className="space-y-6">
                  {/* Password Change */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Key className="w-5 h-5" />
                        {isRTL ? 'تغيير كلمة المرور' : 'Change Password'}
                      </CardTitle>
                      <CardDescription>{isRTL ? 'قم بتحديث كلمة المرور بانتظام لمزيد من الأمان' : 'Update your password regularly for better security'}</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="relative">
                        <Label htmlFor="currentPassword">{isRTL ? 'كلمة المرور الحالية' : 'Current Password'}</Label>
                        <div className="relative">
                          <Input 
                            id="currentPassword" 
                            type={showCurrentPassword ? "text" : "password"}
                            value={currentPassword}
                            onChange={(e) => setCurrentPassword(e.target.value)}
                          />
                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            className={`absolute top-0 h-full px-3 ${isRTL ? 'left-0' : 'right-0'}`}
                            onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                          >
                            {showCurrentPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                          </Button>
                        </div>
                      </div>
                      <div className="relative">
                        <Label htmlFor="newPassword">{isRTL ? 'كلمة المرور الجديدة' : 'New Password'}</Label>
                        <div className="relative">
                          <Input 
                            id="newPassword" 
                            type={showNewPassword ? "text" : "password"}
                            value={newPassword}
                            onChange={(e) => setNewPassword(e.target.value)}
                          />
                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            className={`absolute top-0 h-full px-3 ${isRTL ? 'left-0' : 'right-0'}`}
                            onClick={() => setShowNewPassword(!showNewPassword)}
                          >
                            {showNewPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                          </Button>
                        </div>
                      </div>
                      <div>
                        <Label htmlFor="confirmPassword">{isRTL ? 'تأكيد كلمة المرور الجديدة' : 'Confirm New Password'}</Label>
                        <Input 
                          id="confirmPassword" 
                          type="password"
                          value={confirmPassword}
                          onChange={(e) => setConfirmPassword(e.target.value)}
                        />
                      </div>
                      <Button onClick={handleChangePassword} disabled={isChangingPassword}>
                        {isChangingPassword && <Loader2 className="w-4 h-4 me-2 animate-spin" />}
                        {isRTL ? 'تحديث كلمة المرور' : 'Update Password'}
                      </Button>
                    </CardContent>
                  </Card>

                  {/* Two-Factor Authentication */}
                  <Card>
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <div>
                          <CardTitle className="flex items-center gap-2">
                            <Smartphone className="w-5 h-5" />
                            {isRTL ? 'المصادقة الثنائية' : 'Two-Factor Authentication'}
                          </CardTitle>
                          <CardDescription>{isRTL ? 'أضف طبقة إضافية من الأمان لحسابك' : 'Add an extra layer of security to your account'}</CardDescription>
                        </div>
                        <Badge className={settings.securityTwoFactor ? "bg-success/10 text-success" : "bg-muted text-muted-foreground"}>
                          {settings.securityTwoFactor ? (isRTL ? 'مفعل' : 'Enabled') : (isRTL ? 'معطل' : 'Disabled')}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                        <div className="flex items-center gap-3">
                          <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${settings.securityTwoFactor ? 'bg-success/10' : 'bg-muted'}`}>
                            <ShieldCheck className={`w-5 h-5 ${settings.securityTwoFactor ? 'text-success' : 'text-muted-foreground'}`} />
                          </div>
                          <div>
                            <p className="font-medium text-foreground">{isRTL ? 'مصادقة البريد الإلكتروني' : 'Email Authentication'}</p>
                            <p className="text-sm text-muted-foreground">{isRTL ? 'استلام رمز التحقق عبر البريد الإلكتروني' : 'Receive a verification code via email'}</p>
                          </div>
                        </div>
                        <Button 
                          variant={settings.securityTwoFactor ? "outline" : "default"}
                          onClick={() => handleSecurityChange('securityTwoFactor', !settings.securityTwoFactor)}
                          disabled={saving}
                        >
                          {settings.securityTwoFactor ? (isRTL ? 'تعطيل' : 'Disable') : (isRTL ? 'تفعيل' : 'Enable')}
                        </Button>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Security Settings */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Lock className="w-5 h-5" />
                        {isRTL ? 'إعدادات الأمان' : 'Security Settings'}
                      </CardTitle>
                      <CardDescription>{isRTL ? 'تكوين خيارات الأمان الإضافية' : 'Configure additional security options'}</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium text-foreground">{isRTL ? 'تنبيهات تسجيل الدخول' : 'Login Alerts'}</p>
                          <p className="text-sm text-muted-foreground">{isRTL ? 'الحصول على إشعار عند تسجيل الدخول إلى حسابك' : 'Get notified when someone logs into your account'}</p>
                        </div>
                        <Switch 
                          checked={settings.securityLoginAlerts} 
                          onCheckedChange={(checked) => handleSecurityChange('securityLoginAlerts', checked)}
                          disabled={saving}
                        />
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium text-foreground">{isRTL ? 'انتهاء الجلسة' : 'Session Timeout'}</p>
                          <p className="text-sm text-muted-foreground">{isRTL ? 'تسجيل الخروج تلقائياً بعد 30 دقيقة من عدم النشاط' : 'Automatically log out after 30 minutes of inactivity'}</p>
                        </div>
                        <Switch 
                          checked={settings.securitySessionTimeout} 
                          onCheckedChange={(checked) => handleSecurityChange('securitySessionTimeout', checked)}
                          disabled={saving}
                        />
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium text-foreground">{isRTL ? 'تقييد عنوان IP' : 'IP Address Restriction'}</p>
                          <p className="text-sm text-muted-foreground">{isRTL ? 'السماح بتسجيل الدخول من عناوين IP محددة فقط' : 'Only allow login from specific IP addresses'}</p>
                        </div>
                        <Switch 
                          checked={settings.securityIpRestriction} 
                          onCheckedChange={(checked) => handleSecurityChange('securityIpRestriction', checked)}
                          disabled={saving}
                        />
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium text-foreground">{isRTL ? 'انتهاء كلمة المرور' : 'Password Expiry'}</p>
                          <p className="text-sm text-muted-foreground">{isRTL ? 'طلب تغيير كلمة المرور كل 90 يوماً' : 'Require password change every 90 days'}</p>
                        </div>
                        <Switch 
                          checked={settings.securityPasswordExpiry} 
                          onCheckedChange={(checked) => handleSecurityChange('securityPasswordExpiry', checked)}
                          disabled={saving}
                        />
                      </div>
                    </CardContent>
                  </Card>

                  {/* Active Sessions */}
                  <Card>
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <div>
                          <CardTitle className="flex items-center gap-2">
                            <AlertTriangle className="w-5 h-5" />
                            {isRTL ? 'الجلسات النشطة' : 'Active Sessions'}
                          </CardTitle>
                          <CardDescription>{isRTL ? 'إدارة جلسات تسجيل الدخول النشطة' : 'Manage your active login sessions'}</CardDescription>
                        </div>
                        <Button variant="destructive" size="sm" onClick={handleRevokeAllSessions}>
                          {isRTL ? 'إلغاء الكل' : 'Revoke All'}
                        </Button>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {activeSessions.map((session, index) => (
                          <div key={index} className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                            <div className="flex items-center gap-3">
                              <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${session.current ? 'bg-success/10' : 'bg-muted'}`}>
                                <Smartphone className={`w-5 h-5 ${session.current ? 'text-success' : 'text-muted-foreground'}`} />
                              </div>
                              <div>
                                <div className="flex items-center gap-2">
                                  <p className="font-medium text-foreground">{session.device}</p>
                                  {session.current && (
                                    <Badge className="bg-success/10 text-success border-0 text-xs">
                                      {isRTL ? 'الحالي' : 'Current'}
                                    </Badge>
                                  )}
                                </div>
                                <p className="text-sm text-muted-foreground">{session.location} • {session.lastActive}</p>
                              </div>
                            </div>
                            {!session.current && (
                              <Button variant="ghost" size="sm" className="text-destructive hover:text-destructive">
                                {isRTL ? 'إلغاء' : 'Revoke'}
                              </Button>
                            )}
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              {/* Store Tab */}
              <TabsContent value="store">
                <Card>
                  <CardHeader>
                    <CardTitle>{isRTL ? 'إعدادات المتجر' : 'Store Settings'}</CardTitle>
                    <CardDescription>{isRTL ? 'تكوين تفاصيل متجرك' : 'Configure your store details'}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div>
                      <Label htmlFor="storeName">{isRTL ? 'اسم المتجر' : 'Store Name'}</Label>
                      <Input 
                        id="storeName" 
                        value={storeName}
                        onChange={(e) => setStoreName(e.target.value)}
                      />
                    </div>
                    <div>
                      <Label htmlFor="storeUrl">{isRTL ? 'رابط المتجر' : 'Store URL'}</Label>
                      <Input 
                        id="storeUrl" 
                        value={storeUrl}
                        onChange={(e) => setStoreUrl(e.target.value)}
                        placeholder="my-store.khan.eg"
                      />
                    </div>
                    <div>
                      <Label htmlFor="currency">{isRTL ? 'العملة' : 'Currency'}</Label>
                      <select 
                        id="currency" 
                        className="w-full p-2 border border-border rounded-lg bg-background"
                        value={currency}
                        onChange={(e) => setCurrency(e.target.value)}
                      >
                        <option value="EGP">EGP - Egyptian Pound</option>
                        <option value="USD">USD - US Dollar</option>
                        <option value="EUR">EUR - Euro</option>
                      </select>
                    </div>
                    <div>
                      <Label htmlFor="timezone">{isRTL ? 'المنطقة الزمنية' : 'Timezone'}</Label>
                      <select 
                        id="timezone" 
                        className="w-full p-2 border border-border rounded-lg bg-background"
                        value={timezone}
                        onChange={(e) => setTimezone(e.target.value)}
                      >
                        <option value="Africa/Cairo">Africa/Cairo (GMT+2)</option>
                        <option value="Europe/London">Europe/London (GMT+0)</option>
                        <option value="America/New_York">America/New_York (GMT-5)</option>
                      </select>
                    </div>
                    <Button onClick={handleSaveStoreSettings} disabled={saving}>
                      {saving && <Loader2 className="w-4 h-4 me-2 animate-spin" />}
                      {isRTL ? 'حفظ إعدادات المتجر' : 'Save Store Settings'}
                    </Button>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
};

export default DashboardSettings;
