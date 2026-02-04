import { Button } from '@/components/ui/button';
import { Menu, X, Globe, ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import khanLogo from '@/assets/khan-logo.png';

export const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isAboutOpen, setIsAboutOpen] = useState(false);
  const location = useLocation();
  const { t, isRTL, language, setLanguage } = useLanguage();

  const navItems = [
    { label: isRTL ? 'الرئيسية' : 'Home', href: '/' },
    { label: t('nav.features'), href: '/features' },
    { label: t('nav.templates'), href: '/templates' },
    { label: t('nav.pricing'), href: '/pricing' },
  ];

  const aboutSubItems = [
    { label: isRTL ? 'من نحن' : 'About Us', href: '/about' },
    { label: isRTL ? 'تواصل معنا' : 'Contact Us', href: '/contact' },
    { label: isRTL ? 'الوظائف' : 'Careers', href: '/careers' },
    { label: isRTL ? 'المدونة' : 'Blog', href: '/blog' },
    { label: isRTL ? 'مركز المساعدة' : 'Help Center', href: '/help' },
    { label: isRTL ? 'الشروط والأحكام' : 'Terms of Service', href: '/terms' },
    { label: isRTL ? 'سياسة الخصوصية' : 'Privacy Policy', href: '/privacy' },
  ];

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'ar' : 'en');
  };

  return (
    <header className="absolute top-0 left-0 right-0 z-50">
      <div className="container mx-auto px-6 py-5">
        <div className="flex items-center justify-between">
          {/* Logo - Left */}
          <Link to="/" className="flex items-center">
            <img 
              src={khanLogo} 
              alt="Khan" 
              className="h-16 w-auto"
            />
          </Link>

          {/* Desktop Navigation - Center */}
          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                className={`text-primary-foreground/80 hover:text-primary-foreground transition-colors text-sm font-medium ${
                  location.pathname === item.href ? 'text-primary-foreground' : ''
                }`}
              >
                {item.label}
              </Link>
            ))}
            
            {/* About Dropdown */}
            <div 
              className="relative"
              onMouseEnter={() => setIsAboutOpen(true)}
              onMouseLeave={() => setIsAboutOpen(false)}
            >
              <button
                className={`flex items-center gap-1 text-primary-foreground/80 hover:text-primary-foreground transition-colors text-sm font-medium ${
                  aboutSubItems.some(item => location.pathname === item.href) ? 'text-primary-foreground' : ''
                }`}
              >
                {isRTL ? 'حول' : 'About'}
                <ChevronDown size={14} className={`transition-transform ${isAboutOpen ? 'rotate-180' : ''}`} />
              </button>
              
              {/* Invisible bridge */}
              {isAboutOpen && (
                <div className="absolute top-full left-0 h-2 w-48" />
              )}
              
              {/* Dropdown Menu */}
              {isAboutOpen && (
                <div className="absolute top-full left-0 mt-2 w-48 bg-background rounded-lg shadow-lg border border-border py-2 z-50">
                  {aboutSubItems.map((item) => (
                    <Link
                      key={item.href}
                      to={item.href}
                      className={`block px-4 py-2 text-sm text-foreground hover:bg-muted transition-colors ${
                        location.pathname === item.href ? 'bg-muted font-medium' : ''
                      }`}
                      onClick={() => setIsAboutOpen(false)}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </nav>

          {/* Actions + Language Toggle - Right */}
          <div className="hidden md:flex items-center gap-4">
            <Link 
              to="/login" 
              className="text-primary-foreground font-medium text-sm hover:text-accent transition-colors"
            >
              {t('nav.login')}
            </Link>
            <Button 
              asChild 
              className="bg-accent hover:bg-accent/90 text-white font-medium px-6 rounded-md"
            >
              <Link to="/signup">
                {t('nav.getStarted')}
              </Link>
            </Button>
            
            {/* Language Toggle */}
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleLanguage}
              className="gap-2 text-primary-foreground hover:bg-primary-foreground/10"
            >
              <Globe size={16} />
              <span className="text-sm font-medium">
                {language === 'en' ? 'العربية' : 'English'}
              </span>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="sm"
              className="text-primary-foreground hover:bg-primary-foreground/10"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-primary-foreground/10">
            <nav className="flex flex-col gap-2 pt-4">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  to={item.href}
                  className={`px-2 py-2 text-primary-foreground/80 hover:text-primary-foreground transition-colors ${
                    location.pathname === item.href ? 'text-primary-foreground font-medium' : ''
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
              
              {/* About Sub-items in Mobile */}
              <div className="border-t border-primary-foreground/10 mt-2 pt-2">
                <span className="px-2 py-2 text-primary-foreground font-medium text-sm">
                  {isRTL ? 'حول' : 'About'}
                </span>
                {aboutSubItems.map((item) => (
                  <Link
                    key={item.href}
                    to={item.href}
                    className={`block px-4 py-2 text-primary-foreground/70 hover:text-primary-foreground transition-colors text-sm ${
                      location.pathname === item.href ? 'text-primary-foreground font-medium' : ''
                    }`}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
              
              <div className="flex flex-col gap-2 pt-4 border-t border-primary-foreground/10 mt-2">
                <Button
                  variant="ghost"
                  onClick={toggleLanguage}
                  className="text-primary-foreground justify-start gap-2"
                >
                  <Globe size={16} />
                  {language === 'en' ? 'العربية' : 'English'}
                </Button>
                <Button asChild variant="ghost" className="text-primary-foreground justify-start">
                  <Link to="/login">{t('nav.login')}</Link>
                </Button>
                <Button asChild className="bg-accent hover:bg-accent/90 text-white">
                  <Link to="/signup">{t('nav.getStarted')}</Link>
                </Button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};
