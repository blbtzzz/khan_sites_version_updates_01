import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { 
  ShoppingCart, 
  User, 
  Search, 
  Plus, 
  Minus, 
  Package,
  LogOut,
  Menu,
  X
} from 'lucide-react';
import { User as SupabaseUser } from '@supabase/supabase-js';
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
import { useStoreTheme } from '@/hooks/useStoreTheme';
import { useUserSettings } from '@/hooks/useUserSettings';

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

interface StoreHeaderProps {
  user: SupabaseUser | null;
  cartItems: CartItem[];
  onUpdateCart: (cartItemId: string, quantity: number) => void;
  onRemoveFromCart: (cartItemId: string) => void;
  searchQuery?: string;
  onSearchChange?: (value: string) => void;
  showSearch?: boolean;
}

const StoreHeader = ({ 
  user, 
  cartItems, 
  onUpdateCart, 
  onRemoveFromCart,
  searchQuery = '',
  onSearchChange,
  showSearch = true
}: StoreHeaderProps) => {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();
  const { theme, headerSection, storeName: themeStoreName, themeStyles } = useStoreTheme();
  const { settings } = useUserSettings();
  
  // Use settings store name if available, otherwise fall back to theme store name
  const storeName = settings.storeName || themeStoreName;

  const cartTotal = cartItems.reduce((sum, item) => sum + (item.product?.price || 0) * item.quantity, 0);
  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    toast({ title: 'Logged out', description: 'See you soon!' });
  };

  const logoText = headerSection?.props?.logoText || storeName;
  const menuItems = headerSection?.props?.menuItems || [
    { label: 'Home', url: '/store' },
    { label: 'Products', url: '/store/products' },
    { label: 'About', url: '/store/about' },
    { label: 'Contact', url: '/store/contact' }
  ];

  const navLinks = menuItems.map((item: { label: string; url: string }) => ({
    label: item.label,
    url: item.url.startsWith('#') ? '/store' : item.url.startsWith('/') ? item.url : `/store/${item.url}`
  }));

  return (
    <header 
      className="sticky top-0 z-50 backdrop-blur-md border-b"
      style={{
        ...themeStyles,
        backgroundColor: `${theme.backgroundColor}f0`,
        borderColor: `${theme.primaryColor}20`,
        fontFamily: theme.font,
      }}
    >
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link to="/store" className="flex items-center gap-2">
          <div 
            className="w-10 h-10 rounded-lg flex items-center justify-center"
            style={{ 
              background: `linear-gradient(135deg, ${theme.primaryColor}, ${theme.secondaryColor})`,
              borderRadius: theme.borderRadius,
            }}
          >
            <span className="text-lg font-bold text-white">{logoText.substring(0, 2).toUpperCase()}</span>
          </div>
          <span 
            className="text-xl font-bold hidden sm:block"
            style={{ color: theme.textColor }}
          >
            {logoText}
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-6">
          {navLinks.map((link: { label: string; url: string }, index: number) => (
            <Link
              key={index}
              to={link.url}
              className="text-sm font-medium transition-colors hover:opacity-70"
              style={{ color: theme.textColor }}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Search */}
        {showSearch && onSearchChange && (
          <div className="flex-1 max-w-md mx-4 hidden md:block">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={16} />
              <Input
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                className="pl-10"
                style={{ borderRadius: theme.borderRadius }}
              />
            </div>
          </div>
        )}

        <div className="flex items-center gap-2">
          {/* Mobile Menu Toggle */}
          <Button 
            variant="ghost" 
            size="sm" 
            className="lg:hidden"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </Button>

          {/* Cart */}
          <Sheet open={isCartOpen} onOpenChange={setIsCartOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="sm" className="relative">
                <ShoppingCart size={20} style={{ color: theme.textColor }} />
                {cartCount > 0 && (
                  <Badge 
                    className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs text-white"
                    style={{ backgroundColor: theme.primaryColor }}
                  >
                    {cartCount}
                  </Badge>
                )}
              </Button>
            </SheetTrigger>
            <SheetContent>
              <SheetHeader>
                <SheetTitle>Shopping Cart ({cartCount})</SheetTitle>
              </SheetHeader>
              <div className="mt-6 flex flex-col h-[calc(100vh-12rem)]">
                {cartItems.length === 0 ? (
                  <div className="flex-1 flex items-center justify-center text-center">
                    <div>
                      <ShoppingCart className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                      <p className="text-muted-foreground">Your cart is empty</p>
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
                                onClick={() => onUpdateCart(item.id, item.quantity - 1)}
                              >
                                <Minus size={12} />
                              </Button>
                              <span className="text-sm w-6 text-center">{item.quantity}</span>
                              <Button
                                variant="outline"
                                size="icon"
                                className="h-6 w-6"
                                onClick={() => onUpdateCart(item.id, item.quantity + 1)}
                              >
                                <Plus size={12} />
                              </Button>
                            </div>
                          </div>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-6 w-6 text-muted-foreground hover:text-destructive"
                            onClick={() => onRemoveFromCart(item.id)}
                          >
                            <X size={14} />
                          </Button>
                        </div>
                      ))}
                    </div>
                    <div className="border-t border-border pt-4 mt-4 space-y-4">
                      <div className="flex justify-between text-lg font-semibold">
                        <span>Total</span>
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
                        Checkout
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
                <Button variant="ghost" size="sm">
                  <User size={20} style={{ color: theme.textColor }} />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                <DropdownMenuItem asChild>
                  <Link to="/store/orders" className="cursor-pointer">
                    <Package className="mr-2 h-4 w-4" />
                    My Orders
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link to="/store/profile" className="cursor-pointer">
                    <User className="mr-2 h-4 w-4" />
                    Profile
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleLogout} className="cursor-pointer text-destructive">
                  <LogOut className="mr-2 h-4 w-4" />
                  Logout
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Button 
              asChild 
              size="sm" 
              variant="outline"
              style={{ 
                borderColor: theme.primaryColor,
                color: theme.primaryColor,
                borderRadius: theme.borderRadius,
              }}
            >
              <Link to="/store/auth">Login</Link>
            </Button>
          )}
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      {isMobileMenuOpen && (
        <div 
          className="lg:hidden border-t py-4 px-4"
          style={{ 
            backgroundColor: theme.backgroundColor,
            borderColor: `${theme.primaryColor}20`,
          }}
        >
          <nav className="flex flex-col gap-3">
            {navLinks.map((link: { label: string; url: string }, index: number) => (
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
  );
};

export default StoreHeader;
