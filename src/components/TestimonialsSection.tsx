import { Card, CardContent } from '@/components/ui/card';
import { Star, Quote } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

export const TestimonialsSection = () => {
  const { t, isRTL } = useLanguage();

  const testimonials = [
    {
      name: isRTL ? 'أحمد حسن' : 'Ahmed Hassan',
      business: isRTL ? 'متجر القاهرة' : 'Cairo Convenience Store',
      location: isRTL ? 'القاهرة' : 'Cairo',
      rating: 5,
      text: isRTL 
        ? 'ساعدني خان في إنشاء موقع احترافي لمتجري في يوم واحد فقط. الآن يمكن للعملاء رؤية منتجاتي عبر الإنترنت وأحصل على مبيعات أكثر!'
        : 'Khan helped me create a professional website for my kiosk in just one day. Now customers can see my products online and I get more sales!',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face'
    },
    {
      name: isRTL ? 'فاطمة المصري' : 'Fatima Al-Masri',
      business: isRTL ? 'مقهى النيل' : 'Nile Café',
      location: isRTL ? 'الإسكندرية' : 'Alexandria',
      rating: 5,
      text: isRTL
        ? 'دعم اللغة العربية ممتاز! يحب عملائي تصفح قائمتنا بالعربية. نظام الحجز زاد من حجوزاتنا بنسبة 40%.'
        : 'The Arabic support is perfect! My customers love being able to browse our menu in Arabic. The booking system has increased our reservations by 40%.',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b152aa4e?w=100&h=100&fit=crop&crop=face'
    },
    {
      name: isRTL ? 'محمد سعيد' : 'Mohamed Saeed',
      business: isRTL ? 'فاشن فوروورد' : 'Fashion Forward',
      location: isRTL ? 'الجيزة' : 'Giza',
      rating: 5,
      text: isRTL
        ? 'كتاجر أزياء، ميزات التجارة الإلكترونية مذهلة. يمكنني عرض منتجاتي بشكل جميل ومعالجة الطلبات بسلاسة.'
        : 'As a fashion retailer, the e-commerce features are amazing. I can showcase my products beautifully and process orders seamlessly.',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face'
    },
    {
      name: isRTL ? 'سارة محمود' : 'Sarah Mahmoud',
      business: isRTL ? 'تك سولوشنز مصر' : 'Tech Solutions Egypt',
      location: isRTL ? 'القاهرة' : 'Cairo',
      rating: 5,
      text: isRTL
        ? 'القوالب الاحترافية وأدوات SEO ساعدتنا في الترتيب الأعلى على جوجل. شهدنا زيادة 60% في الاستفسارات منذ إطلاق موقعنا.'
        : 'The professional templates and SEO tools helped us rank higher on Google. We\'ve seen a 60% increase in inquiries since launching our website.',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face'
    }
  ];

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6">
            {t('testimonials.title')}
            <span className="bg-gradient-secondary bg-clip-text text-transparent"> {t('testimonials.titleHighlight')}</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            {t('testimonials.subtitle')}
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <Card 
              key={index} 
              className="relative hover:shadow-medium transition-all duration-medium hover:-translate-y-1 bg-card/50 backdrop-blur-sm"
            >
              <CardContent className="p-8">
                {/* Quote Icon */}
                <Quote className="w-8 h-8 text-accent mb-4 opacity-60" />
                
                {/* Rating */}
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                  ))}
                </div>

                {/* Testimonial Text */}
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  "{testimonial.text}"
                </p>

                {/* Author Info */}
                <div className="flex items-center gap-4">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <div className="font-semibold text-foreground">
                      {testimonial.name}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {testimonial.business} • {testimonial.location}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16 pt-16 border-t border-border">
          <div className="text-center">
            <div className="text-4xl font-bold text-foreground mb-2">10,000+</div>
            <div className="text-muted-foreground">{t('testimonials.websitesCreated')}</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-foreground mb-2">99.9%</div>
            <div className="text-muted-foreground">{t('testimonials.uptime')}</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-foreground mb-2">24/7</div>
            <div className="text-muted-foreground">{t('testimonials.support')}</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-foreground mb-2">4.9★</div>
            <div className="text-muted-foreground">{t('testimonials.rating')}</div>
          </div>
        </div>
      </div>
    </section>
  );
};