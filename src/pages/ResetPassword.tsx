import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Eye, EyeOff, CheckCircle } from 'lucide-react';
import { LanguageToggle } from '@/components/LanguageToggle';
import { useToast } from '@/hooks/use-toast';
import { useLanguage } from '@/contexts/LanguageContext';
import khanLogo from '@/assets/khan-logo.png';

const ResetPassword = () => {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [sessionChecked, setSessionChecked] = useState(false);
  const [hasSession, setHasSession] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();
  const { isRTL } = useLanguage();

  useEffect(() => {
    let mounted = true;
    supabase.auth
      .getSession()
      .then(({ data }) => {
        if (!mounted) return;
        setHasSession(Boolean(data.session));
      })
      .finally(() => {
        if (!mounted) return;
        setSessionChecked(true);
      });

    return () => {
      mounted = false;
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (sessionChecked && !hasSession) {
      toast({
        title: isRTL ? 'انتهت صلاحية الرابط' : 'Reset link expired',
        description: isRTL 
          ? 'يرجى طلب رابط جديد لإعادة تعيين كلمة المرور والمحاولة مرة أخرى.'
          : 'Please request a new password reset link and try again.',
        variant: 'destructive',
      });
      return;
    }
    
    if (password !== confirmPassword) {
      toast({
        title: isRTL ? 'كلمات المرور غير متطابقة' : 'Password mismatch',
        description: isRTL ? 'يرجى التأكد من تطابق كلمات المرور' : 'Please make sure your passwords match',
        variant: 'destructive',
      });
      return;
    }

    if (password.length < 8) {
      toast({
        title: isRTL ? 'كلمة المرور قصيرة جداً' : 'Password too short',
        description: isRTL ? 'يجب أن تكون كلمة المرور 8 أحرف على الأقل' : 'Password must be at least 8 characters long',
        variant: 'destructive',
      });
      return;
    }

    setIsLoading(true);

    try {
      const { error } = await supabase.auth.updateUser({ password });

      if (error) {
        toast({
          title: isRTL ? 'تعذر تحديث كلمة المرور' : 'Could not update password',
          description: error.message,
          variant: 'destructive',
        });
        return;
      }

      setIsSuccess(true);
      toast({
        title: isRTL ? 'تم تحديث كلمة المرور' : 'Password updated',
        description: isRTL ? 'يمكنك الآن تسجيل الدخول بكلمة المرور الجديدة.' : 'You can now sign in with your new password.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoToLogin = () => {
    navigate('/login');
  };

  if (isSuccess) {
    return (
      <div className="min-h-screen bg-primary flex items-center justify-center p-4 relative overflow-hidden">
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23d4a853' fill-opacity='1'%3E%3Cpath d='M30 0L35 5L30 10L25 5zM0 30L5 25L10 30L5 35zM60 30L55 25L50 30L55 35zM30 60L35 55L30 50L25 55z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}></div>

        <div className="w-full max-w-md relative z-10">
          <Card className="shadow-lg border border-accent/20 bg-card">
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 bg-success/15 rounded-full flex items-center justify-center mx-auto mb-4 border border-success/30">
                <CheckCircle className="w-8 h-8 text-success" />
              </div>
              <h2 className="text-xl font-semibold text-foreground mb-2">
                {isRTL ? 'تم إعادة تعيين كلمة المرور بنجاح' : 'Password Reset Successfully'}
              </h2>
              <p className="text-muted-foreground mb-6">
                {isRTL 
                  ? 'تم تحديث كلمة المرور الخاصة بك. يمكنك الآن تسجيل الدخول بكلمة المرور الجديدة.'
                  : 'Your password has been updated. You can now sign in with your new password.'}
              </p>
              <Button 
                onClick={handleGoToLogin}
                className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-semibold"
              >
                {isRTL ? 'المتابعة لتسجيل الدخول' : 'Continue to Login'}
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-primary flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23d4a853' fill-opacity='1'%3E%3Cpath d='M30 0L35 5L30 10L25 5zM0 30L5 25L10 30L5 35zM60 30L55 25L50 30L55 35zM30 60L35 55L30 50L25 55z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
      }}></div>

      <div className="w-full max-w-md relative z-10">
        {/* Header */}
        <div className="text-center mb-6">
          <div className="flex justify-center mb-4">
            <img 
              src={khanLogo} 
              alt="Khan" 
              className="h-16 w-auto"
            />
          </div>
          <h1 className="text-2xl font-bold text-primary-foreground mb-1">
            {isRTL ? 'تعيين كلمة مرور جديدة' : 'Set New Password'}
          </h1>
          <p className="text-primary-foreground/70 text-sm">
            {isRTL ? 'أنشئ كلمة مرور آمنة لحسابك' : 'Create a secure password for your account'}
          </p>
        </div>

        <Card className="shadow-lg border border-accent/20 bg-card">
          <CardHeader className="space-y-1 pb-4">
            <div className="flex justify-between items-center">
              <CardTitle className="text-lg text-foreground">
                {isRTL ? 'إعادة تعيين كلمة المرور' : 'Reset Password'}
              </CardTitle>
              <LanguageToggle />
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="password" className="text-foreground">
                  {isRTL ? 'كلمة المرور الجديدة' : 'New Password'}
                </Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder={isRTL ? 'أدخل كلمة المرور الجديدة' : 'Enter new password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="h-11 pe-10 border-border"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute end-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
                <p className="text-xs text-muted-foreground">
                  {isRTL ? 'يجب أن تكون كلمة المرور 8 أحرف على الأقل' : 'Password must be at least 8 characters long'}
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="confirmPassword" className="text-foreground">
                  {isRTL ? 'تأكيد كلمة المرور الجديدة' : 'Confirm New Password'}
                </Label>
                <div className="relative">
                  <Input
                    id="confirmPassword"
                    type={showConfirmPassword ? 'text' : 'password'}
                    placeholder={isRTL ? 'أكّد كلمة المرور الجديدة' : 'Confirm new password'}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                    className="h-11 pe-10 border-border"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute end-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  >
                    {showConfirmPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              {/* Password Requirements */}
              <div className="bg-muted/30 rounded-lg p-3 border border-border/50">
                <h4 className="text-sm font-medium text-foreground mb-2">
                  {isRTL ? 'متطلبات كلمة المرور:' : 'Password Requirements:'}
                </h4>
                <ul className="text-xs text-muted-foreground space-y-1">
                  <li className={`flex items-center gap-2 ${password.length >= 8 ? 'text-success' : ''}`}>
                    <div className={`w-1.5 h-1.5 rounded-full ${password.length >= 8 ? 'bg-success' : 'bg-muted-foreground'}`} />
                    {isRTL ? '8 أحرف على الأقل' : 'At least 8 characters long'}
                  </li>
                  <li className={`flex items-center gap-2 ${/[A-Z]/.test(password) ? 'text-success' : ''}`}>
                    <div className={`w-1.5 h-1.5 rounded-full ${/[A-Z]/.test(password) ? 'bg-success' : 'bg-muted-foreground'}`} />
                    {isRTL ? 'يحتوي على حرف كبير' : 'Contains uppercase letter'}
                  </li>
                  <li className={`flex items-center gap-2 ${/[0-9]/.test(password) ? 'text-success' : ''}`}>
                    <div className={`w-1.5 h-1.5 rounded-full ${/[0-9]/.test(password) ? 'bg-success' : 'bg-muted-foreground'}`} />
                    {isRTL ? 'يحتوي على رقم' : 'Contains number'}
                  </li>
                  <li className={`flex items-center gap-2 ${password === confirmPassword && password.length > 0 ? 'text-success' : ''}`}>
                    <div className={`w-1.5 h-1.5 rounded-full ${password === confirmPassword && password.length > 0 ? 'bg-success' : 'bg-muted-foreground'}`} />
                    {isRTL ? 'كلمات المرور متطابقة' : 'Passwords match'}
                  </li>
                </ul>
              </div>

              <Button
                type="submit" 
                className="w-full h-11 bg-accent hover:bg-accent/90 text-accent-foreground font-semibold"
                disabled={isLoading || !sessionChecked}
              >
                {isLoading 
                  ? (isRTL ? 'جاري تحديث كلمة المرور...' : 'Updating Password...') 
                  : (isRTL ? 'تحديث كلمة المرور' : 'Update Password')}
              </Button>
            </form>

            <div className="text-center text-sm text-muted-foreground">
              {isRTL ? 'تتذكر كلمة المرور؟' : 'Remember your password?'}{' '}
              <Link to="/login" className="text-accent hover:text-accent/80 font-medium transition-colors">
                {isRTL ? 'تسجيل الدخول' : 'Sign in'}
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default ResetPassword;
