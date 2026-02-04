import { Card, CardContent } from '@/components/ui/card';
import { FeaturesSectionProps, ThemeSettings, defaultTheme } from '@/types/builder';
import { Star, Truck, Shield, Zap, Heart, Award } from 'lucide-react';

interface Props {
  props: FeaturesSectionProps;
  theme?: ThemeSettings;
  deviceWidth?: 'desktop' | 'mobile';
}

const iconMap: Record<string, any> = {
  star: Star,
  truck: Truck,
  shield: Shield,
  zap: Zap,
  heart: Heart,
  award: Award
};

const FeaturesSection = ({ props, theme = defaultTheme, deviceWidth }: Props) => {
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
        
        <div className={isMobilePreview ? 'grid grid-cols-1 gap-3' : 'grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-8'}>
          {props.features.map((feature, index) => {
            const IconComponent = iconMap[feature.icon] || Star;
            return (
              <Card 
                key={index} 
                className="border"
                style={{ 
                  backgroundColor: theme.backgroundColor,
                  borderColor: `${theme.textColor}20`,
                  borderRadius: theme.borderRadius
                }}
              >
                <CardContent className={isMobilePreview ? 'p-4 text-center' : 'p-4 md:p-6 text-center'}>
                  <div 
                    className={isMobilePreview ? 'w-10 h-10 rounded-xl mx-auto mb-3 flex items-center justify-center' : 'w-10 h-10 md:w-14 md:h-14 rounded-xl mx-auto mb-3 md:mb-4 flex items-center justify-center'}
                    style={{ 
                      backgroundColor: theme.primaryColor,
                      borderRadius: theme.borderRadius
                    }}
                  >
                    <IconComponent className={isMobilePreview ? 'w-5 h-5' : 'w-5 h-5 md:w-7 md:h-7'} style={{ color: '#fff' }} />
                  </div>
                  <h3 
                    className={isMobilePreview ? 'font-semibold text-sm mb-1' : 'font-semibold text-base md:text-lg mb-1 md:mb-2'}
                    style={{ color: theme.textColor }}
                  >
                    {feature.title}
                  </h3>
                  <p className={isMobilePreview ? 'text-xs' : 'text-sm md:text-base'} style={{ color: theme.textColor, opacity: 0.7 }}>
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
