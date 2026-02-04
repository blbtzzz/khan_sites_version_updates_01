import { useState } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft, ArrowRight, CheckCircle } from 'lucide-react';
import { LanguageToggle } from '@/components/LanguageToggle';
import { useToast } from '@/hooks/use-toast';
import { useLanguage } from '@/contexts/LanguageContext';
import khanLogo from '@/assets/khan-logo.png';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { toast } = useToast();
  const { isRTL } = useLanguage();

  const BackArrow = isRTL ? ArrowRight : ArrowLeft;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const normalizedEmail = email.trim().toLowerCase();

      const { error } = await supabase.auth.resetPasswordForEmail(normalizedEmail, {
        redirectTo: `${window.location.origin}/reset-password`,
      });

      if (error) {
        toast({
          title: isRTL ? 'تعذر إرسال رابط إعادة التعيين' : 'Could not send reset link',
          description: error.message,
          variant: 'destructive',
        });
        return;
      }

      setIsSubmitted(true);
      toast({
        title: isRTL ? 'تم إرسال رابط إعادة التعيين!' : 'Reset link sent!',
        description: isRTL ? 'تحقق من بريدك الإلكتروني للحصول على تعليمات إعادة تعيين كلمة المرور' : 'Check your email for password reset instructions',
      });
    } finally {
      setIsLoading(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-primary flex items-center justify-center p-4 relative overflow-hidden">
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23d4a853' fill-opacity='1'%3E%3Cpath d='M30 0L35 5L30 10L25 5zM0 30L5 25L10 30L5 35zM60 30L55 25L50 30L55 35zM30 60L35 55L30 50L25 55z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}></div>

        <div className="w-full max-w-md relative z-10">
          <div className="text-center mb-6">
            <Link to="/login" className="inline-flex items-center gap-2 mb-4 text-primary-foreground/70 hover:text-accent transition-colors">
              <BackArrow size={16} />
              {isRTL ? 'العودة لتسجيل الدخول' : 'Back to Login'}
            </Link>
          </div>

          <Card className="shadow-lg border border-accent/20 bg-card">
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 bg-success/15 rounded-full flex items-center justify-center mx-auto mb-4 border border-success/30">
                <CheckCircle className="w-8 h-8 text-success" />
              </div>
              <h2 className="text-xl font-semibold text-foreground mb-2">
                {isRTL ? 'تحقق من بريدك الإلكتروني' : 'Check Your Email'}
              </h2>
              <p className="text-muted-foreground mb-4">
                {isRTL ? 'لقد أرسلنا رابط إعادة تعيين كلمة المرور إلى:' : "We've sent a password reset link to:"}
              </p>
              <p className="font-medium text-foreground mb-6">{email}</p>
              <div className="space-y-3">
                <Button 
                  onClick={() => {
                    setIsSubmitted(false);
                    setEmail('');
                  }}
                  variant="outline" 
                  className="w-full border-border hover:bg-accent/10 hover:border-accent/50"
                >
                  {isRTL ? 'إرسال إلى بريد مختلف' : 'Send to Different Email'}
                </Button>
                <Link to="/login">
                  <Button variant="ghost" className="w-full">
                    {isRTL ? 'العودة لتسجيل الدخول' : 'Back to Login'}
                  </Button>
                </Link>
              </div>
              <p className="text-xs text-muted-foreground mt-4">
                {isRTL 
                  ? 'لم تستلم البريد؟ تحقق من مجلد البريد المزعج أو حاول مرة أخرى بعد بضع دقائق.'
                  : "Didn't receive the email? Check your spam folder or try again in a few minutes."}
              </p>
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
          <Link to="/login" className="inline-flex items-center gap-2 mb-4 text-primary-foreground/70 hover:text-accent transition-colors">
            <BackArrow size={16} />
            {isRTL ? 'العودة لتسجيل الدخول' : 'Back to Login'}
          </Link>
          <div className="flex justify-center mb-4">
            <img 
              src={khanLogo} 
              alt="Khan" 
              className="h-16 w-auto"
            />
          </div>
          <h1 className="text-2xl font-bold text-primary-foreground mb-1">
            {isRTL ? 'نسيت كلمة المرور؟' : 'Forgot Password?'}
          </h1>
          <p className="text-primary-foreground/70 text-sm">
            {isRTL ? 'أدخل بريدك الإلكتروني وسنرسل لك رابط إعادة التعيين' : "Enter your email and we'll send you a reset link"}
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
                <Label htmlFor="email" className="text-foreground">
                  {isRTL ? 'البريد الإلكتروني' : 'Email Address'}
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder={isRTL ? 'أدخل بريدك الإلكتروني' : 'Enter your email address'}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="h-11 border-border"
                />
                <p className="text-sm text-muted-foreground">
                  {isRTL 
                    ? 'سنرسل تعليمات إعادة تعيين كلمة المرور إلى هذا البريد.'
                    : "We'll send password reset instructions to this email address."}
                </p>
              </div>

              <Button 
                type="submit" 
                className="w-full h-11 bg-accent hover:bg-accent/90 text-accent-foreground font-semibold"
                disabled={isLoading}
              >
                {isLoading 
                  ? (isRTL ? 'جاري الإرسال...' : 'Sending...') 
                  : (isRTL ? 'إرسال رابط إعادة التعيين' : 'Send Reset Link')}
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

export default ForgotPassword;
