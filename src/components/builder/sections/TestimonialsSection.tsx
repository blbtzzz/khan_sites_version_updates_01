import { Card, CardContent } from '@/components/ui/card';
import { TestimonialsSectionProps, ThemeSettings, defaultTheme } from '@/types/builder';
import { User, Quote } from 'lucide-react';

interface Props {
  props: TestimonialsSectionProps;
  theme?: ThemeSettings;
  deviceWidth?: 'desktop' | 'mobile';
}

const TestimonialsSection = ({ props, theme = defaultTheme, deviceWidth }: Props) => {
  const isMobilePreview = deviceWidth === 'mobile';

  return (
    <section 
      className={isMobilePreview ? 'w-full py-8 px-3' : 'w-full py-10 md:py-16 px-4 md:px-6'}
      style={{ backgroundColor: `${theme.textColor}08` }}
    >
      <div className="max-w-6xl mx-auto">
        <h2 
          className={isMobilePreview ? 'text-lg font-bold text-center mb-6' : 'text-xl md:text-3xl font-bold text-center mb-8 md:mb-12'}
          style={{ color: theme.textColor }}
        >
          {props.title}
        </h2>
        
        <div className={isMobilePreview ? 'grid grid-cols-1 gap-3' : 'grid md:grid-cols-2 gap-4 md:gap-8'}>
          {props.testimonials.map((testimonial, index) => (
            <Card 
              key={index} 
              className="border"
              style={{ 
                backgroundColor: theme.backgroundColor,
                borderColor: `${theme.textColor}20`,
                borderRadius: theme.borderRadius
              }}
            >
              <CardContent className={isMobilePreview ? 'p-4' : 'p-4 md:p-6'}>
                <Quote 
                  className={isMobilePreview ? 'w-6 h-6 mb-3' : 'w-6 h-6 md:w-8 md:h-8 mb-3 md:mb-4'}
                  style={{ color: theme.primaryColor }}
                />
                <p 
                  className={isMobilePreview ? 'mb-4 italic text-xs' : 'mb-4 md:mb-6 italic text-sm md:text-base'}
                  style={{ color: theme.textColor, opacity: 0.8 }}
                >
                  "{testimonial.content}"
                </p>
                <div className={isMobilePreview ? 'flex items-center gap-3' : 'flex items-center gap-3 md:gap-4'}>
                  {testimonial.avatar ? (
                    <img 
                      src={testimonial.avatar} 
                      alt={testimonial.name}
                      className={isMobilePreview ? 'w-10 h-10 rounded-full object-cover' : 'w-10 h-10 md:w-12 md:h-12 rounded-full object-cover'}
                    />
                  ) : (
                    <div 
                      className={isMobilePreview ? 'w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0' : 'w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center flex-shrink-0'}
                      style={{ backgroundColor: theme.secondaryColor }}
                    >
                      <User className={isMobilePreview ? 'w-5 h-5' : 'w-5 h-5 md:w-6 md:h-6'} style={{ color: '#fff' }} />
                    </div>
                  )}
                  <div>
                    <p 
                      className={isMobilePreview ? 'font-semibold text-sm' : 'font-semibold text-sm md:text-base'}
                      style={{ color: theme.textColor }}
                    >
                      {testimonial.name}
                    </p>
                    <p 
                      className={isMobilePreview ? 'text-xs' : 'text-xs md:text-sm'}
                      style={{ color: theme.textColor, opacity: 0.6 }}
                    >
                      {testimonial.role}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
