import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { ArrowLeft, ArrowRight, CreditCard, Building, Wallet, Shield, Check } from 'lucide-react';
import { LanguageToggle } from '@/components/LanguageToggle';
import { useToast } from '@/hooks/use-toast';
import { useLanguage } from '@/contexts/LanguageContext';

const Payment = () => {
  const [searchParams] = useSearchParams();
  const planFromUrl = searchParams.get('plan') || 'starter';
  const { isRTL } = useLanguage();
  const BackArrow = isRTL ? ArrowRight : ArrowLeft;
  
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [isLoading, setIsLoading] = useState(false);
  const [cardData, setCardData] = useState({
    number: '',
    name: '',
    expiry: '',
    cvv: ''
  });
  const navigate = useNavigate();
  const { toast } = useToast();

  const plans: Record<string, { name: string; price: string; features: string[] }> = {
    'free-trial': {
      name: isRTL ? 'تجربة مجانية' : 'Free Trial',
      price: isRTL ? 'مجاني لمدة 14 يوم' : 'Free for 14 days',
      features: isRTL 
        ? ['موقع واحد', 'قوالب أساسية', 'شهادة SSL']
        : ['1 Website', 'Basic Templates', 'SSL Certificate']
    },
    starter: {
      name: isRTL ? 'المبتدئ' : 'Starter',
      price: isRTL ? '99 ج.م/شهر' : '99 EGP/month',
      features: isRTL 
        ? ['3 مواقع', 'جميع القوالب', 'نطاق مخصص', 'دعم العربية']
        : ['3 Websites', 'All Templates', 'Custom Domain', 'Arabic Support']
    },
    professional: {
      name: isRTL ? 'الاحترافي' : 'Professional',
      price: isRTL ? '249 ج.م/شهر' : '249 EGP/month',
      features: isRTL 
        ? ['10 مواقع', 'قوالب مميزة', 'ميزات التجارة الإلكترونية', 'تحليلات متقدمة']
        : ['10 Websites', 'Premium Templates', 'E-commerce Features', 'Advanced Analytics']
    },
    enterprise: {
      name: isRTL ? 'المؤسسات' : 'Enterprise',
      price: isRTL ? 'تسعير مخصص' : 'Custom Pricing',
      features: isRTL 
        ? ['مواقع غير محدودة', 'علامة بيضاء', 'مدير مخصص', 'تطوير مخصص']
        : ['Unlimited Websites', 'White Label', 'Dedicated Manager', 'Custom Development']
    }
  };

  const selectedPlan = plans[planFromUrl] || plans.starter;

  const handlePayment = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    toast({
      title: isRTL ? 'تمت عملية الدفع بنجاح!' : 'Payment successful!',
      description: isRTL ? 'اشتراكك نشط الآن. لنقم بإعداد متجرك!' : "Your subscription is now active. Let's set up your store!",
    });
    
    navigate('/onboarding/templates');
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-primary flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23d4a853' fill-opacity='1'%3E%3Cpath d='M30 0L35 5L30 10L25 5zM0 30L5 25L10 30L5 35zM60 30L55 25L50 30L55 35zM30 60L35 55L30 50L25 55z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
      }}></div>

      <div className="w-full max-w-4xl relative z-10">
        {/* Progress Steps */}
        <div className="flex items-center justify-center mb-8">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-secondary text-secondary-foreground flex items-center justify-center text-sm font-medium">
              <Check size={16} />
            </div>
            <span className="text-sm text-primary-foreground/70">{isRTL ? 'الحساب' : 'Account'}</span>
          </div>
          <div className="w-12 h-0.5 bg-secondary mx-2" />
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-accent text-accent-foreground flex items-center justify-center text-sm font-medium">2</div>
            <span className="text-sm font-medium text-primary-foreground">{isRTL ? 'الدفع' : 'Payment'}</span>
          </div>
          <div className="w-12 h-0.5 bg-primary-foreground/20 mx-2" />
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-primary-foreground/10 text-primary-foreground/50 flex items-center justify-center text-sm font-medium">3</div>
            <span className="text-sm text-primary-foreground/50">{isRTL ? 'القالب' : 'Template'}</span>
          </div>
          <div className="w-12 h-0.5 bg-primary-foreground/20 mx-2" />
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-primary-foreground/10 text-primary-foreground/50 flex items-center justify-center text-sm font-medium">4</div>
            <span className="text-sm text-primary-foreground/50">{isRTL ? 'بيانات المتجر' : 'Store Info'}</span>
          </div>
        </div>

        {/* Header */}
        <div className="text-center mb-6">
          <Link to="/signup" className="inline-flex items-center gap-2 mb-4 text-primary-foreground/70 hover:text-accent transition-colors">
            <BackArrow size={16} />
            {isRTL ? 'العودة للتسجيل' : 'Back to Sign Up'}
          </Link>
          <h1 className="text-2xl font-bold text-primary-foreground mb-2">
            {isRTL ? 'أكمل عملية الدفع' : 'Complete Your Payment'}
          </h1>
          <p className="text-primary-foreground/70">
            {isRTL 
              ? `دفع آمن لتفعيل باقة ${selectedPlan.name}` 
              : `Secure payment to activate your ${selectedPlan.name} plan`}
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {/* Payment Form */}
          <Card className="md:col-span-2 shadow-lg border border-accent/20 bg-card">
            <CardHeader className="space-y-1 pb-4">
              <div className="flex justify-between items-center">
                <CardTitle className="text-lg text-foreground">
                  {isRTL ? 'طريقة الدفع' : 'Payment Method'}
                </CardTitle>
                <LanguageToggle />
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod} className="grid grid-cols-3 gap-3">
                <div>
                  <RadioGroupItem value="card" id="card" className="peer sr-only" />
                  <Label
                    htmlFor="card"
                    className="flex flex-col items-center justify-center rounded-lg border-2 border-border p-4 hover:bg-muted/50 peer-data-[state=checked]:border-accent peer-data-[state=checked]:bg-accent/5 cursor-pointer transition-all"
                  >
                    <CreditCard className="mb-2 h-5 w-5" />
                    <span className="text-sm font-medium">{isRTL ? 'بطاقة ائتمان' : 'Credit Card'}</span>
                  </Label>
                </div>
                <div>
                  <RadioGroupItem value="fawry" id="fawry" className="peer sr-only" />
                  <Label
                    htmlFor="fawry"
                    className="flex flex-col items-center justify-center rounded-lg border-2 border-border p-4 hover:bg-muted/50 peer-data-[state=checked]:border-accent peer-data-[state=checked]:bg-accent/5 cursor-pointer transition-all"
                  >
                    <Building className="mb-2 h-5 w-5" />
                    <span className="text-sm font-medium">{isRTL ? 'فوري' : 'Fawry'}</span>
                  </Label>
                </div>
                <div>
                  <RadioGroupItem value="vodafone" id="vodafone" className="peer sr-only" />
                  <Label
                    htmlFor="vodafone"
                    className="flex flex-col items-center justify-center rounded-lg border-2 border-border p-4 hover:bg-muted/50 peer-data-[state=checked]:border-accent peer-data-[state=checked]:bg-accent/5 cursor-pointer transition-all"
                  >
                    <Wallet className="mb-2 h-5 w-5" />
                    <span className="text-sm font-medium">{isRTL ? 'فودافون كاش' : 'Vodafone Cash'}</span>
                  </Label>
                </div>
              </RadioGroup>

              {paymentMethod === 'card' && (
                <form onSubmit={handlePayment} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="cardNumber" className="text-foreground">
                      {isRTL ? 'رقم البطاقة' : 'Card Number'}
                    </Label>
                    <Input
                      id="cardNumber"
                      placeholder="1234 5678 9012 3456"
                      value={cardData.number}
                      onChange={(e) => setCardData({ ...cardData, number: e.target.value })}
                      className="h-11 border-border"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="cardName" className="text-foreground">
                      {isRTL ? 'اسم حامل البطاقة' : 'Cardholder Name'}
                    </Label>
                    <Input
                      id="cardName"
                      placeholder={isRTL ? 'الاسم الكامل' : 'John Doe'}
                      value={cardData.name}
                      onChange={(e) => setCardData({ ...cardData, name: e.target.value })}
                      className="h-11 border-border"
                      required
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="expiry" className="text-foreground">
                        {isRTL ? 'تاريخ الانتهاء' : 'Expiry Date'}
                      </Label>
                      <Input
                        id="expiry"
                        placeholder="MM/YY"
                        value={cardData.expiry}
                        onChange={(e) => setCardData({ ...cardData, expiry: e.target.value })}
                        className="h-11 border-border"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="cvv" className="text-foreground">CVV</Label>
                      <Input
                        id="cvv"
                        placeholder="123"
                        value={cardData.cvv}
                        onChange={(e) => setCardData({ ...cardData, cvv: e.target.value })}
                        className="h-11 border-border"
                        required
                      />
                    </div>
                  </div>
                  <Button 
                    type="submit" 
                    className="w-full h-12 bg-accent hover:bg-accent/90 text-accent-foreground font-semibold text-lg"
                    disabled={isLoading}
                  >
                    {isLoading 
                      ? (isRTL ? 'جاري المعالجة...' : 'Processing...') 
                      : (isRTL ? `ادفع ${selectedPlan.price}` : `Pay ${selectedPlan.price}`)}
                  </Button>
                </form>
              )}

              {paymentMethod === 'fawry' && (
                <div className="text-center py-6">
                  <Building className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
                  <p className="text-muted-foreground mb-4">
                    {isRTL 
                      ? 'سيتم إنشاء كود فوري لك. ادفع في أي منفذ فوري خلال 48 ساعة.'
                      : 'A Fawry payment code will be generated for you. Pay at any Fawry outlet within 48 hours.'}
                  </p>
                  <Button 
                    onClick={handlePayment}
                    className="w-full h-12 bg-accent hover:bg-accent/90 text-accent-foreground font-semibold"
                    disabled={isLoading}
                  >
                    {isLoading 
                      ? (isRTL ? 'جاري إنشاء الكود...' : 'Generating Code...') 
                      : (isRTL ? 'إنشاء كود فوري' : 'Generate Fawry Code')}
                  </Button>
                </div>
              )}

              {paymentMethod === 'vodafone' && (
                <div className="text-center py-6">
                  <Wallet className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
                  <p className="text-muted-foreground mb-4">
                    {isRTL 
                      ? 'ادفع باستخدام محفظة فودافون كاش. أدخل رقم هاتفك المسجل.'
                      : 'Pay using your Vodafone Cash wallet. Enter your registered phone number.'}
                  </p>
                  <div className="space-y-4">
                    <Input placeholder="01XX XXX XXXX" className="h-11 border-border" />
                    <Button 
                      onClick={handlePayment}
                      className="w-full h-12 bg-accent hover:bg-accent/90 text-accent-foreground font-semibold"
                      disabled={isLoading}
                    >
                      {isLoading 
                        ? (isRTL ? 'جاري المعالجة...' : 'Processing...') 
                        : (isRTL ? 'الدفع بفودافون كاش' : 'Pay with Vodafone Cash')}
                    </Button>
                  </div>
                </div>
              )}

              <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
                <Shield className="w-4 h-4" />
                <span>
                  {isRTL 
                    ? 'دفعك مؤمن بتشفير SSL 256-bit'
                    : 'Your payment is secured with 256-bit SSL encryption'}
                </span>
              </div>
            </CardContent>
          </Card>

          {/* Order Summary */}
          <Card className="shadow-lg border border-accent/20 bg-card h-fit">
            <CardHeader>
              <CardTitle className="text-lg text-foreground">
                {isRTL ? 'ملخص الطلب' : 'Order Summary'}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-4 bg-muted/50 rounded-lg border border-border/50">
                <h3 className="font-semibold text-foreground mb-1">
                  {isRTL ? `باقة ${selectedPlan.name}` : `${selectedPlan.name} Plan`}
                </h3>
                <p className="text-2xl font-bold text-accent">{selectedPlan.price}</p>
              </div>
              <ul className="space-y-2">
                {selectedPlan.features.map((feature, index) => (
                  <li key={index} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Check className="w-4 h-4 text-success" />
                    {feature}
                  </li>
                ))}
              </ul>
              <div className="border-t border-border pt-4">
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">{isRTL ? 'الإجمالي' : 'Total'}</span>
                  <span className="text-xl font-bold text-foreground">{selectedPlan.price}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Payment;
