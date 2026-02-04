import { Link } from 'react-router-dom';
import { Facebook, Instagram, Linkedin } from 'lucide-react';
import { useStoreTheme } from '@/hooks/useStoreTheme';
import { useUserSettings } from '@/hooks/useUserSettings';

const StoreFooter = () => {
  const { theme, footerSection, storeName: themeStoreName, themeStyles } = useStoreTheme();
  const { settings } = useUserSettings();
  
  // Use settings store name if available, otherwise fall back to theme store name
  const storeName = settings.storeName || themeStoreName;
  const companyName = footerSection?.props?.companyName || storeName;
  const copyright = footerSection?.props?.copyright || `© ${new Date().getFullYear()} All rights reserved`;
  const links = footerSection?.props?.links || [
    { label: 'Privacy Policy', url: '/privacy' },
    { label: 'Terms of Service', url: '/terms' }
  ];
  const socialLinks = footerSection?.props?.socialLinks || [
    { platform: 'facebook', url: 'https://www.facebook.com/khansites1' },
    { platform: 'instagram', url: 'https://www.instagram.com/khansites1/' },
    { platform: 'linkedin', url: 'https://www.linkedin.com/company/khansites1' }
  ];

  const getSocialIcon = (platform: string) => {
    switch (platform.toLowerCase()) {
      case 'facebook': return <Facebook size={18} />;
      case 'instagram': return <Instagram size={18} />;
      case 'linkedin': return <Linkedin size={18} />;
      default: return null;
    }
  };

  return (
    <footer 
      className="border-t mt-12"
      style={{
        ...themeStyles,
        backgroundColor: theme.backgroundColor,
        borderColor: `${theme.primaryColor}20`,
        fontFamily: theme.font,
      }}
    >
      <div className="container mx-auto px-4 py-8">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Logo & Description */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div 
                className="w-8 h-8 rounded-lg flex items-center justify-center"
                style={{ 
                  background: `linear-gradient(135deg, ${theme.primaryColor}, ${theme.secondaryColor})`,
                  borderRadius: theme.borderRadius,
                }}
              >
                <span className="text-sm font-bold text-white">{companyName.substring(0, 2).toUpperCase()}</span>
              </div>
              <span className="font-semibold" style={{ color: theme.textColor }}>{companyName}</span>
            </div>
            <p className="text-sm" style={{ color: `${theme.textColor}99` }}>
              Your trusted online store for quality products.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4" style={{ color: theme.textColor }}>Quick Links</h4>
            <div className="flex flex-col gap-2">
              <Link 
                to="/store" 
                className="text-sm hover:opacity-70 transition-colors"
                style={{ color: `${theme.textColor}99` }}
              >
                Home
              </Link>
              <Link 
                to="/store/products" 
                className="text-sm hover:opacity-70 transition-colors"
                style={{ color: `${theme.textColor}99` }}
              >
                Products
              </Link>
              <Link 
                to="/store/about" 
                className="text-sm hover:opacity-70 transition-colors"
                style={{ color: `${theme.textColor}99` }}
              >
                About Us
              </Link>
              <Link 
                to="/store/contact" 
                className="text-sm hover:opacity-70 transition-colors"
                style={{ color: `${theme.textColor}99` }}
              >
                Contact
              </Link>
            </div>
          </div>

          {/* Social & Legal */}
          <div>
            <h4 className="font-semibold mb-4" style={{ color: theme.textColor }}>Connect With Us</h4>
            <div className="flex gap-3 mb-4">
              {socialLinks.map((social: { platform: string; url: string }, index: number) => (
                <a
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full flex items-center justify-center transition-opacity hover:opacity-70"
                  style={{ 
                    backgroundColor: `${theme.primaryColor}15`,
                    color: theme.primaryColor,
                  }}
                >
                  {getSocialIcon(social.platform)}
                </a>
              ))}
            </div>
            <div className="flex flex-wrap gap-4">
              {links.map((link: { label: string; url: string }, index: number) => (
                <Link
                  key={index}
                  to={link.url}
                  className="text-sm hover:opacity-70 transition-colors"
                  style={{ color: `${theme.textColor}99` }}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div 
          className="border-t mt-8 pt-6 text-center"
          style={{ borderColor: `${theme.primaryColor}20` }}
        >
          <p className="text-sm" style={{ color: `${theme.textColor}80` }}>
            {copyright}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default StoreFooter;
