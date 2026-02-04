import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Bell, Plus, User, Settings, LogOut, Crown, Package, ShoppingCart, MessageCircle, Check, ArrowLeft } from 'lucide-react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useToast } from '@/hooks/use-toast';
import { LanguageToggle } from './LanguageToggle';
import { useLanguage } from '@/contexts/LanguageContext';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/useAuth';

type Notification = {
  id: number;
  title: string;
  description: string;
  time: string;
  icon: typeof ShoppingCart;
  unread: boolean;
  link?: string;
};

const getPageTitles = (isRTL: boolean): Record<string, string> => ({
  '/dashboard': isRTL ? 'لوحة التحكم' : 'Dashboard',
  '/dashboard/products': isRTL ? 'المنتجات' : 'Products',
  '/dashboard/orders': isRTL ? 'الطلبات' : 'Orders',
  '/dashboard/customers': isRTL ? 'العملاء' : 'Customers',
  '/dashboard/analytics': isRTL ? 'التحليلات' : 'Analytics',
  '/dashboard/websites': isRTL ? 'مواقعي' : 'Websites',
  '/dashboard/billing': isRTL ? 'الفواتير' : 'Billing',
  '/dashboard/settings': isRTL ? 'الإعدادات' : 'Settings',
  '/dashboard/help': isRTL ? 'المساعدة والدعم' : 'Help & Support',
  '/dashboard/templates': isRTL ? 'القوالب' : 'Templates',
  '/dashboard/builder': isRTL ? 'منشئ المواقع' : 'Website Builder',
});

const getNotifications = (isRTL: boolean): Notification[] => [
  { 
    id: 1, 
    title: isRTL ? 'طلب جديد' : 'New Order Received', 
    description: isRTL ? 'طلب #ORD-006 من سارة أحمد' : 'Order #ORD-006 from Sara Ahmed', 
    time: isRTL ? 'منذ 5 دقائق' : '5 min ago', 
    icon: ShoppingCart, 
    unread: true, 
    link: '/dashboard/orders' 
  },
  { 
    id: 2, 
    title: isRTL ? 'تنبيه المخزون' : 'Low Stock Alert', 
    description: isRTL ? 'أرز بسمتي 5 كجم ينفد' : 'Basmati Rice 5kg is running low', 
    time: isRTL ? 'منذ ساعة' : '1 hour ago', 
    icon: Package, 
    unread: true, 
    link: '/dashboard/products' 
  },
  { 
    id: 3, 
    title: isRTL ? 'رسالة جديدة' : 'New Message', 
    description: isRTL ? 'استفسار عميل عن الشحن' : 'Customer inquiry about shipping', 
    time: isRTL ? 'منذ ساعتين' : '2 hours ago', 
    icon: MessageCircle, 
    unread: false, 
    link: '/dashboard/help' 
  },
  { 
    id: 4, 
    title: isRTL ? 'تم إكمال الطلب' : 'Order Completed', 
    description: isRTL ? 'تم تسليم طلب #ORD-005' : 'Order #ORD-005 has been delivered', 
    time: isRTL ? 'منذ يوم' : '1 day ago', 
    icon: ShoppingCart, 
    unread: false, 
    link: '/dashboard/orders' 
  },
];

export const DashboardHeader = () => {
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { toast } = useToast();
  const { isRTL } = useLanguage();
  const { profile, loading: profileLoading } = useAuth();

  const pageTitles = getPageTitles(isRTL);
  const currentPath = location.pathname;
  const isMainDashboard = currentPath === '/dashboard';
  const pageTitle = pageTitles[currentPath] || (isRTL ? 'لوحة التحكم' : 'Dashboard');

  const [notifications, setNotifications] = useState<Notification[]>(() => getNotifications(isRTL));
  
  // Get initials from profile name
  const getInitials = () => {
    if (!profile?.fullName) return 'U';
    return profile.fullName.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  };

  const handleNotificationClick = (notification: Notification) => {
    setNotifications(prev => 
      prev.map(n => n.id === notification.id ? { ...n, unread: false } : n)
    );
    
    if (notification.link) {
      setNotificationsOpen(false);
      navigate(notification.link);
    }
    
    toast({
      title: notification.title,
      description: notification.description,
    });
  };

  const handleMarkAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, unread: false })));
    toast({
      title: isRTL ? "تم!" : "All caught up!",
      description: isRTL ? "تم تحديد جميع الإشعارات كمقروءة" : "All notifications marked as read",
    });
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    toast({ 
      title: isRTL ? 'تم تسجيل الخروج' : 'Logged out', 
      description: isRTL ? 'نراك قريباً!' : 'See you soon!' 
    });
    navigate('/');
  };

  return (
    <header className="h-16 border-b border-border bg-card/95 backdrop-blur-md sticky top-0 z-40">
      <div className="flex items-center justify-between h-full px-6">
        <div className="flex items-center gap-4">
          <SidebarTrigger className="h-8 w-8" />
          {!isMainDashboard && (
            <>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => navigate('/dashboard')}
                className="flex items-center gap-2 text-muted-foreground hover:text-foreground"
              >
                <ArrowLeft size={16} className={isRTL ? 'rotate-180' : ''} />
                <span className="hidden sm:inline">{isRTL ? 'رجوع' : 'Back'}</span>
              </Button>
              <Separator orientation="vertical" className="h-6" />
            </>
          )}
          <div className="hidden md:block">
            <h1 className="text-xl font-bold text-foreground">{pageTitle}</h1>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <LanguageToggle />
          
          <Button asChild size="sm" className="bg-accent hover:bg-accent/90 text-accent-foreground font-medium">
            <Link to="/dashboard/builder">
              <Plus className="h-4 w-4 me-2" />
              {isRTL ? 'إنشاء موقع' : 'Create Website'}
            </Link>
          </Button>

          <Popover open={notificationsOpen} onOpenChange={setNotificationsOpen}>
            <PopoverTrigger asChild>
              <Button variant="ghost" size="sm" className="relative">
                <Bell className="h-4 w-4" />
                {notifications.some(n => n.unread) && (
                  <span className="absolute -top-1 -end-1 h-2 w-2 bg-accent rounded-full"></span>
                )}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-80 p-0" align="end">
              <div className="p-4 border-b border-border">
                <h4 className="font-semibold text-foreground">{isRTL ? 'الإشعارات' : 'Notifications'}</h4>
                <p className="text-sm text-muted-foreground">
                  {notifications.filter(n => n.unread).length} {isRTL ? 'غير مقروءة' : 'unread'}
                </p>
              </div>
              <ScrollArea className="h-80">
                <div className="p-2">
                  {notifications.map((notification) => (
                    <div 
                      key={notification.id} 
                      onClick={() => handleNotificationClick(notification)}
                      className={`flex items-start gap-3 p-3 rounded-lg cursor-pointer hover:bg-muted/50 transition-colors ${notification.unread ? 'bg-primary/5' : ''}`}
                    >
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${notification.unread ? 'bg-primary/10' : 'bg-muted'}`}>
                        <notification.icon className={`w-4 h-4 ${notification.unread ? 'text-primary' : 'text-muted-foreground'}`} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className={`text-sm ${notification.unread ? 'font-medium text-foreground' : 'text-muted-foreground'}`}>
                          {notification.title}
                        </p>
                        <p className="text-xs text-muted-foreground truncate">{notification.description}</p>
                        <p className="text-xs text-muted-foreground mt-1">{notification.time}</p>
                      </div>
                      {notification.unread && (
                        <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                      )}
                    </div>
                  ))}
                </div>
              </ScrollArea>
              <div className="p-2 border-t border-border">
                <Button 
                  variant="ghost" 
                  className="w-full text-sm" 
                  size="sm"
                  onClick={handleMarkAllAsRead}
                  disabled={!notifications.some(n => n.unread)}
                >
                  <Check className="w-4 h-4 me-2" />
                  {isRTL ? 'تحديد الكل كمقروء' : 'Mark all as read'}
                </Button>
              </div>
            </PopoverContent>
          </Popover>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                <Avatar className="h-8 w-8">
                  <AvatarImage src={profile?.avatarUrl || undefined} alt="User" />
                  <AvatarFallback className="bg-primary text-accent">
                    {getInitials()}
                  </AvatarFallback>
                </Avatar>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56" align="end" forceMount>
              <DropdownMenuLabel className="font-normal">
                <div className="flex flex-col space-y-1">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-medium leading-none">{profile?.fullName || (isRTL ? 'مستخدم' : 'User')}</p>
                    <Badge variant="secondary" className="bg-accent text-accent-foreground">
                      <Crown className="h-3 w-3 me-1" />
                      Pro
                    </Badge>
                  </div>
                  <p className="text-xs leading-none text-muted-foreground">
                    {profile?.email || 'user@example.com'}
                  </p>
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <Link to="/dashboard/settings" className="cursor-pointer">
                  <User className="me-2 h-4 w-4" />
                  <span>{isRTL ? 'الملف الشخصي' : 'Profile'}</span>
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link to="/dashboard/billing" className="cursor-pointer">
                  <Settings className="me-2 h-4 w-4" />
                  <span>{isRTL ? 'الفواتير' : 'Billing'}</span>
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link to="/dashboard/settings" className="cursor-pointer">
                  <Settings className="me-2 h-4 w-4" />
                  <span>{isRTL ? 'الإعدادات' : 'Settings'}</span>
                </Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={handleLogout} className="cursor-pointer text-destructive focus:text-destructive">
                <LogOut className="me-2 h-4 w-4" />
                <span>{isRTL ? 'تسجيل الخروج' : 'Log out'}</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
};