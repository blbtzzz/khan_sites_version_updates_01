import { Button } from '@/components/ui/button';
import { HeroSectionProps, ThemeSettings, defaultTheme } from '@/types/builder';
import { useNavigate } from 'react-router-dom';

interface Props {
  props: HeroSectionProps;
  isPreview?: boolean;
  theme?: ThemeSettings;
  deviceWidth?: 'desktop' | 'mobile';
}

const HeroSection = ({ props, isPreview = false, theme = defaultTheme, deviceWidth }: Props) => {
  const isMobilePreview = deviceWidth === 'mobile';
  const navigate = useNavigate();

  const handleButtonClick = () => {
    if (isPreview) return;
    
    const destination = props.buttonDestination || 'products';
    
    switch (destination) {
      case 'products':
        navigate('/store/products');
        break;
      case 'about':
        navigate('/store/about');
        break;
      case 'contact':
        navigate('/store/contact');
        break;
      case 'custom':
        if (props.buttonUrl) {
          if (props.buttonUrl.startsWith('http')) {
            window.open(props.buttonUrl, '_blank');
          } else {
            navigate(props.buttonUrl);
          }
        }
        break;
      default:
        navigate('/store/products');
    }
  };

  return (
    <section 
      className={`w-full relative overflow-hidden ${isMobilePreview ? 'py-10 px-3' : 'py-12 md:py-20 px-4 md:px-6'}`}
      style={{
        backgroundImage: props.backgroundImage ? `url(${props.backgroundImage})` : undefined,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundColor: theme.backgroundColor
      }}
    >
      {props.backgroundImage && (
        <div 
          className="absolute inset-0" 
          style={{ backgroundColor: `${theme.backgroundColor}CC` }}
        />
      )}
      
      <div className="max-w-4xl mx-auto text-center relative z-10">
        <h1 
          className={isMobilePreview ? 'text-2xl font-bold mb-4' : 'text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 md:mb-6'}
          style={{ color: theme.textColor }}
        >
          {props.title}
        </h1>
        <p 
          className={isMobilePreview ? 'text-sm mb-6 max-w-2xl mx-auto' : 'text-base md:text-xl mb-6 md:mb-8 max-w-2xl mx-auto'}
          style={{ color: theme.textColor, opacity: 0.8 }}
        >
          {props.subtitle}
        </p>
        <Button 
          size={isMobilePreview ? 'default' : 'lg'}
          className={isMobilePreview ? 'hover:opacity-90 text-sm' : 'hover:opacity-90 text-sm md:text-base'}
          style={{ 
            backgroundColor: theme.primaryColor,
            color: '#fff',
            borderRadius: theme.borderRadius
          }}
          onClick={handleButtonClick}
        >
          {props.buttonText}
        </Button>
      </div>
    </section>
  );
};

export default HeroSection;
