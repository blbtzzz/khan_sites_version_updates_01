import { HeaderSectionProps, ThemeSettings, defaultTheme } from '@/types/builder';
import { User, ShoppingCart, Menu } from 'lucide-react';

interface Props {
  props: HeaderSectionProps;
  isPreview?: boolean;
  theme?: ThemeSettings;
  deviceWidth?: 'desktop' | 'mobile';
}

const HeaderSection = ({ props, isPreview = false, theme = defaultTheme, deviceWidth }: Props) => {
  const isMobilePreview = deviceWidth === 'mobile';

  return (
    <header 
      className="w-full border-b"
      style={{ 
        backgroundColor: theme.backgroundColor,
        borderColor: `${theme.textColor}20`
      }}
    >
      <div className={`max-w-6xl mx-auto flex items-center justify-between ${isMobilePreview ? 'px-3 py-3' : 'px-6 py-4'}`}>
        <div className={`flex items-center ${isMobilePreview ? 'gap-2' : 'gap-3'}`}>
          {props.logo ? (
            <img
              src={props.logo}
              alt={props.logoText}
              className={isMobilePreview ? 'h-8 w-auto' : 'h-10 w-auto'}
            />
          ) : (
            <div 
              className={`${isMobilePreview ? 'w-8 h-8' : 'w-10 h-10'} rounded-lg flex items-center justify-center`}
              style={{ 
                backgroundColor: theme.primaryColor,
                borderRadius: theme.borderRadius
              }}
            >
              <span className={isMobilePreview ? 'font-bold text-base' : 'font-bold text-lg'} style={{ color: '#fff' }}>
                {props.logoText.charAt(0)}
              </span>
            </div>
          )}
          <span className={isMobilePreview ? 'font-bold text-base' : 'font-bold text-xl'} style={{ color: theme.textColor }}>
            {props.logoText}
          </span>
        </div>
        
        <nav className={`${isMobilePreview ? 'hidden' : 'hidden md:flex'} items-center gap-6`}>
          {props.menuItems.map((item, index) => (
            <a 
              key={index}
              href={isPreview ? '#' : item.url}
              className="transition-colors hover:opacity-80"
              style={{ color: theme.textColor }}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Login, Cart & Mobile Menu - Always visible in preview */}
        <div className={isMobilePreview ? 'flex items-center gap-2' : 'flex items-center gap-3'}>
          <button 
            className="p-2 rounded-lg transition-colors hover:opacity-80"
            style={{ color: theme.textColor }}
          >
            <ShoppingCart size={isMobilePreview ? 18 : 20} />
          </button>
          <button
            className={`${isMobilePreview ? 'px-3 py-1.5 text-xs' : 'px-4 py-2 text-sm'} rounded-lg font-medium transition-colors`}
            style={{ 
              backgroundColor: theme.primaryColor,
              color: '#fff',
              borderRadius: theme.borderRadius
            }}
          >
            <span className="flex items-center gap-2">
              <User size={isMobilePreview ? 14 : 16} />
              Login
            </span>
          </button>
          <button 
            className={`${isMobilePreview ? '' : 'md:hidden '}p-2 rounded-lg transition-colors hover:opacity-80`}
            style={{ color: theme.textColor }}
          >
            <Menu size={isMobilePreview ? 18 : 20} />
          </button>
        </div>
      </div>
    </header>
  );
};

export default HeaderSection;
