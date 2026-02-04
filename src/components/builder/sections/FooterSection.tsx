import { FooterSectionProps, ThemeSettings, defaultTheme } from '@/types/builder';
import { Facebook, Instagram, Linkedin } from 'lucide-react';

interface Props {
  props: FooterSectionProps;
  theme?: ThemeSettings;
  deviceWidth?: 'desktop' | 'mobile';
}

const socialIcons: Record<string, any> = {
  facebook: Facebook,
  instagram: Instagram,
  linkedin: Linkedin
};

const FooterSection = ({ props, theme = defaultTheme, deviceWidth }: Props) => {
  const isMobilePreview = deviceWidth === 'mobile';

  return (
    <footer 
      className={isMobilePreview ? 'w-full py-8 px-3 border-t' : 'w-full py-8 md:py-12 px-4 md:px-6 border-t'}
      style={{ 
        backgroundColor: `${theme.textColor}08`,
        borderColor: `${theme.textColor}20`
      }}
    >
      <div className="max-w-6xl mx-auto">
        <div className={isMobilePreview ? 'grid grid-cols-1 gap-6 mb-6' : 'grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8 mb-6 md:mb-8'}>
          <div>
            <h3 
              className={isMobilePreview ? 'font-bold text-lg mb-2' : 'font-bold text-lg md:text-xl mb-2 md:mb-4'}
              style={{ color: theme.textColor }}
            >
              {props.companyName}
            </h3>
            <p className={isMobilePreview ? 'text-sm' : 'text-sm md:text-base'} style={{ color: theme.textColor, opacity: 0.7 }}>
              {props.copyright}
            </p>
          </div>
          
          <div>
            <h4 
              className={isMobilePreview ? 'font-semibold text-sm mb-2' : 'font-semibold text-sm md:text-base mb-2 md:mb-4'}
              style={{ color: theme.textColor }}
            >
              Quick Links
            </h4>
            <div className={isMobilePreview ? 'space-y-1' : 'space-y-1 md:space-y-2'}>
              {props.links.map((link, index) => (
                <a 
                  key={index}
                  href={link.url}
                  className={isMobilePreview ? 'block transition-colors hover:opacity-80 text-sm' : 'block transition-colors hover:opacity-80 text-sm md:text-base'}
                  style={{ color: theme.textColor, opacity: 0.7 }}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
          
          <div>
            <h4 
              className={isMobilePreview ? 'font-semibold text-sm mb-2' : 'font-semibold text-sm md:text-base mb-2 md:mb-4'}
              style={{ color: theme.textColor }}
            >
              Follow Us
            </h4>
            <div className={isMobilePreview ? 'flex gap-3' : 'flex gap-3 md:gap-4'}>
              {props.socialLinks.map((social, index) => {
                const IconComponent = socialIcons[social.platform] || Facebook;
                return (
                  <a 
                    key={index}
                    href={social.url}
                    className={isMobilePreview ? 'w-8 h-8 flex items-center justify-center transition-colors hover:opacity-80' : 'w-8 h-8 md:w-10 md:h-10 flex items-center justify-center transition-colors hover:opacity-80'}
                    style={{ 
                      backgroundColor: `${theme.textColor}15`,
                      borderRadius: theme.borderRadius,
                      color: theme.textColor
                    }}
                  >
                    <IconComponent className={isMobilePreview ? 'w-4 h-4' : 'w-4 h-4 md:w-5 md:h-5'} />
                  </a>
                );
              })}
            </div>
          </div>
        </div>
        
        <div 
          className={isMobilePreview ? 'pt-6 border-t text-center text-xs' : 'pt-6 md:pt-8 border-t text-center text-xs md:text-sm'}
          style={{ 
            borderColor: `${theme.textColor}20`,
            color: theme.textColor,
            opacity: 0.6
          }}
        >
          {props.copyright}
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;
