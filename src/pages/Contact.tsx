import { useState } from 'react';
import { Navigation } from '@/components/Navigation';
import { Footer } from '@/components/Footer';
import { BackButton } from '@/components/BackButton';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Phone, Mail, MapPin, Clock, MessageCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useLanguage } from '@/contexts/LanguageContext';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const { isRTL } = useLanguage();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    toast({
      title: isRTL ? "تم إرسال الرسالة!" : "Message sent!",
      description: isRTL ? "سنرد عليك خلال ٢٤ ساعة." : "We'll get back to you within 24 hours.",
    });
    
    setFormData({ name: '', email: '', subject: '', message: '' });
    setIsLoading(false);
  };

  const contactInfo = [
    {
      icon: Phone,
      title: isRTL ? 'الهاتف' : 'Phone',
      details: ['+20 1061514228']
    },
    {
      icon: Mail,
      title: isRTL ? 'البريد الإلكتروني' : 'Email',
      details: ['khansites1@gmail.com']
    },
    {
      icon: MapPin,
      title: isRTL ? 'المكتب' : 'Office',
      details: isRTL 
        ? ['القرية الذكية، مبنى B2', 'الجيزة، مصر']
        : ['Smart Village, Building B2', 'Giza, Egypt']
    },
    {
      icon: Clock,
      title: isRTL ? 'ساعات العمل' : 'Hours',
      details: isRTL 
        ? ['الأحد - الخميس: ٩ص - ٦م', 'الجمعة - السبت: مغلق']
        : ['Sun - Thu: 9AM - 6PM', 'Fri - Sat: Closed']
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
                <>تواصل <span className="text-accent">معنا</span></>
              ) : (
                <>Get in <span className="text-accent">Touch</span></>
              )}
            </h1>
            <p className="text-lg md:text-xl text-primary-foreground/80 max-w-2xl mx-auto">
              {isRTL 
                ? 'لديك أسئلة؟ يسعدنا سماع منك. أرسل لنا رسالة وسنرد في أقرب وقت ممكن.'
                : "Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible."}
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Contact Info */}
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-foreground mb-6">
                {isRTL ? 'معلومات الاتصال' : 'Contact Information'}
              </h2>
              {contactInfo.map((item, index) => (
                <Card key={index}>
                  <CardContent className="flex items-start gap-4 pt-6">
                    <div className="w-10 h-10 bg-gradient-secondary rounded-lg flex items-center justify-center flex-shrink-0">
                      <item.icon className="w-5 h-5 text-secondary-foreground" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">{item.title}</h3>
                      {item.details.map((detail, i) => (
                        <p key={i} className="text-sm text-muted-foreground">{detail}</p>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}

              {/* Live Chat */}
              <Card className="bg-gradient-primary text-primary-foreground">
                <CardContent className="pt-6">
                  <div className="flex items-center gap-3 mb-3">
                    <MessageCircle className="w-6 h-6" />
                    <h3 className="font-semibold">{isRTL ? 'الدردشة المباشرة' : 'Live Chat'}</h3>
                  </div>
                  <p className="text-sm text-primary-foreground/80 mb-4">
                    {isRTL ? 'احصل على دعم فوري من فريقنا' : 'Get instant support from our team'}
                  </p>
                  <Button variant="secondary" className="w-full">
                    {isRTL ? 'بدء الدردشة' : 'Start Chat'}
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle>{isRTL ? 'أرسل لنا رسالة' : 'Send us a Message'}</CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="name">{isRTL ? 'الاسم الكامل' : 'Full Name'}</Label>
                        <Input
                          id="name"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder={isRTL ? 'اسمك' : 'Your name'}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email">{isRTL ? 'البريد الإلكتروني' : 'Email'}</Label>
                        <Input
                          id="email"
                          type="email"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder={isRTL ? 'بريدك@email.com' : 'your@email.com'}
                          required
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="subject">{isRTL ? 'الموضوع' : 'Subject'}</Label>
                      <Input
                        id="subject"
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        placeholder={isRTL ? 'كيف يمكننا مساعدتك؟' : 'How can we help?'}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="message">{isRTL ? 'الرسالة' : 'Message'}</Label>
                      <Textarea
                        id="message"
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder={isRTL ? 'أخبرنا المزيد عن استفسارك...' : 'Tell us more about your inquiry...'}
                        rows={6}
                        required
                      />
                    </div>
                    <Button 
                      type="submit" 
                      className="w-full bg-gradient-primary hover:opacity-90"
                      disabled={isLoading}
                    >
                      {isLoading 
                        ? (isRTL ? 'جاري الإرسال...' : 'Sending...')
                        : (isRTL ? 'إرسال الرسالة' : 'Send Message')}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Contact;