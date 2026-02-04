import { Button } from '@/components/ui/button';
import { CTASectionProps, ThemeSettings, defaultTheme } from '@/types/builder';

interface Props {
  props: CTASectionProps;
  isPreview?: boolean;
  theme?: ThemeSettings;
  deviceWidth?: 'desktop' | 'mobile';
}

const CTASection = ({ props, isPreview = false, theme = defaultTheme, deviceWidth }: Props) => {
  const isMobilePreview = deviceWidth === 'mobile';

  return (
    <section 
      className={isMobilePreview ? 'w-full py-10 px-3' : 'w-full py-12 md:py-20 px-4 md:px-6'}
      style={{ backgroundColor: theme.primaryColor }}
    >
      <div className="max-w-4xl mx-auto text-center">
        <h2 
          className={isMobilePreview ? 'text-lg font-bold mb-2' : 'text-xl md:text-3xl lg:text-4xl font-bold mb-2 md:mb-4'}
          style={{ color: '#fff' }}
        >
          {props.title}
        </h2>
        <p 
          className={isMobilePreview ? 'text-sm mb-5' : 'text-sm md:text-xl mb-6 md:mb-8'}
          style={{ color: 'rgba(255,255,255,0.85)' }}
        >
          {props.subtitle}
        </p>
        <Button 
          size={isMobilePreview ? 'default' : 'lg'}
          className={isMobilePreview ? 'hover:opacity-90 text-sm' : 'hover:opacity-90 text-sm md:text-base'}
          style={{ 
            backgroundColor: theme.backgroundColor,
            color: theme.textColor,
            borderRadius: theme.borderRadius
          }}
          onClick={isPreview ? undefined : () => window.location.href = props.buttonUrl}
        >
          {props.buttonText}
        </Button>
      </div>
    </section>
  );
};

export default CTASection;
