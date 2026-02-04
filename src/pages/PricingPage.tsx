import { Navigation } from '@/components/Navigation';
import { Footer } from '@/components/Footer';
import { PricingSection } from '@/components/PricingSection';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Check, Sparkles, HelpCircle } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

const PricingPage = () => {
  const { t, isRTL } = useLanguage();

  const faqs = [
    {
      question: isRTL ? 'هل يمكنني تغيير خطتي لاحقاً؟' : 'Can I change my plan later?',
      answer: isRTL 
        ? 'نعم، يمكنك الترقية أو التخفيض في أي وقت. ستنعكس التغييرات في دورة الفوترة التالية.'
        : 'Yes, you can upgrade or downgrade your plan at any time. Changes will be reflected in your next billing cycle.'
    },
    {
      question: isRTL ? 'ما هي مدة التجربة المجانية؟' : 'How long is the free trial?',
      answer: isRTL 
        ? 'التجربة المجانية مدتها 14 يوماً. لا حاجة لبطاقة ائتمان للبدء.'
        : 'The free trial is 14 days. No credit card required to start.'
    },
    {
      question: isRTL ? 'ما طرق الدفع المقبولة؟' : 'What payment methods do you accept?',
      answer: isRTL 
        ? 'نقبل بطاقات الائتمان/الخصم وفوري والتحويلات البنكية للعملاء المصريين.'
        : 'We accept credit/debit cards, Fawry, and bank transfers for Egyptian customers.'
    },
    {
      question: isRTL ? 'هل يمكنني الإلغاء في أي وقت؟' : 'Can I cancel anytime?',
      answer: isRTL 
        ? 'بالطبع. يمكنك إلغاء اشتراكك في أي وقت بدون رسوم إلغاء.'
        : 'Absolutely. You can cancel your subscription at any time with no cancellation fees.'
    },
    {
      question: isRTL ? 'هل تقدمون استرداد الأموال؟' : 'Do you offer refunds?',
      answer: isRTL 
        ? 'نعم! نقدم ضمان استرداد الأموال لمدة 30 يوماً إذا لم تكن راضياً عن خدمتنا.'
        : 'Yes! We offer a 30-day money-back guarantee if you\'re not satisfied with our service.'
    },
    {
      question: isRTL ? 'هل يوجد خصم للفوترة السنوية؟' : 'Is there a discount for annual billing?',
      answer: isRTL 
        ? 'نعم! وفر حتى 20% عند اختيار الفوترة السنوية على أي خطة.'
        : 'Yes! Save up to 20% when you choose annual billing on any plan.'
    }
  ];

  const comparisonFeatures = [
    { feature: isRTL ? 'عدد المواقع' : 'Websites', freeTrial: '1', starter: '3', pro: '10', enterprise: isRTL ? 'غير محدود' : 'Unlimited' },
    { feature: isRTL ? 'صفحات الموقع' : 'Website Pages', freeTrial: '3', starter: '10', pro: isRTL ? 'غير محدود' : 'Unlimited', enterprise: isRTL ? 'غير محدود' : 'Unlimited' },
    { feature: isRTL ? 'المنتجات' : 'Products', freeTrial: '—', starter: '—', pro: '500', enterprise: isRTL ? 'غير محدود' : 'Unlimited' },
    { feature: isRTL ? 'التخزين' : 'Storage', freeTrial: '500 MB', starter: '2 GB', pro: '10 GB', enterprise: '100 GB' },
    { feature: isRTL ? 'نطاق مخصص' : 'Custom Domain', freeTrial: false, starter: true, pro: true, enterprise: true },
    { feature: isRTL ? 'شهادة SSL' : 'SSL Certificate', freeTrial: true, starter: true, pro: true, enterprise: true },
    { feature: isRTL ? 'دعم العربية' : 'Arabic Support', freeTrial: true, starter: true, pro: true, enterprise: true },
    { feature: isRTL ? 'التجارة الإلكترونية' : 'E-commerce', freeTrial: false, starter: false, pro: true, enterprise: true },
    { feature: isRTL ? 'التحليلات' : 'Analytics', freeTrial: '—', starter: isRTL ? 'أساسي' : 'Basic', pro: isRTL ? 'متقدم' : 'Advanced', enterprise: isRTL ? 'مميز' : 'Premium' },
    { feature: isRTL ? 'الدعم' : 'Support', freeTrial: isRTL ? 'بريد' : 'Email', starter: isRTL ? 'بريد' : 'Email', pro: isRTL ? 'أولوية' : 'Priority', enterprise: isRTL ? 'مخصص 24/7' : '24/7 Dedicated' },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="py-16 md:py-20 bg-primary">
        <div className="container mx-auto px-4 text-center">
          <Badge className="mb-4 bg-accent/20 text-accent border-accent/40">
            <Sparkles className="w-3 h-3 me-1" />
            {isRTL ? 'خطط مرنة' : 'Flexible Plans'}
          </Badge>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 text-primary-foreground">
            {t('pricing.title')}
          </h1>
          <p className="text-lg md:text-xl text-primary-foreground/80 max-w-2xl mx-auto">
            {isRTL 
              ? 'اختر الخطة المثالية لعملك. جميع الخطط تشمل تجربة مجانية لمدة 14 يوماً.'
              : 'Choose the perfect plan for your business. All plans include a 14-day free trial.'}
          </p>
        </div>
      </section>

      {/* Pricing Cards */}
      <PricingSection />

      {/* Feature Comparison */}
      <section className="py-16 md:py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-center text-foreground mb-4">
            {isRTL ? 'مقارنة الخطط' : 'Compare Plans'}
          </h2>
          <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
            {isRTL ? 'اعثر على الخطة المثالية لاحتياجاتك' : 'Find the perfect plan for your needs'}
          </p>
          <div className="overflow-x-auto">
            <table className="w-full max-w-5xl mx-auto">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-4 px-4 text-foreground font-semibold">
                    {isRTL ? 'الميزة' : 'Feature'}
                  </th>
                  <th className="text-center py-4 px-4">
                    <span className="text-foreground font-semibold">{t('pricing.freeTrial')}</span>
                  </th>
                  <th className="text-center py-4 px-4">
                    <span className="text-foreground font-semibold">{t('pricing.starter')}</span>
                  </th>
                  <th className="text-center py-4 px-4 bg-accent/10 rounded-t-lg">
                    <Badge className="bg-accent text-primary mb-1">{t('pricing.popular')}</Badge>
                    <span className="block text-foreground font-semibold">{t('pricing.professional')}</span>
                  </th>
                  <th className="text-center py-4 px-4">
                    <span className="text-foreground font-semibold">{t('pricing.enterprise')}</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {comparisonFeatures.map((row, index) => (
                  <tr key={index} className="border-b border-border/50 hover:bg-muted/30 transition-colors">
                    <td className="py-4 px-4 text-foreground font-medium">{row.feature}</td>
                    <td className="text-center py-4 px-4">
                      {typeof row.freeTrial === 'boolean' ? (
                        row.freeTrial ? <Check className="w-5 h-5 text-secondary mx-auto" /> : <span className="text-muted-foreground">—</span>
                      ) : <span className="text-foreground">{row.freeTrial}</span>}
                    </td>
                    <td className="text-center py-4 px-4">
                      {typeof row.starter === 'boolean' ? (
                        row.starter ? <Check className="w-5 h-5 text-secondary mx-auto" /> : <span className="text-muted-foreground">—</span>
                      ) : <span className="text-foreground">{row.starter}</span>}
                    </td>
                    <td className="text-center py-4 px-4 bg-accent/10">
                      {typeof row.pro === 'boolean' ? (
                        row.pro ? <Check className="w-5 h-5 text-secondary mx-auto" /> : <span className="text-muted-foreground">—</span>
                      ) : <span className="text-foreground font-medium">{row.pro}</span>}
                    </td>
                    <td className="text-center py-4 px-4">
                      {typeof row.enterprise === 'boolean' ? (
                        row.enterprise ? <Check className="w-5 h-5 text-secondary mx-auto" /> : <span className="text-muted-foreground">—</span>
                      ) : <span className="text-foreground">{row.enterprise}</span>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 md:py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-center gap-2 mb-4">
            <HelpCircle className="w-6 h-6 text-accent" />
            <h2 className="text-2xl md:text-3xl font-bold text-center text-foreground">
              {isRTL ? 'الأسئلة الشائعة' : 'Frequently Asked Questions'}
            </h2>
          </div>
          <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
            {isRTL ? 'لديك أسئلة؟ لدينا إجابات.' : 'Got questions? We\'ve got answers.'}
          </p>
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {faqs.map((faq, index) => (
              <Card key={index} className="border-border hover:shadow-lg transition-all duration-300 hover:-translate-y-1 bg-card">
                <CardContent className="p-6">
                  <h3 className="font-semibold text-foreground mb-2 flex items-start gap-2">
                    <span className="w-6 h-6 bg-accent/15 rounded-full flex items-center justify-center text-sm text-accent flex-shrink-0">
                      {index + 1}
                    </span>
                    {faq.question}
                  </h3>
                  <p className="text-muted-foreground text-sm ms-8">{faq.answer}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default PricingPage;
