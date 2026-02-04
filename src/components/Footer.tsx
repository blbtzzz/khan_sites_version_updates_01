import { Button } from '@/components/ui/button';
import { 
  Facebook, 
  Linkedin, 
  Instagram, 
  Mail, 
  Phone, 
  MapPin,
  ArrowRight,
  ArrowLeft
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import khanLogo from '@/assets/khan-logo.png';

export const Footer = () => {
  const { t, isRTL } = useLanguage();

  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;

  const footerSections = {
    product: {
      title: t('footer.product'),
      links: [
        { label: t('nav.templates'), href: '/templates' },
        { label: t('nav.features'), href: '/features' },
        { label: t('nav.pricing'), href: '/pricing' }
      ]
    },
    support: {
      title: t('footer.support'),
      links: [
        { label: t('nav.help'), href: '/help' },
        { label: t('nav.contact'), href: '/contact' }
      ]
    },
    company: {
      title: t('footer.company'),
      links: [
        { label: t('nav.aboutUs'), href: '/about' }
      ]
    },
    legal: {
      title: t('footer.legal'),
      links: [
        { label: t('footer.privacyPolicy'), href: '/privacy' },
        { label: t('footer.termsOfService'), href: '/terms' }
      ]
    }
  };

  return (
    <footer className="bg-primary text-primary-foreground">
      {/* Newsletter Section */}
      <div className="border-b border-primary-foreground/10">
        <div className="container mx-auto px-4 py-12">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl font-bold mb-2">
                {t('footer.newsletter')}
              </h3>
              <p className="text-primary-foreground/80">
                {t('footer.newsletterDesc')}
              </p>
            </div>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder={t('auth.email')}
                className="flex-1 px-4 py-3 rounded-lg bg-primary-foreground/10 border border-accent/30 text-primary-foreground placeholder:text-primary-foreground/60 focus:outline-none focus:ring-2 focus:ring-accent"
              />
              <Button className="bg-accent hover:bg-accent/90 text-primary font-medium">
                <ArrowIcon className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-6 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <img 
                src={khanLogo} 
                alt="Khan" 
                className="h-16 w-auto"
              />
            </div>
            <p className="text-[10px] text-accent font-medium tracking-widest mb-4">WE MODERNIZE THE CLASSICS</p>
            <p className="text-primary-foreground/80 mb-6 max-w-sm">
              {isRTL 
                ? 'نحول أكشاك البازار التقليدية إلى متاجر إلكترونية حديثة. ابدأ البيع عبر الإنترنت اليوم.'
                : 'Transforming traditional bazaar kiosks into modern online stores. Start selling online today.'}
            </p>
            
            {/* Contact Info */}
            <div className="space-y-2 text-sm text-primary-foreground/80">
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 flex-shrink-0" />
                <span dir="ltr">+20 1061514228</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 flex-shrink-0" />
                <a href="mailto:khansites1@gmail.com" className="hover:text-primary-foreground transition-colors">khansites1@gmail.com</a>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 flex-shrink-0" />
                <span>{isRTL ? 'القاهرة، مصر' : 'Cairo, Egypt'}</span>
              </div>
            </div>
          </div>

          {/* Footer Links */}
          {Object.entries(footerSections).map(([key, section]) => (
            <div key={key}>
              <h4 className="font-semibold mb-4">{section.title}</h4>
              <ul className="space-y-2">
                {section.links.map((link, index) => (
                  <li key={index}>
                    <Link
                      to={link.href}
                      className="text-primary-foreground/80 hover:text-primary-foreground transition-colors duration-medium"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Section */}
      <div className="border-t border-primary-foreground/10">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-primary-foreground/80 text-sm">
              © 2026 Khan Sites. {t('footer.rights')}
            </div>
            
            {/* Social Links */}
            <div className="flex items-center gap-4">
              <a
                href="https://www.facebook.com/khansites1"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary-foreground/80 hover:text-primary-foreground transition-colors duration-medium"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="https://www.instagram.com/khansites1/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary-foreground/80 hover:text-primary-foreground transition-colors duration-medium"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://www.linkedin.com/company/khansites1"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary-foreground/80 hover:text-primary-foreground transition-colors duration-medium"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};