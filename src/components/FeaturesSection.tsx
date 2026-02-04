import { Card, CardContent } from '@/components/ui/card';
import { 
  Palette, 
  Smartphone, 
  Globe, 
  Sparkles, 
  Shield, 
  BarChart3,
  Zap,
  HeadphonesIcon
} from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

export const FeaturesSection = () => {
  const { t } = useLanguage();

  const features = [
    {
      icon: Palette,
      titleKey: 'features.easyBuilder',
      descKey: 'features.easyBuilderDesc'
    },
    {
      icon: Smartphone,
      titleKey: 'features.mobile',
      descKey: 'features.mobileDesc'
    },
    {
      icon: Globe,
      titleKey: 'features.securePayments',
      descKey: 'features.securePaymentsDesc'
    },
    {
      icon: Sparkles,
      titleKey: 'features.inventory',
      descKey: 'features.inventoryDesc'
    },
    {
      icon: Shield,
      titleKey: 'features.security',
      descKey: 'features.securityDesc'
    },
    {
      icon: BarChart3,
      titleKey: 'features.analytics',
      descKey: 'features.analyticsDesc'
    },
    {
      icon: Zap,
      titleKey: 'features.speed',
      descKey: 'features.speedDesc'
    },
    {
      icon: HeadphonesIcon,
      titleKey: 'features.support',
      descKey: 'features.supportDesc'
    }
  ];

  return (
    <section id="features" className="py-16 md:py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-2xl md:text-4xl font-bold text-foreground mb-4 md:mb-6">
            {t('features.title')}
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            {t('features.subtitle')}
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <Card 
              key={index} 
              className="group hover:shadow-medium transition-all duration-medium hover:-translate-y-1 border-border/50"
            >
              <CardContent className="p-5 md:p-6 text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-accent/15 rounded-lg mb-4 group-hover:scale-110 transition-transform duration-medium">
                  <feature.icon className="w-6 h-6 text-accent" />
                </div>
                <h3 className="text-base md:text-lg font-semibold text-foreground mb-2">
                  {t(feature.titleKey)}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {t(feature.descKey)}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
