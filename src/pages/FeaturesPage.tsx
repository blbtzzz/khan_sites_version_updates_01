import { Navigation } from '@/components/Navigation';
import { Footer } from '@/components/Footer';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import { 
  Palette, 
  ShoppingCart, 
  CreditCard, 
  Languages, 
  BarChart3, 
  Shield,
  Smartphone,
  Zap,
  Users,
  Globe,
  HeadphonesIcon,
  Layers,
  Sparkles,
  ArrowRight,
  ArrowLeft
} from 'lucide-react';

const FeaturesPage = () => {
  const { isRTL } = useLanguage();
  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;

  const mainFeatures = [
    {
      icon: Palette,
      title: isRTL ? 'منشئ السحب والإفلات' : 'Drag & Drop Builder',
      description: isRTL 
        ? 'أنشئ مواقع مذهلة بدون أي معرفة برمجية. ببساطة اسحب العناصر وأفلتها حيث تريد.'
        : 'Build stunning websites without any coding knowledge. Simply drag elements and drop them where you want.',
      details: isRTL 
        ? ['محرر مرئي', 'معاينة فورية', 'تخطيطات مخصصة', 'أقسام جاهزة']
        : ['Visual editor', 'Real-time preview', 'Custom layouts', 'Pre-built sections'],
    },
    {
      icon: ShoppingCart,
      title: isRTL ? 'جاهز للتجارة الإلكترونية' : 'E-Commerce Ready',
      description: isRTL
        ? 'بيع المنتجات عبر الإنترنت مع حلول التجارة الإلكترونية المتكاملة. إدارة المخزون والطلبات والعملاء.'
        : 'Sell products online with our fully integrated e-commerce solution. Manage inventory, orders, and customers.',
      details: isRTL
        ? ['إدارة المنتجات', 'تتبع الطلبات', 'التحكم في المخزون', 'قاعدة بيانات العملاء']
        : ['Product management', 'Order tracking', 'Inventory control', 'Customer database'],
    },
    {
      icon: CreditCard,
      title: isRTL ? 'المدفوعات المحلية' : 'Local Payments',
      description: isRTL
        ? 'قبول المدفوعات عبر طرق الدفع المصرية الشائعة بما في ذلك فوري وبطاقات الائتمان والدفع عند الاستلام.'
        : 'Accept payments through popular Egyptian payment methods including Fawry, credit cards, and cash on delivery.',
      details: isRTL
        ? ['تكامل فوري', 'بطاقات ائتمان/خصم', 'الدفع عند الاستلام', 'دفع آمن']
        : ['Fawry integration', 'Credit/Debit cards', 'Cash on delivery', 'Secure checkout'],
    },
    {
      icon: Languages,
      title: isRTL ? 'دعم ثنائي اللغة' : 'Bilingual Support',
      description: isRTL
        ? 'إنشاء مواقع باللغتين الإنجليزية والعربية مع دعم كامل للتخطيط من اليمين إلى اليسار والتبديل السلس بين اللغات.'
        : 'Create websites in both English and Arabic with full RTL support and seamless language switching.',
      details: isRTL
        ? ['العربية والإنجليزية', 'دعم تخطيط RTL', 'ترجمة سهلة', 'تبديل اللغة']
        : ['Arabic & English', 'RTL layout support', 'Easy translation', 'Language toggle'],
    }
  ];

  const additionalFeatures = [
    { 
      icon: BarChart3, 
      title: isRTL ? 'لوحة التحليلات' : 'Analytics Dashboard', 
      description: isRTL ? 'تتبع مبيعاتك وزوارك وأدائك مع تحليلات مفصلة.' : 'Track your sales, visitors, and performance with detailed analytics.', 
    },
    { 
      icon: Shield, 
      title: isRTL ? 'آمن وموثوق' : 'Secure & Reliable', 
      description: isRTL ? 'شهادات SSL واستضافة آمنة لحماية عملك.' : 'SSL certificates and secure hosting to protect your business.', 
    },
    { 
      icon: Smartphone, 
      title: isRTL ? 'متجاوب مع الجوال' : 'Mobile Responsive', 
      description: isRTL ? 'جميع المواقع تبدو مثالية على أي جهاز تلقائياً.' : 'All websites look perfect on any device automatically.', 
    },
    { 
      icon: Zap, 
      title: isRTL ? 'تحميل سريع' : 'Fast Loading', 
      description: isRTL ? 'أداء محسّن لأفضل تجربة مستخدم.' : 'Optimized performance for the best user experience.', 
    },
    { 
      icon: Users, 
      title: isRTL ? 'تعاون الفريق' : 'Team Collaboration', 
      description: isRTL ? 'دعوة أعضاء الفريق للمساعدة في إدارة متجرك الإلكتروني.' : 'Invite team members to help manage your online store.', 
    },
    { 
      icon: Globe, 
      title: isRTL ? 'نطاقات مخصصة' : 'Custom Domains', 
      description: isRTL ? 'ربط اسم النطاق الخاص بك لمظهر احترافي.' : 'Connect your own domain name for a professional look.', 
    },
    { 
      icon: HeadphonesIcon, 
      title: isRTL ? 'دعم 24/7' : '24/7 Support', 
      description: isRTL ? 'احصل على المساعدة في أي وقت مع فريق الدعم المتخصص.' : 'Get help anytime with our dedicated support team.', 
    },
    { 
      icon: Layers, 
      title: isRTL ? 'مكتبة القوالب' : 'Template Library', 
      description: isRTL ? 'اختر من عشرات القوالب المصممة باحترافية.' : 'Choose from dozens of professionally designed templates.', 
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="py-16 md:py-20 bg-primary">
        <div className="container mx-auto px-4 text-center">
          <Badge className="mb-4 bg-accent/20 text-accent border-accent/40">
            <Sparkles className="w-3 h-3 me-1" />
            {isRTL ? 'ميزات قوية' : 'Powerful Features'}
          </Badge>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 text-primary-foreground">
            {isRTL ? 'كل ما تحتاجه للنجاح عبر الإنترنت' : 'Everything You Need to Succeed Online'}
          </h1>
          <p className="text-lg md:text-xl text-primary-foreground/80 max-w-3xl mx-auto mb-8">
            {isRTL 
              ? 'ميزات قوية مصممة خصيصاً للشركات المصرية. أنشئ وبع ونمو مع خان.'
              : 'Powerful features designed specifically for Egyptian businesses. Build, sell, and grow with Khan.'}
          </p>
          <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-primary font-semibold shadow-lg">
            <Link to="/signup">
              {isRTL ? 'ابدأ البناء مجاناً' : 'Start Building Free'}
              <ArrowIcon className="w-4 h-4 ms-2" />
            </Link>
          </Button>
        </div>
      </section>

      {/* Main Features */}
      <section className="py-16 md:py-20 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-center text-foreground mb-4">
            {isRTL ? 'الميزات الأساسية' : 'Core Features'}
          </h2>
          <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
            {isRTL ? 'كل ما تحتاجه لبناء وتنمية عملك عبر الإنترنت' : 'Everything you need to build and grow your online business'}
          </p>
          <div className="grid md:grid-cols-2 gap-6 md:gap-8">
            {mainFeatures.map((feature, index) => (
              <Card key={index} className="border-border hover:shadow-lg transition-all duration-300 hover:-translate-y-1 bg-card">
                <CardContent className="p-6 md:p-8">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-secondary rounded-xl shadow-md flex-shrink-0">
                      <feature.icon className="w-7 h-7 text-secondary-foreground" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg md:text-xl font-semibold text-foreground mb-2">
                        {feature.title}
                      </h3>
                      <p className="text-muted-foreground mb-4 text-sm md:text-base">
                        {feature.description}
                      </p>
                      <ul className="grid grid-cols-2 gap-2">
                        {feature.details.map((detail, idx) => (
                          <li key={idx} className="text-sm text-muted-foreground flex items-center gap-2">
                            <span className="w-2 h-2 bg-accent rounded-full flex-shrink-0" />
                            {detail}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Features */}
      <section className="py-16 md:py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-center text-foreground mb-4">
            {isRTL ? 'المزيد من الميزات القوية' : 'More Powerful Features'}
          </h2>
          <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
            {isRTL ? 'أدوات إضافية لمساعدة عملك على الازدهار' : 'Additional tools to help your business thrive'}
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {additionalFeatures.map((feature, index) => (
              <Card key={index} className="border-border text-center hover:shadow-lg transition-all duration-300 hover:-translate-y-1 group bg-card">
                <CardContent className="p-5 md:p-6">
                  <div className="w-12 h-12 md:w-14 md:h-14 bg-accent/15 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                    <feature.icon className="w-6 h-6 md:w-7 md:h-7 text-accent" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-20 bg-primary">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-primary-foreground mb-4">
            {isRTL ? 'هل أنت مستعد للبدء؟' : 'Ready to Get Started?'}
          </h2>
          <p className="text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
            {isRTL 
              ? 'انضم إلى آلاف الشركات المصرية التي تستخدم خان بالفعل لتنمية حضورها عبر الإنترنت.'
              : 'Join thousands of Egyptian businesses already using Khan to grow their online presence.'}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-primary font-semibold shadow-lg">
              <Link to="/signup">{isRTL ? 'أنشئ موقعك' : 'Create Your Website'}</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="border-2 border-accent/50 text-accent hover:bg-accent/10 hover:border-accent">
              <Link to="/pricing">{isRTL ? 'عرض الأسعار' : 'View Pricing'}</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default FeaturesPage;
