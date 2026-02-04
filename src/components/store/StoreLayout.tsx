import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { User as SupabaseUser } from '@supabase/supabase-js';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { ShoppingCart, User, Menu, X, Plus, Minus, Facebook, Instagram, Twitter } from 'lucide-react';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Package, LogOut } from 'lucide-react';
import { useStoreTheme } from '@/hooks/useStoreTheme';
import { HeaderSectionProps, FooterSectionProps, ThemeSettings } from '@/types/builder';
import StoreLanguageToggle from './StoreLanguageToggle';
import { useStoreLanguage } from '@/hooks/useStoreLanguage';

type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  image_url: string;
  category: string;
  stock: number;
};

type CartItem = {
  id: string;
  product_id: string;
  quantity: number;
  product: Product;
};

interface StoreLayoutProps {
  children: React.ReactNode;
}

const socialIcons: Record<string, any> = {
  facebook: Facebook,
  instagram: Instagram,
  twitter: Twitter
};

const StoreLayout = ({ children }: StoreLayoutProps) => {
  const [user, setUser] = useState<SupabaseUser | null>(null);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();
  const { theme, headerSection, footerSection, storeName, themeStyles } = useStoreTheme();
  const { currentLanguage, toggleLanguage, t, isRTL, showToggle } = useStoreLanguage(theme.language);

  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      setUser(session?.user ?? null);
      if (session?.user) {
        setTimeout(() => fetchCart(), 0);
      } else {
        setCartItems([]);
      }
    });

    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      if (session?.user) {
        fetchCart();
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  const fetchCart = async () => {
    const { data, error } = await supabase
      .from('cart_items')
      .select(`
        id,
        product_id,
        quantity,
        product:store_products(*)
      `);

    if (error) {
      console.error('Error fetching cart:', error);
    } else {
      setCartItems(data?.map(item => ({
        ...item,
        product: item.product as unknown as Product
      })) || []);
    }
  };

  const updateCartQuantity = async (cartItemId: string, newQuantity: number) => {
    if (newQuantity <= 0) {
      await removeFromCart(cartItemId);
      return;
    }

    const { error } = await supabase
      .from('cart_items')
      .update({ quantity: newQuantity })
      .eq('id', cartItemId);

    if (error) {
      toast({ title: 'Error', description: 'Failed to update quantity', variant: 'destructive' });
    } else {
      fetchCart();
    }
  };

  const removeFromCart = async (cartItemId: string) => {
    const { error } = await supabase
      .from('cart_items')
      .delete()
      .eq('id', cartItemId);

    if (error) {
      toast({ title: 'Error', description: 'Failed to remove item', variant: 'destructive' });
    } else {
      fetchCart();
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    toast({ title: 'Logged out', description: 'See you soon!' });
  };

  const cartTotal = cartItems.reduce((sum, item) => sum + (item.product?.price || 0) * item.quantity, 0);
  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  // Get header props from builder or use defaults
  const defaultHeaderProps: HeaderSectionProps = {
    logo: '',
    logoText: storeName,
    menuItems: [
      { label: 'Home', url: '/store' },
      { label: 'Products', url: '/store/products' },
      { label: 'About', url: '/store/about' },
      { label: 'Contact', url: '/store/contact' }
    ]
  };
  const headerProps: HeaderSectionProps = headerSection?.props 
    ? { ...defaultHeaderProps, ...headerSection.props }
    : defaultHeaderProps;

  // Get footer props from builder or use defaults
  const defaultFooterProps: FooterSectionProps = {
    companyName: storeName,
    copyright: `© ${new Date().getFullYear()} All rights reserved`,
    links: [
      { label: 'Privacy Policy', url: '/privacy' },
      { label: 'Terms of Service', url: '/terms' }
    ],
    socialLinks: [
      { platform: 'facebook', url: '#' },
      { platform: 'instagram', url: '#' },
      { platform: 'twitter', url: '#' }
    ]
  };
  const footerProps: FooterSectionProps = footerSection?.props
    ? { ...defaultFooterProps, ...footerSection.props }
    : defaultFooterProps;

  // Convert menu items to proper navigation links
  const navLinks = headerProps.menuItems.map((item) => {
    const label = item.label.toLowerCase();
    // Map common page names to store routes
    if (label === 'home' || item.url === '/' || item.url === '#') {
      return { label: item.label, url: '/store' };
    }
    if (label === 'products' || item.url.includes('product')) {
      return { label: item.label, url: '/store/products' };
    }
    if (label === 'about' || item.url.includes('about')) {
      return { label: item.label, url: '/store/about' };
    }
    if (label === 'contact' || item.url.includes('contact')) {
      return { label: item.label, url: '/store/contact' };
    }
    // For other URLs, ensure they're prefixed with /store if needed
    if (item.url.startsWith('/store')) {
      return { label: item.label, url: item.url };
    }
    return { label: item.label, url: item.url.startsWith('/') ? item.url : `/store/${item.url}` };
  });

  return (
    <div className="min-h-screen flex flex-col" style={{ ...themeStyles, backgroundColor: theme.backgroundColor, fontFamily: theme.font, direction: isRTL ? 'rtl' : 'ltr' }}>
      {/* Header - matching builder HeaderSection design */}
      <header 
        className="sticky top-0 z-50 w-full border-b"
        style={{ 
          backgroundColor: theme.backgroundColor,
          borderColor: `${theme.textColor}20`
        }}
      >
        <div className="max-w-6xl mx-auto flex items-center justify-between px-4 md:px-6 py-3 md:py-4">
          <Link to="/store" className="flex items-center gap-2 md:gap-3">
            {headerProps.logo ? (
              <img
                src={headerProps.logo}
                alt={headerProps.logoText}
                className="h-8 md:h-10 w-auto"
              />
            ) : (
              <div 
                className="w-8 h-8 md:w-10 md:h-10 rounded-lg flex items-center justify-center"
                style={{ 
                  backgroundColor: theme.primaryColor,
                  borderRadius: theme.borderRadius
                }}
              >
                <span className="font-bold text-base md:text-lg" style={{ color: '#fff' }}>
                  {headerProps.logoText.charAt(0)}
                </span>
              </div>
            )}
            <span className="font-bold text-base md:text-xl" style={{ color: theme.textColor }}>
              {headerProps.logoText}
            </span>
          </Link>
          
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((item, index) => (
              <Link 
                key={index}
                to={item.url}
                className="transition-colors hover:opacity-80"
                style={{ color: theme.textColor }}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2 md:gap-3">
            {/* Language Toggle */}
            {showToggle && (
              <StoreLanguageToggle 
                currentLanguage={currentLanguage}
                onToggle={toggleLanguage}
                theme={theme}
              />
            )}
            {/* Cart */}
            <Sheet open={isCartOpen} onOpenChange={setIsCartOpen}>
              <SheetTrigger asChild>
                <button 
                  className="p-2 rounded-lg transition-colors hover:opacity-80 relative"
                  style={{ color: theme.textColor }}
                >
                  <ShoppingCart size={20} />
                  {cartCount > 0 && (
                    <Badge 
                      className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs text-white"
                      style={{ backgroundColor: theme.primaryColor }}
                    >
                      {cartCount}
                    </Badge>
                  )}
                </button>
              </SheetTrigger>
              <SheetContent side={isRTL ? 'left' : 'right'}>
                <SheetHeader>
                  <SheetTitle>{t('shoppingCart')} ({cartCount})</SheetTitle>
                </SheetHeader>
                <div className="mt-6 flex flex-col h-[calc(100vh-12rem)]">
                  {cartItems.length === 0 ? (
                    <div className="flex-1 flex items-center justify-center text-center">
                      <div>
                        <ShoppingCart className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                        <p className="text-muted-foreground">{t('yourCartIsEmpty')}</p>
                      </div>
                    </div>
                  ) : (
                    <>
                      <div className="flex-1 overflow-auto space-y-4">
                        {cartItems.map((item) => (
                          <div key={item.id} className="flex gap-3 p-3 bg-muted/50 rounded-lg">
                            <img
                              src={item.product?.image_url || '/placeholder.svg'}
                              alt={item.product?.name}
                              className="w-16 h-16 object-cover rounded"
                            />
                            <div className="flex-1 min-w-0">
                              <p className="font-medium text-sm truncate">{item.product?.name}</p>
                              <p className="text-sm text-muted-foreground">EGP {item.product?.price}</p>
                              <div className="flex items-center gap-2 mt-2">
                                <Button
                                  variant="outline"
                                  size="icon"
                                  className="h-6 w-6"
                                  onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                                >
                                  <Minus size={12} />
                                </Button>
                                <span className="text-sm w-6 text-center">{item.quantity}</span>
                                <Button
                                  variant="outline"
                                  size="icon"
                                  className="h-6 w-6"
                                  onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                                >
                                  <Plus size={12} />
                                </Button>
                              </div>
                            </div>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-6 w-6 text-muted-foreground hover:text-destructive"
                              onClick={() => removeFromCart(item.id)}
                            >
                              <X size={14} />
                            </Button>
                          </div>
                        ))}
                      </div>
                      <div className="border-t border-border pt-4 mt-4 space-y-4">
                        <div className="flex justify-between text-lg font-semibold">
                          <span>{t('total')}</span>
                          <span>EGP {cartTotal.toFixed(2)}</span>
                        </div>
                        <Button 
                          className="w-full text-white hover:opacity-90"
                          style={{ 
                            background: `linear-gradient(135deg, ${theme.primaryColor}, ${theme.secondaryColor})`,
                            borderRadius: theme.borderRadius,
                          }}
                          onClick={() => {
                            setIsCartOpen(false);
                            navigate('/store/checkout');
                          }}
                        >
                          {t('checkout')}
                        </Button>
                      </div>
                    </>
                  )}
                </div>
              </SheetContent>
            </Sheet>

            {/* User Menu */}
            {user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button
                    className="px-3 py-1.5 md:px-4 md:py-2 text-xs md:text-sm rounded-lg font-medium transition-colors flex items-center gap-2"
                    style={{ 
                      backgroundColor: theme.primaryColor,
                      color: '#fff',
                      borderRadius: theme.borderRadius
                    }}
                  >
                    <User size={16} />
                    <span className="hidden sm:inline">{t('account')}</span>
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align={isRTL ? 'start' : 'end'} className="w-48">
                  <DropdownMenuItem asChild>
                    <Link to="/store/orders" className="cursor-pointer">
                      <Package className={isRTL ? 'ml-2 h-4 w-4' : 'mr-2 h-4 w-4'} />
                      {t('myOrders')}
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link to="/store/profile" className="cursor-pointer">
                      <User className={isRTL ? 'ml-2 h-4 w-4' : 'mr-2 h-4 w-4'} />
                      {t('profile')}
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleLogout} className="cursor-pointer text-destructive">
                    <LogOut className={isRTL ? 'ml-2 h-4 w-4' : 'mr-2 h-4 w-4'} />
                    {t('logout')}
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Link
                to="/store/auth"
                className="px-3 py-1.5 md:px-4 md:py-2 text-xs md:text-sm rounded-lg font-medium transition-colors flex items-center gap-2"
                style={{ 
                  backgroundColor: theme.primaryColor,
                  color: '#fff',
                  borderRadius: theme.borderRadius
                }}
              >
                <User size={16} />
                {t('login')}
              </Link>
            )}

            {/* Mobile Menu Toggle */}
            <button 
              className="md:hidden p-2 rounded-lg transition-colors hover:opacity-80"
              style={{ color: theme.textColor }}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {isMobileMenuOpen && (
          <div 
            className="md:hidden border-t py-4 px-4"
            style={{ 
              backgroundColor: theme.backgroundColor,
              borderColor: `${theme.textColor}20`,
            }}
          >
            <nav className="flex flex-col gap-3">
              {navLinks.map((link, index) => (
                <Link
                  key={index}
                  to={link.url}
                  className="text-sm font-medium py-2 transition-colors hover:opacity-70"
                  style={{ color: theme.textColor }}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {children}
      </main>

      {/* Footer - matching builder FooterSection design */}
      <footer 
        className="w-full py-8 md:py-12 px-4 md:px-6 border-t"
        style={{ 
          backgroundColor: `${theme.textColor}08`,
          borderColor: `${theme.textColor}20`
        }}
      >
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8 mb-6 md:mb-8">
            <div>
              <h3 
                className="font-bold text-lg md:text-xl mb-2 md:mb-4"
                style={{ color: theme.textColor }}
              >
                {footerProps.companyName}
              </h3>
              <p className="text-sm md:text-base" style={{ color: theme.textColor, opacity: 0.7 }}>
                {footerProps.copyright}
              </p>
            </div>
            
            <div>
              <h4 
                className="font-semibold text-sm md:text-base mb-2 md:mb-4"
                style={{ color: theme.textColor }}
              >
                {t('quickLinks')}
              </h4>
              <div className="space-y-1 md:space-y-2">
                {footerProps.links.map((link, index) => (
                  <Link 
                    key={index}
                    to={link.url}
                    className="block transition-colors hover:opacity-80 text-sm md:text-base"
                    style={{ color: theme.textColor, opacity: 0.7 }}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
            
            <div>
              <h4 
                className="font-semibold text-sm md:text-base mb-2 md:mb-4"
                style={{ color: theme.textColor }}
              >
                {t('followUs')}
              </h4>
              <div className="flex gap-3 md:gap-4">
                {footerProps.socialLinks.map((social, index) => {
                  const IconComponent = socialIcons[social.platform] || Facebook;
                  return (
                    <a 
                      key={index}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-8 h-8 md:w-10 md:h-10 flex items-center justify-center transition-colors hover:opacity-80"
                      style={{ 
                        backgroundColor: `${theme.textColor}15`,
                        borderRadius: theme.borderRadius,
                        color: theme.textColor
                      }}
                    >
                      <IconComponent className="w-4 h-4 md:w-5 md:h-5" />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
          
          <div 
            className="pt-6 md:pt-8 border-t text-center text-xs md:text-sm"
            style={{ 
              borderColor: `${theme.textColor}20`,
              color: theme.textColor,
              opacity: 0.6
            }}
          >
            {footerProps.copyright}
          </div>
        </div>
      </footer>
    </div>
  );
};

export default StoreLayout;
