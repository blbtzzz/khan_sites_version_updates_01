import { Navigation } from '@/components/Navigation';
import { Footer } from '@/components/Footer';
import { BackButton } from '@/components/BackButton';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { MapPin, Briefcase, Clock, Heart, Users, Zap, Coffee } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

const Careers = () => {
  const { isRTL } = useLanguage();

  const benefits = [
    { icon: Heart, title: isRTL ? 'تأمين صحي' : 'Health Insurance', description: isRTL ? 'تغطية طبية شاملة لك ولعائلتك' : 'Comprehensive medical coverage for you and family' },
    { icon: Users, title: isRTL ? 'ثقافة الفريق' : 'Team Culture', description: isRTL ? 'بيئة تعاونية مع أشخاص رائعين' : 'Collaborative environment with amazing people' },
    { icon: Zap, title: isRTL ? 'النمو' : 'Growth', description: isRTL ? 'فرص تعلم وتقدم وظيفي' : 'Learning opportunities and career advancement' },
    { icon: Coffee, title: isRTL ? 'المرونة' : 'Flexibility', description: isRTL ? 'خيارات العمل الهجين وساعات مرنة' : 'Hybrid work options and flexible hours' }
  ];

  const jobs = [
    {
      title: isRTL ? 'مطور واجهة أمامية أول' : 'Senior Frontend Developer',
      department: isRTL ? 'الهندسة' : 'Engineering',
      location: isRTL ? 'القاهرة، مصر' : 'Cairo, Egypt',
      type: isRTL ? 'دوام كامل' : 'Full-time',
      description: isRTL ? 'انضم لفريقنا لبناء تطبيقات ويب جميلة ومتجاوبة باستخدام React وTypeScript.' : 'Join our team to build beautiful, responsive web applications using React and TypeScript.'
    },
    {
      title: isRTL ? 'مصمم منتجات' : 'Product Designer',
      department: isRTL ? 'التصميم' : 'Design',
      location: isRTL ? 'القاهرة، مصر' : 'Cairo, Egypt',
      type: isRTL ? 'دوام كامل' : 'Full-time',
      description: isRTL ? 'ساعد في تشكيل مستقبل بناء المواقع بتجارب مستخدم بديهية وممتعة.' : 'Help shape the future of website building with intuitive and delightful user experiences.'
    },
    {
      title: isRTL ? 'مدير نجاح العملاء' : 'Customer Success Manager',
      department: isRTL ? 'نجاح العملاء' : 'Customer Success',
      location: isRTL ? 'القاهرة، مصر' : 'Cairo, Egypt',
      type: isRTL ? 'دوام كامل' : 'Full-time',
      description: isRTL ? 'دعم قاعدة عملائنا المتنامية ومساعدتهم في النجاح مع تواجدهم على الإنترنت.' : 'Support our growing customer base and help them succeed with their online presence.'
    },
    {
      title: isRTL ? 'أخصائي تسويق' : 'Marketing Specialist',
      department: isRTL ? 'التسويق' : 'Marketing',
      location: isRTL ? 'عن بُعد' : 'Remote',
      type: isRTL ? 'دوام كامل' : 'Full-time',
      description: isRTL ? 'قيادة النمو من خلال حملات تسويقية إبداعية تستهدف الشركات المصرية.' : 'Drive growth through creative marketing campaigns targeting Egyptian businesses.'
    },
    {
      title: isRTL ? 'مطور خلفية' : 'Backend Developer',
      department: isRTL ? 'الهندسة' : 'Engineering',
      location: isRTL ? 'القاهرة، مصر' : 'Cairo, Egypt',
      type: isRTL ? 'دوام كامل' : 'Full-time',
      description: isRTL ? 'بناء أنظمة خلفية قابلة للتوسع تشغل آلاف المواقع.' : 'Build scalable backend systems that power thousands of websites.'
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-24 pb-16 md:pt-28 md:pb-20 bg-primary">
        <div className="container mx-auto px-4">
          <BackButton />
          <div className="text-center mt-6">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground mb-6">
              {isRTL ? (
                <>انضم إلى <span className="text-accent">فريقنا</span></>
              ) : (
                <>Join Our <span className="text-accent">Team</span></>
              )}
            </h1>
            <p className="text-lg md:text-xl text-primary-foreground/80 max-w-2xl mx-auto">
              {isRTL ? 'ساعدنا في تمكين الشركات المصرية للنجاح على الإنترنت. نحن نبني شيئًا مميزًا.' : 'Help us empower Egyptian businesses to succeed online. We\'re building something special.'}
            </p>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-foreground text-center mb-12">
            {isRTL ? 'لماذا تعمل معنا؟' : 'Why Work With Us?'}
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => (
              <Card key={index} className="text-center">
                <CardContent className="pt-6">
                  <div className="w-12 h-12 bg-gradient-secondary rounded-xl flex items-center justify-center mx-auto mb-4">
                    <benefit.icon className="w-6 h-6 text-secondary-foreground" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">{benefit.title}</h3>
                  <p className="text-sm text-muted-foreground">{benefit.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-foreground text-center mb-12">
            {isRTL ? 'الوظائف المتاحة' : 'Open Positions'}
          </h2>
          <div className="max-w-4xl mx-auto space-y-6">
            {jobs.map((job, index) => (
              <Card key={index} className="hover:shadow-medium transition-shadow">
                <CardContent className="p-6">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                      <h3 className="text-xl font-semibold text-foreground mb-2">{job.title}</h3>
                      <p className="text-muted-foreground text-sm mb-3">{job.description}</p>
                      <div className="flex flex-wrap gap-3">
                        <Badge variant="outline" className="flex items-center gap-1">
                          <Briefcase className="w-3 h-3" />
                          {job.department}
                        </Badge>
                        <Badge variant="outline" className="flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          {job.location}
                        </Badge>
                        <Badge variant="outline" className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {job.type}
                        </Badge>
                      </div>
                    </div>
                    <Button className="bg-gradient-primary hover:opacity-90 whitespace-nowrap">
                      {isRTL ? 'قدم الآن' : 'Apply Now'}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold text-foreground mb-4">
            {isRTL ? 'لم تجد الوظيفة المناسبة؟' : "Don't see a role that fits?"}
          </h2>
          <p className="text-muted-foreground mb-6">
            {isRTL ? 'نحن نبحث دائمًا عن المواهب. أرسل سيرتك الذاتية وسنتواصل معك.' : "We're always looking for talented people. Send us your resume and we'll keep you in mind."}
          </p>
          <Button variant="outline" size="lg">
            {isRTL ? 'أرسل سيرتك الذاتية' : 'Send Your Resume'}
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Careers;