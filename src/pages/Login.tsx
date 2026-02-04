import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { ToastAction } from '@/components/ui/toast';
import { Eye, EyeOff, ArrowLeft, ArrowRight } from 'lucide-react';
import { LanguageToggle } from '@/components/LanguageToggle';
import { useToast } from '@/hooks/use-toast';
import { useLanguage } from '@/contexts/LanguageContext';
import khanLogo from '@/assets/khan-logo.png';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();
  const { isRTL, t } = useLanguage();

  const BackArrow = isRTL ? ArrowRight : ArrowLeft;

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const normalizedEmail = email.trim().toLowerCase();
      const { error } = await supabase.auth.signInWithPassword({
        email: normalizedEmail,
        password,
      });

      if (error) {
        toast({
          title: isRTL ? 'فشل تسجيل الدخول' : 'Login failed',
          description:
            error.message === 'Invalid login credentials'
              ? (isRTL
                  ? 'بيانات الدخول غير صحيحة. جرّب إعادة تعيين كلمة المرور.'
                  : 'Invalid credentials. Try resetting your password.')
              : error.message,
          variant: 'destructive',
          action:
            error.message === 'Invalid login credentials' ? (
              <ToastAction altText="Reset password" onClick={() => navigate('/forgot-password')}>
                {isRTL ? 'إعادة تعيين' : 'Reset'}
              </ToastAction>
            ) : undefined,
        });
        return;
      }

      toast({
        title: isRTL ? 'تم تسجيل الدخول بنجاح!' : 'Login successful!',
        description: isRTL ? 'مرحباً بعودتك إلى خان سايتس' : 'Welcome back to Khan Sites',
      });

      navigate('/dashboard');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-primary flex items-center justify-center p-4">
      
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-6">
          <Link to="/" className="inline-flex items-center gap-2 mb-4 text-primary-foreground/70 hover:text-accent transition-colors">
            <BackArrow size={16} />
            {isRTL ? 'العودة للرئيسية' : 'Back to Home'}
          </Link>
          <div className="flex justify-center mb-4">
            <img 
              src={khanLogo} 
              alt="Khan" 
              className="h-16 w-auto"
            />
          </div>
          <h1 className="text-2xl font-bold text-primary-foreground mb-1">
            {isRTL ? 'مرحباً بعودتك' : 'Welcome Back'}
          </h1>
          <p className="text-primary-foreground/70 text-sm">
            {isRTL ? 'سجّل الدخول إلى حسابك' : 'Sign in to your account'}
          </p>
        </div>

        <Card className="shadow-lg border border-accent/20 bg-card">
          <CardHeader className="space-y-1 pb-4">
            <div className="flex justify-between items-center">
              <CardTitle className="text-lg text-foreground">{isRTL ? 'تسجيل الدخول' : 'Sign In'}</CardTitle>
              <LanguageToggle />
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email" className="text-foreground">{isRTL ? 'البريد الإلكتروني' : 'Email Address'}</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder={isRTL ? 'أدخل بريدك الإلكتروني' : 'Enter your email'}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="h-11 border-border"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password" className="text-foreground">{isRTL ? 'كلمة المرور' : 'Password'}</Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder={isRTL ? 'أدخل كلمة المرور' : 'Enter your password'}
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
              </div>

              <div className="flex justify-end">
                <Link 
                  to="/forgot-password" 
                  className="text-sm text-accent hover:text-accent/80 transition-colors"
                >
                  {isRTL ? 'نسيت كلمة المرور؟' : 'Forgot password?'}
                </Link>
              </div>

              <Button 
                type="submit" 
                className="w-full h-11 bg-accent hover:bg-accent/90 text-accent-foreground font-semibold"
                disabled={isLoading}
              >
                {isLoading 
                  ? (isRTL ? 'جاري تسجيل الدخول...' : 'Signing in...') 
                  : (isRTL ? 'تسجيل الدخول' : 'Sign In')}
              </Button>
            </form>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <Separator className="w-full" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-card px-2 text-muted-foreground">
                  {isRTL ? 'أو تابع مع' : 'Or continue with'}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <Button variant="outline" className="h-11 border-border hover:bg-accent/10 hover:border-accent/50">
                <svg className="w-4 h-4 me-2" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                </svg>
                Google
              </Button>
              <Button variant="outline" className="h-11 border-border hover:bg-accent/10 hover:border-accent/50">
                <svg className="w-4 h-4 me-2" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
                Facebook
              </Button>
            </div>

            <div className="text-center text-sm text-muted-foreground">
              {isRTL ? 'ليس لديك حساب؟' : "Don't have an account?"}{' '}
              <Link to="/signup" className="text-accent hover:text-accent/80 font-medium transition-colors">
                {isRTL ? 'إنشاء حساب' : 'Sign up'}
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Login;
