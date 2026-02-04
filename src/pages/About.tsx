import { Navigation } from '@/components/Navigation';
import { Footer } from '@/components/Footer';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Users, Target, Award, Globe, ArrowRight, ArrowLeft, Briefcase, BookOpen, Mail, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';

const About = () => {
  const { isRTL } = useLanguage();
  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;

  const values = [
    {
      icon: Users,
      title: isRTL ? 'العميل أولاً' : 'Customer First',
      description: isRTL 
        ? 'نضع الشركات المصرية في قلب كل ما نفعله.'
        : 'We put Egyptian businesses at the heart of everything we do.'
    },
    {
      icon: Target,
      title: isRTL ? 'البساطة' : 'Simplicity',
      description: isRTL
        ? 'جعل بناء المواقع متاحاً للجميع، بغض النظر عن المهارة التقنية.'
        : 'Making website building accessible to everyone, regardless of technical skill.'
    },
    {
      icon: Award,
      title: isRTL ? 'الجودة' : 'Quality',
      description: isRTL
        ? 'تقديم مواقع احترافية تساعد الشركات على النجاح.'
        : 'Delivering professional-grade websites that help businesses succeed.'
    },
    {
      icon: Globe,
      title: isRTL ? 'التركيز المحلي' : 'Local Focus',
      description: isRTL
        ? 'مصمم خصيصاً للسوق المصري مع دعم اللغة العربية.'
        : 'Built specifically for the Egyptian market with Arabic support.'
    }
  ];

  const team = [
    { name: isRTL ? 'أحمد حسن' : 'Ahmed Hassan', role: isRTL ? 'الرئيس التنفيذي والمؤسس' : 'CEO & Founder' },
    { name: isRTL ? 'سارة محمد' : 'Sara Mohamed', role: isRTL ? 'مديرة التقنية' : 'CTO' },
    { name: isRTL ? 'عمر يوسف' : 'Omar Youssef', role: isRTL ? 'رئيس التصميم' : 'Head of Design' },
    { name: isRTL ? 'نور إبراهيم' : 'Nour Ibrahim', role: isRTL ? 'نجاح العملاء' : 'Customer Success' }
  ];

  const subPages = [
    {
      icon: Briefcase,
      title: isRTL ? 'الوظائف' : 'Careers',
      description: isRTL
        ? 'انضم إلى فريقنا وساعد في تشكيل مستقبل التجارة الإلكترونية في مصر.'
        : 'Join our team and help shape the future of e-commerce in Egypt.',
      href: '/careers',
      cta: isRTL ? 'عرض الوظائف المتاحة' : 'View Open Positions'
    },
    {
      icon: BookOpen,
      title: isRTL ? 'المدونة' : 'Blog',
      description: isRTL
        ? 'رؤى ونصائح وأخبار حول تنمية عملك عبر الإنترنت.'
        : 'Insights, tips, and news about growing your online business.',
      href: '/blog',
      cta: isRTL ? 'قراءة المقالات' : 'Read Articles'
    },
    {
      icon: Mail,
      title: isRTL ? 'اتصل بنا' : 'Contact Us',
      description: isRTL
        ? 'تواصل مع فريقنا للدعم أو استفسارات الشراكة.'
        : 'Get in touch with our team for support or partnership inquiries.',
      href: '/contact',
      cta: isRTL ? 'إرسال رسالة' : 'Send Message'
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="py-16 md:py-20 bg-primary">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Sparkles className="w-5 h-5 text-accent" />
            <span className="text-accent font-medium tracking-widest text-sm">WE MODERNIZE THE CLASSICS</span>
            <Sparkles className="w-5 h-5 text-accent" />
          </div>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground mb-6">
            {isRTL ? 'عن' : 'About'}{' '}
            <span className="text-accent">Khan Sites</span>
          </h1>
          <p className="text-lg md:text-xl text-primary-foreground/80 max-w-3xl mx-auto">
            {isRTL
              ? 'مستوحاة من أكشاك خان الخليلي التاريخية، نحول البازارات التقليدية إلى متاجر إلكترونية حديثة. من الأكشاك المحلية إلى الشركات المتنامية، نجعل بناء المواقع بسيطاً ومتاحاً.'
              : "Inspired by the historic tent kiosks of Khan el-Khalili, we transform traditional bazaars into modern online stores. From local kiosks to growing enterprises, we make website building simple and accessible."}
          </p>
        </div>
      </section>

      {/* Quick Links to Sub-pages */}
      <section className="py-12 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-6">
            {subPages.map((page, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow border-border">
                <CardContent className="pt-6">
                  <div className="w-12 h-12 bg-accent/15 rounded-xl flex items-center justify-center mb-4">
                    <page.icon className="w-6 h-6 text-accent" />
                  </div>
                  <h3 className="font-semibold text-foreground text-lg mb-2">{page.title}</h3>
                  <p className="text-sm text-muted-foreground mb-4">{page.description}</p>
                  <Button asChild variant="link" className="p-0 h-auto text-accent hover:text-accent/80">
                    <Link to={page.href}>
                      {page.cta}
                      <ArrowIcon className="w-4 h-4 ms-1" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-6">
                {isRTL ? 'قصتنا' : 'Our Story'}
              </h2>
              <p className="text-muted-foreground mb-4">
                {isRTL
                  ? 'تأسست خان سايتس في القاهرة عام 2020، مستوحاة من أكشاك الخيام التاريخية في خان الخليلي - تلك البازارات النابضة بالحياة حيث كان التجار يبيعون بضائعهم تحت ظلال الخيام الملونة.'
                  : 'Founded in Cairo in 2020, Khan Sites was inspired by the historic tent kiosks of Khan el-Khalili - those vibrant bazaars where merchants sold their wares under the shade of colorful tent canopies.'}
              </p>
              <p className="text-muted-foreground mb-4">
                {isRTL
                  ? 'رأينا أن هؤلاء التجار يحتاجون إلى طريقة للدخول إلى العالم الرقمي دون فقدان روح تجارتهم التقليدية. أداة السحب والإفلات لدينا تحول أكشاك البازار إلى متاجر إلكترونية حديثة.'
                  : 'We saw that these merchants needed a way to enter the digital world without losing the soul of their traditional trade. Our drag-and-drop builder transforms bazaar kiosks into modern online stores.'}
              </p>
              <p className="text-muted-foreground">
                {isRTL
                  ? 'اليوم، ساعدنا أكثر من 10,000 رائد أعمال مصري في تأسيس حضورهم عبر الإنترنت - نحدّث الكلاسيكيات مع الحفاظ على جوهرها.'
                  : 'Today, we\'ve helped over 10,000 Egyptian entrepreneurs establish their online presence - modernizing the classics while preserving their essence.'}
              </p>
            </div>
            <div className="bg-primary rounded-2xl p-8 text-primary-foreground relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-3 bg-tent-pattern opacity-30"></div>
              <div className="grid grid-cols-2 gap-8 text-center pt-4">
                <div>
                  <div className="text-4xl font-bold text-accent">10K+</div>
                  <div className="text-primary-foreground/80">{isRTL ? 'موقع تم إنشاؤه' : 'Websites Created'}</div>
                </div>
                <div>
                  <div className="text-4xl font-bold text-accent">99.9%</div>
                  <div className="text-primary-foreground/80">{isRTL ? 'وقت التشغيل' : 'Uptime'}</div>
                </div>
                <div>
                  <div className="text-4xl font-bold text-accent">50+</div>
                  <div className="text-primary-foreground/80">{isRTL ? 'قالب' : 'Templates'}</div>
                </div>
                <div>
                  <div className="text-4xl font-bold text-accent">24/7</div>
                  <div className="text-primary-foreground/80">{isRTL ? 'الدعم' : 'Support'}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground text-center mb-12">
            {isRTL ? 'قيمنا' : 'Our Values'}
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <Card key={index} className="text-center border-border">
                <CardContent className="pt-6">
                  <div className="w-12 h-12 bg-secondary/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                    <value.icon className="w-6 h-6 text-secondary" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">{value.title}</h3>
                  <p className="text-sm text-muted-foreground">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground text-center mb-12">
            {isRTL ? 'فريقنا' : 'Our Team'}
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, index) => (
              <Card key={index} className="text-center border-border">
                <CardContent className="pt-6">
                  <div className="w-20 h-20 bg-accent/20 rounded-full mx-auto mb-4 flex items-center justify-center">
                    <span className="text-2xl font-bold text-accent">{member.name.charAt(0)}</span>
                  </div>
                  <h3 className="font-semibold text-foreground">{member.name}</h3>
                  <p className="text-sm text-muted-foreground">{member.role}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-primary-foreground mb-4">
            {isRTL ? 'هل أنت مستعد لبناء موقعك؟' : 'Ready to Build Your Website?'}
          </h2>
          <p className="text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
            {isRTL
              ? 'انضم إلى آلاف الشركات المصرية التي تستخدم خان سايتس بالفعل للنمو عبر الإنترنت.'
              : 'Join thousands of Egyptian businesses already using Khan Sites to grow online.'}
          </p>
          <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-primary font-semibold">
            <Link to="/signup">
              {isRTL ? 'ابدأ مجاناً' : 'Get Started Free'}
              <ArrowIcon className="w-5 h-5 ms-2" />
            </Link>
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
