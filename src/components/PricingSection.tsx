import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Check, Star, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';

export const PricingSection = () => {
  const { t, isRTL } = useLanguage();

  const plans = [
    {
      nameKey: 'pricing.freeTrial',
      price: t('pricing.free'),
      period: isRTL ? '14 يوم' : '14 days',
      description: isRTL ? 'جرب منصتنا مجاناً' : 'Try our platform for free',
      badge: null,
      features: [
        { text: isRTL ? 'موقع واحد' : '1 Website', included: true },
        { text: isRTL ? '3 صفحات فقط' : '3 Pages Only', included: true },
        { text: isRTL ? 'قوالب أساسية' : 'Basic Templates', included: true },
        { text: isRTL ? 'شهادة SSL' : 'SSL Certificate', included: true },
        { text: isRTL ? 'دعم البريد الإلكتروني' : 'Email Support', included: true },
        { text: isRTL ? 'نطاق مخصص' : 'Custom Domain', included: false },
        { text: isRTL ? 'أدوات التجارة الإلكترونية' : 'E-commerce Tools', included: false },
        { text: isRTL ? 'التحليلات' : 'Analytics', included: false },
      ],
      ctaKey: 'pricing.startFreeTrial',
      ctaLink: '/signup?plan=free-trial',
      popular: false
    },
    {
      nameKey: 'pricing.starter',
      price: '99',
      period: isRTL ? '/شهر' : '/month',
      description: isRTL ? 'مثالي للأعمال الصغيرة' : 'Perfect for small businesses',
      badge: null,
      features: [
        { text: isRTL ? '3 مواقع' : '3 Websites', included: true },
        { text: isRTL ? '10 صفحات لكل موقع' : '10 Pages per Website', included: true },
        { text: isRTL ? 'جميع القوالب' : 'All Templates', included: true },
        { text: isRTL ? 'نطاق مخصص' : 'Custom Domain', included: true },
        { text: isRTL ? 'دعم العربية' : 'Arabic Support', included: true },
        { text: isRTL ? 'أدوات SEO' : 'SEO Tools', included: true },
        { text: isRTL ? 'التحليلات الأساسية' : 'Basic Analytics', included: true },
        { text: isRTL ? 'أدوات التجارة الإلكترونية' : 'E-commerce Tools', included: false },
      ],
      ctaKey: 'pricing.getStarted',
      ctaLink: '/signup?plan=starter',
      popular: false
    },
    {
      nameKey: 'pricing.professional',
      price: '249',
      period: isRTL ? '/شهر' : '/month',
      description: isRTL ? 'للأعمال المتنامية' : 'For growing businesses',
      badge: t('pricing.popular'),
      features: [
        { text: isRTL ? '10 مواقع' : '10 Websites', included: true },
        { text: isRTL ? 'صفحات غير محدودة' : 'Unlimited Pages', included: true },
        { text: isRTL ? 'قوالب مميزة' : 'Premium Templates', included: true },
        { text: isRTL ? 'متجر إلكتروني كامل' : 'Full E-commerce Store', included: true },
        { text: isRTL ? 'تحليلات متقدمة' : 'Advanced Analytics', included: true },
        { text: isRTL ? 'أدوات التسويق' : 'Marketing Tools', included: true },
        { text: isRTL ? 'دعم الأولوية' : 'Priority Support', included: true },
        { text: isRTL ? 'كود مخصص' : 'Custom Code', included: true },
      ],
      ctaKey: 'pricing.getStarted',
      ctaLink: '/signup?plan=professional',
      popular: true
    },
    {
      nameKey: 'pricing.enterprise',
      price: isRTL ? 'مخصص' : 'Custom',
      period: '',
      description: isRTL ? 'للشركات الكبيرة والوكالات' : 'For large businesses & agencies',
      badge: null,
      features: [
        { text: isRTL ? 'مواقع غير محدودة' : 'Unlimited Websites', included: true },
        { text: isRTL ? 'علامة بيضاء' : 'White Label', included: true },
        { text: isRTL ? 'مدير حساب مخصص' : 'Dedicated Account Manager', included: true },
        { text: isRTL ? 'تطوير مخصص' : 'Custom Development', included: true },
        { text: isRTL ? 'ضمان SLA' : 'SLA Guarantee', included: true },
        { text: isRTL ? 'أمان متقدم' : 'Advanced Security', included: true },
        { text: isRTL ? 'تعاون الفريق' : 'Team Collaboration', included: true },
        { text: isRTL ? 'تكاملات مخصصة' : 'Custom Integrations', included: true },
      ],
      ctaKey: 'pricing.contactSales',
      ctaLink: '/contact',
      popular: false
    }
  ];

  return (
    <section id="pricing" className="py-16 md:py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-2xl md:text-4xl font-bold text-foreground mb-4 md:mb-6">
            {t('pricing.title')}
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            {t('pricing.subtitle')}
          </p>
        </div>

        {/* Pricing Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {plans.map((plan, index) => (
            <Card 
              key={index}
              className={`relative overflow-hidden transition-all duration-medium hover:shadow-strong hover:-translate-y-1 ${
                plan.popular ? 'border-secondary shadow-medium ring-2 ring-secondary/20' : 'border-border/50'
              }`}
            >
              {plan.badge && (
                <div className="absolute top-0 right-0 left-0">
                  <div className="bg-accent text-primary text-xs font-semibold py-2 text-center flex items-center justify-center gap-1">
                    <Star className="w-3 h-3 fill-current" />
                    {plan.badge}
                  </div>
                </div>
              )}
              
              <CardHeader className={`text-center ${plan.badge ? 'pt-12' : 'pt-6'}`}>
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  {t(plan.nameKey)}
                </h3>
                <div className="mb-2">
                  <span className="text-4xl font-bold text-foreground">
                    {plan.price === 'Custom' || plan.price === 'مخصص' || plan.price === t('pricing.free') 
                      ? plan.price 
                      : `${plan.price} EGP`}
                  </span>
                  {plan.period && (
                    <span className="text-muted-foreground">{plan.period}</span>
                  )}
                </div>
                <p className="text-sm text-muted-foreground">
                  {plan.description}
                </p>
              </CardHeader>

              <CardContent className="space-y-4">
                <ul className="space-y-3">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center gap-2 text-sm">
                      {feature.included ? (
                        <Check className="w-4 h-4 text-success flex-shrink-0" />
                      ) : (
                        <X className="w-4 h-4 text-muted-foreground/50 flex-shrink-0" />
                      )}
                      <span className={feature.included ? 'text-muted-foreground' : 'text-muted-foreground/50 line-through'}>
                        {feature.text}
                      </span>
                    </li>
                  ))}
                </ul>

                <Button 
                  asChild
                  className={`w-full ${
                    plan.popular 
                      ? 'bg-accent hover:bg-accent/90 text-primary font-semibold' 
                      : 'bg-primary hover:bg-primary/90 text-primary-foreground'
                  }`}
                  size="lg"
                >
                  <Link to={plan.ctaLink}>{t(plan.ctaKey)}</Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
