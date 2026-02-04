import { useState, useEffect } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import { ToastAction } from '@/components/ui/toast';
import { Eye, EyeOff, ArrowLeft, ArrowRight, Check, Star } from 'lucide-react';
import { LanguageToggle } from '@/components/LanguageToggle';
import { useToast } from '@/hooks/use-toast';
import { useLanguage } from '@/contexts/LanguageContext';
import khanLogo from '@/assets/khan-logo.png';

const Signup = () => {
  const { isRTL } = useLanguage();
  const BackArrow = isRTL ? ArrowRight : ArrowLeft;

  const plans = [
    {
      id: 'free-trial',
      name: isRTL ? 'تجربة مجانية' : 'Free Trial',
      price: isRTL ? 'مجاني' : 'Free',
      period: isRTL ? '14 يوم' : '14 days',
      features: isRTL 
        ? ['موقع واحد', 'قوالب أساسية', 'متجاوب مع الجوال', 'شهادة SSL']
        : ['1 Website', 'Basic Templates', 'Mobile Responsive', 'SSL Certificate'],
      requiresPayment: false
    },
    {
      id: 'starter',
      name: isRTL ? 'المبتدئ' : 'Starter',
      price: isRTL ? '99 ج.م' : '99 EGP',
      period: isRTL ? '/شهر' : '/month',
      features: isRTL
        ? ['3 مواقع', 'جميع القوالب', 'نطاق مخصص', 'دعم العربية', 'أدوات SEO']
        : ['3 Websites', 'All Templates', 'Custom Domain', 'Arabic Support', 'SEO Tools'],
      requiresPayment: true,
      popular: true
    },
    {
      id: 'professional',
      name: isRTL ? 'الاحترافي' : 'Professional',
      price: isRTL ? '249 ج.م' : '249 EGP',
      period: isRTL ? '/شهر' : '/month',
      features: isRTL
        ? ['10 مواقع', 'قوالب مميزة', 'ميزات التجارة الإلكترونية', 'تحليلات متقدمة', 'دعم الأولوية']
        : ['10 Websites', 'Premium Templates', 'E-commerce Features', 'Advanced Analytics', 'Priority Support'],
      requiresPayment: true
    },
    {
      id: 'enterprise',
      name: isRTL ? 'المؤسسات' : 'Enterprise',
      price: isRTL ? 'مخصص' : 'Custom',
      period: '',
      features: isRTL
        ? ['مواقع غير محدودة', 'علامة بيضاء', 'مدير مخصص', 'تطوير مخصص']
        : ['Unlimited Websites', 'White Label', 'Dedicated Manager', 'Custom Development'],
      requiresPayment: true
    }
  ];

  const [searchParams] = useSearchParams();
  const planFromUrl = searchParams.get('plan') || 'starter';

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    acceptTerms: false,
    selectedPlan: planFromUrl
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();

  useEffect(() => {
    if (planFromUrl) {
      setFormData(prev => ({ ...prev, selectedPlan: planFromUrl }));
    }
  }, [planFromUrl]);

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const selectedPlanData = plans.find(p => p.id === formData.selectedPlan) || plans[1];

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (formData.password !== formData.confirmPassword) {
      toast({
        title: isRTL ? "كلمات المرور غير متطابقة" : "Password mismatch",
        description: isRTL ? "يرجى التأكد من تطابق كلمات المرور" : "Please make sure your passwords match",
        variant: "destructive",
      });
      return;
    }

    if (!formData.acceptTerms) {
      toast({
        title: isRTL ? "قبول الشروط" : "Accept terms",
        description: isRTL ? "يرجى قبول الشروط والأحكام للمتابعة" : "Please accept the terms and conditions to continue",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);

    try {
      const normalizedEmail = formData.email.trim().toLowerCase();
      const { error } = await supabase.auth.signUp({
        email: normalizedEmail,
        password: formData.password,
        options: {
          emailRedirectTo: `${window.location.origin}/dashboard`,
          data: { full_name: formData.name },
        },
      });

      if (error) {
        const msg = error.message?.toLowerCase?.() ?? '';
        const isAlreadyRegistered =
          msg.includes('already registered') ||
          msg.includes('user already registered') ||
          msg.includes('already exists') ||
          msg.includes('user already exists');

        toast({
          title: isAlreadyRegistered
            ? (isRTL ? 'الحساب موجود بالفعل' : 'Account already exists')
            : (isRTL ? 'فشل إنشاء الحساب' : 'Signup failed'),
          description: isAlreadyRegistered
            ? (isRTL
                ? 'هذا البريد الإلكتروني مسجل بالفعل. سجّل الدخول أو أعد تعيين كلمة المرور.'
                : 'This email is already registered. Please sign in or reset your password.')
            : error.message,
          variant: 'destructive',
          action: isAlreadyRegistered ? (
            <ToastAction altText="Go to login" onClick={() => navigate('/login')}>
              {isRTL ? 'تسجيل الدخول' : 'Sign in'}
            </ToastAction>
          ) : undefined,
        });
        return;
      }

      toast({
        title: isRTL ? 'تم إنشاء الحساب بنجاح!' : 'Account created successfully!',
        description: selectedPlanData.requiresPayment
          ? (isRTL ? 'جاري الانتقال للدفع...' : 'Proceeding to payment...')
          : (isRTL ? 'لنختر قالباً لمتجرك!' : "Let's choose a template for your store!"),
      });

      if (selectedPlanData.requiresPayment) {
        navigate(`/payment?plan=${formData.selectedPlan}`);
      } else {
        navigate('/onboarding/templates');
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-primary flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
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
            {isRTL ? 'إنشاء حسابك' : 'Create Your Account'}
          </h1>
          <p className="text-primary-foreground/70 text-sm">
            {isRTL ? 'ابدأ ببناء موقعك الاحترافي اليوم' : 'Start building your professional website today'}
          </p>
        </div>

        <Card className="shadow-lg border border-accent/20 bg-card">
          <CardHeader className="space-y-1 pb-4">
            <div className="flex justify-between items-center">
              <CardTitle className="text-lg text-foreground">{isRTL ? 'إنشاء حساب' : 'Sign Up'}</CardTitle>
              <LanguageToggle />
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Plan Selection */}
            <div className="space-y-3">
              <Label className="text-foreground">{isRTL ? 'اختر خطتك' : 'Choose Your Plan'}</Label>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-3">
                {plans.map((plan) => (
                  <div
                    key={plan.id}
                    onClick={() => handleInputChange('selectedPlan', plan.id)}
                    className={`relative p-4 rounded-lg border-2 cursor-pointer transition-all ${
                      formData.selectedPlan === plan.id
                        ? 'border-accent bg-accent/5'
                        : 'border-border hover:border-accent/50'
                    }`}
                  >
                    {plan.popular && (
                      <Badge className="absolute -top-2 left-1/2 -translate-x-1/2 bg-accent text-accent-foreground text-xs">
                        <Star className="w-3 h-3 me-1 fill-current" />
                        {isRTL ? 'شائع' : 'Popular'}
                      </Badge>
                    )}
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-semibold text-sm text-foreground">{plan.name}</h3>
                      {formData.selectedPlan === plan.id && (
                        <Badge variant="default" className="bg-accent text-accent-foreground h-5 w-5 p-0 flex items-center justify-center">
                          <Check size={12} />
                        </Badge>
                      )}
                    </div>
                    <p className="text-lg font-bold text-accent">
                      {plan.price}
                      {plan.period && <span className="text-xs font-normal text-muted-foreground">{plan.period}</span>}
                    </p>
                    {!plan.requiresPayment && (
                      <Badge variant="outline" className="mt-2 text-xs border-secondary text-secondary">
                        {isRTL ? 'لا يتطلب دفع' : 'No payment required'}
                      </Badge>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <form onSubmit={handleSignup} className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-foreground">{isRTL ? 'الاسم الكامل' : 'Full Name'}</Label>
                  <Input
                    id="name"
                    type="text"
                    placeholder={isRTL ? 'أدخل اسمك الكامل' : 'Enter your full name'}
                    value={formData.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    required
                    className="h-11 border-border"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email" className="text-foreground">{isRTL ? 'البريد الإلكتروني' : 'Email Address'}</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder={isRTL ? 'أدخل بريدك الإلكتروني' : 'Enter your email'}
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    required
                    className="h-11 border-border"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="password" className="text-foreground">{isRTL ? 'كلمة المرور' : 'Password'}</Label>
                  <div className="relative">
                    <Input
                      id="password"
                      type={showPassword ? 'text' : 'password'}
                      placeholder={isRTL ? 'أنشئ كلمة مرور' : 'Create a password'}
                      value={formData.password}
                      onChange={(e) => handleInputChange('password', e.target.value)}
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

                <div className="space-y-2">
                  <Label htmlFor="confirmPassword" className="text-foreground">{isRTL ? 'تأكيد كلمة المرور' : 'Confirm Password'}</Label>
                  <div className="relative">
                    <Input
                      id="confirmPassword"
                      type={showConfirmPassword ? 'text' : 'password'}
                      placeholder={isRTL ? 'أكّد كلمة المرور' : 'Confirm your password'}
                      value={formData.confirmPassword}
                      onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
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
              </div>

              <div className="flex items-center gap-2">
                <Checkbox
                  id="terms"
                  checked={formData.acceptTerms}
                  onCheckedChange={(checked) => handleInputChange('acceptTerms', checked)}
                />
                <Label htmlFor="terms" className="text-sm text-muted-foreground">
                  {isRTL ? 'أوافق على' : 'I agree to the'}{' '}
                  <Link to="/terms" className="text-accent hover:text-accent/80 underline">
                    {isRTL ? 'الشروط والأحكام' : 'Terms & Conditions'}
                  </Link>{' '}
                  {isRTL ? 'و' : 'and'}{' '}
                  <Link to="/privacy" className="text-accent hover:text-accent/80 underline">
                    {isRTL ? 'سياسة الخصوصية' : 'Privacy Policy'}
                  </Link>
                </Label>
              </div>

              <Button 
                type="submit" 
                className="w-full h-11 bg-accent hover:bg-accent/90 text-accent-foreground font-semibold"
                disabled={isLoading}
              >
                {isLoading 
                  ? (isRTL ? 'جاري إنشاء الحساب...' : 'Creating account...')
                  : selectedPlanData.requiresPayment 
                    ? (isRTL ? 'المتابعة للدفع' : 'Continue to Payment')
                    : (isRTL ? 'إنشاء حساب وابدأ البناء' : 'Create Account & Start Building')}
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
              {isRTL ? 'لديك حساب بالفعل؟' : 'Already have an account?'}{' '}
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

export default Signup;
