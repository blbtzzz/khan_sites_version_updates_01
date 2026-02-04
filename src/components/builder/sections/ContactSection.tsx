import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { ContactSectionProps, ThemeSettings, defaultTheme } from '@/types/builder';
import { Mail, Phone, MapPin } from 'lucide-react';

interface Props {
  props: ContactSectionProps;
  theme?: ThemeSettings;
  deviceWidth?: 'desktop' | 'mobile';
}

const ContactSection = ({ props, theme = defaultTheme, deviceWidth }: Props) => {
  const isMobilePreview = deviceWidth === 'mobile';

  return (
    <section 
      className={isMobilePreview ? 'w-full py-8 px-3' : 'w-full py-10 md:py-16 px-4 md:px-6'}
      style={{ backgroundColor: theme.backgroundColor }}
    >
      <div className="max-w-6xl mx-auto">
        <div className={isMobilePreview ? 'text-center mb-6' : 'text-center mb-8 md:mb-12'}>
          <h2 
            className={isMobilePreview ? 'text-lg font-bold mb-2' : 'text-xl md:text-3xl font-bold mb-2 md:mb-4'}
            style={{ color: theme.textColor }}
          >
            {props.title}
          </h2>
          <p className={isMobilePreview ? 'text-sm' : 'text-sm md:text-base'} style={{ color: theme.textColor, opacity: 0.7 }}>
            {props.subtitle}
          </p>
        </div>
        
        <div className={isMobilePreview ? 'grid grid-cols-1 gap-6' : 'grid md:grid-cols-2 gap-8 md:gap-12'}>
          <div className={isMobilePreview ? 'space-y-4' : 'space-y-4 md:space-y-6'}>
            <div className={isMobilePreview ? 'flex items-center gap-3' : 'flex items-center gap-3 md:gap-4'}>
              <div 
                className={isMobilePreview ? 'w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0' : 'w-10 h-10 md:w-12 md:h-12 rounded-lg flex items-center justify-center flex-shrink-0'}
                style={{ 
                  backgroundColor: theme.primaryColor,
                  borderRadius: theme.borderRadius
                }}
              >
                <Mail className={isMobilePreview ? 'w-5 h-5' : 'w-5 h-5 md:w-6 md:h-6'} style={{ color: '#fff' }} />
              </div>
              <div>
                <p className={isMobilePreview ? 'font-semibold text-sm' : 'font-semibold text-sm md:text-base'} style={{ color: theme.textColor }}>Email</p>
                <p className={isMobilePreview ? 'text-xs' : 'text-xs md:text-sm'} style={{ color: theme.textColor, opacity: 0.7 }}>{props.email}</p>
              </div>
            </div>
            
            <div className={isMobilePreview ? 'flex items-center gap-3' : 'flex items-center gap-3 md:gap-4'}>
              <div 
                className={isMobilePreview ? 'w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0' : 'w-10 h-10 md:w-12 md:h-12 rounded-lg flex items-center justify-center flex-shrink-0'}
                style={{ 
                  backgroundColor: theme.secondaryColor,
                  borderRadius: theme.borderRadius
                }}
              >
                <Phone className={isMobilePreview ? 'w-5 h-5' : 'w-5 h-5 md:w-6 md:h-6'} style={{ color: '#fff' }} />
              </div>
              <div>
                <p className={isMobilePreview ? 'font-semibold text-sm' : 'font-semibold text-sm md:text-base'} style={{ color: theme.textColor }}>Phone</p>
                <p className={isMobilePreview ? 'text-xs' : 'text-xs md:text-sm'} style={{ color: theme.textColor, opacity: 0.7 }}>{props.phone}</p>
              </div>
            </div>
            
            <div className={isMobilePreview ? 'flex items-center gap-3' : 'flex items-center gap-3 md:gap-4'}>
              <div 
                className={isMobilePreview ? 'w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0' : 'w-10 h-10 md:w-12 md:h-12 rounded-lg flex items-center justify-center flex-shrink-0'}
                style={{ 
                  backgroundColor: theme.accentColor,
                  borderRadius: theme.borderRadius
                }}
              >
                <MapPin className={isMobilePreview ? 'w-5 h-5' : 'w-5 h-5 md:w-6 md:h-6'} style={{ color: '#fff' }} />
              </div>
              <div>
                <p className={isMobilePreview ? 'font-semibold text-sm' : 'font-semibold text-sm md:text-base'} style={{ color: theme.textColor }}>Address</p>
                <p className={isMobilePreview ? 'text-xs' : 'text-xs md:text-sm'} style={{ color: theme.textColor, opacity: 0.7 }}>{props.address}</p>
              </div>
            </div>
          </div>
          
          <Card 
            className="border"
            style={{ 
              backgroundColor: theme.backgroundColor,
              borderColor: `${theme.textColor}20`,
              borderRadius: theme.borderRadius
            }}
          >
            <CardContent className={isMobilePreview ? 'p-4 space-y-3' : 'p-4 md:p-6 space-y-3 md:space-y-4'}>
              <Input 
                placeholder="Your Name" 
                className={isMobilePreview ? 'text-sm' : 'text-sm md:text-base'}
                style={{ borderRadius: theme.borderRadius }}
              />
              <Input 
                placeholder="Your Email" 
                type="email" 
                className={isMobilePreview ? 'text-sm' : 'text-sm md:text-base'}
                style={{ borderRadius: theme.borderRadius }}
              />
              <Textarea 
                placeholder="Your Message" 
                rows={4} 
                className={isMobilePreview ? 'text-sm' : 'text-sm md:text-base'}
                style={{ borderRadius: theme.borderRadius }}
              />
              <Button 
                className={isMobilePreview ? 'w-full hover:opacity-90 text-sm' : 'w-full hover:opacity-90 text-sm md:text-base'}
                style={{ 
                  backgroundColor: theme.primaryColor,
                  color: '#fff',
                  borderRadius: theme.borderRadius
                }}
              >
                Send Message
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
