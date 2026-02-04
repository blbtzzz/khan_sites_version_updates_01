import { NavLink, useLocation, useNavigate, Link } from 'react-router-dom';
import { Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent, SidebarGroupLabel, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarHeader, SidebarFooter, useSidebar } from '@/components/ui/sidebar';
import { Home, Globe, Package, ShoppingCart, Users, BarChart3, Settings, LogOut, Plus, Palette, CreditCard, HelpCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { LanguageToggle } from './LanguageToggle';
import { useLanguage } from '@/contexts/LanguageContext';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import khanLogo from '@/assets/khan-logo.png';
const getMainNavItems = (isRTL: boolean) => [{
  title: isRTL ? 'نظرة عامة' : 'Overview',
  url: '/dashboard',
  icon: Home
}, {
  title: isRTL ? 'مواقعي' : 'My Websites',
  url: '/dashboard/websites',
  icon: Globe
}, {
  title: isRTL ? 'المنتجات' : 'Products',
  url: '/dashboard/products',
  icon: Package
}, {
  title: isRTL ? 'الطلبات' : 'Orders',
  url: '/dashboard/orders',
  icon: ShoppingCart
}, {
  title: isRTL ? 'العملاء' : 'Customers',
  url: '/dashboard/customers',
  icon: Users
}, {
  title: isRTL ? 'التحليلات' : 'Analytics',
  url: '/dashboard/analytics',
  icon: BarChart3
}];
const getToolsNavItems = (isRTL: boolean) => [{
  title: isRTL ? 'منشئ المواقع' : 'Website Builder',
  url: '/dashboard/builder',
  icon: Palette
}, {
  title: isRTL ? 'القوالب' : 'Templates',
  url: '/dashboard/templates',
  icon: Plus
}];
const getAccountNavItems = (isRTL: boolean) => [{
  title: isRTL ? 'الفواتير' : 'Billing',
  url: '/dashboard/billing',
  icon: CreditCard
}, {
  title: isRTL ? 'الإعدادات' : 'Settings',
  url: '/dashboard/settings',
  icon: Settings
}, {
  title: isRTL ? 'المساعدة والدعم' : 'Help & Support',
  url: '/dashboard/help',
  icon: HelpCircle
}];
export function AppSidebar() {
  const {
    state
  } = useSidebar();
  const location = useLocation();
  const navigate = useNavigate();
  const {
    isRTL
  } = useLanguage();
  const {
    toast
  } = useToast();
  const currentPath = location.pathname;
  const collapsed = state === 'collapsed';
  const mainNavItems = getMainNavItems(isRTL);
  const toolsNavItems = getToolsNavItems(isRTL);
  const accountNavItems = getAccountNavItems(isRTL);
  const handleSignOut = async () => {
    try {
      const { error } = await supabase.auth.signOut();
      if (error) {
        console.error('Sign out error:', error);
        toast({
          title: isRTL ? 'خطأ' : 'Error',
          description: error.message,
          variant: 'destructive'
        });
        return;
      }
      toast({
        title: isRTL ? 'تم تسجيل الخروج' : 'Signed out',
        description: isRTL ? 'نراك قريباً!' : 'See you soon!'
      });
      navigate('/');
    } catch (err) {
      console.error('Sign out exception:', err);
      // Force navigate even if there's an error
      navigate('/');
    }
  };
  const isActive = (path: string) => {
    if (path === '/dashboard') {
      return currentPath === '/dashboard';
    }
    return currentPath.startsWith(path);
  };
  const getNavClass = (path: string) => {
    return isActive(path) ? "bg-sidebar-accent text-sidebar-accent-foreground font-medium" : "hover:bg-sidebar-accent/50 hover:text-sidebar-accent-foreground";
  };
  return <Sidebar className={collapsed ? "w-14" : "w-64"} collapsible="icon" side={isRTL ? "right" : "left"}>
      <SidebarHeader className="border-b border-sidebar-border p-4">
        {!collapsed && <Link to="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
            <img src={khanLogo} alt="Khan" className="h-8 w-auto" />
            <p className="text-base font-semibold text-destructive-foreground">{isRTL ? 'لوحة التحكم' : 'Dashboard'}</p>
          </Link>}
        {collapsed && <Link to="/" className="flex justify-center hover:opacity-80 transition-opacity">
            <img src={khanLogo} alt="Khan" className="h-6 w-auto" />
          </Link>}
      </SidebarHeader>

      <SidebarContent className="py-4">
        <SidebarGroup>
          <SidebarGroupLabel className={collapsed ? "sr-only" : ""}>
            {isRTL ? 'الرئيسية' : 'Main'}
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {mainNavItems.map(item => <SidebarMenuItem key={item.url}>
                  <SidebarMenuButton asChild>
                    <NavLink to={item.url} className={getNavClass(item.url)}>
                      <item.icon className="h-4 w-4" />
                      {!collapsed && <span>{item.title}</span>}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>)}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel className={collapsed ? "sr-only" : ""}>
            {isRTL ? 'الأدوات' : 'Tools'}
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {toolsNavItems.map(item => <SidebarMenuItem key={item.url}>
                  <SidebarMenuButton asChild>
                    <NavLink to={item.url} className={getNavClass(item.url)}>
                      <item.icon className="h-4 w-4" />
                      {!collapsed && <span>{item.title}</span>}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>)}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel className={collapsed ? "sr-only" : ""}>
            {isRTL ? 'الحساب' : 'Account'}
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {accountNavItems.map(item => <SidebarMenuItem key={item.url}>
                  <SidebarMenuButton asChild>
                    <NavLink to={item.url} className={getNavClass(item.url)}>
                      <item.icon className="h-4 w-4" />
                      {!collapsed && <span>{item.title}</span>}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>)}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="border-t border-sidebar-border p-4">
        {!collapsed && <div className="space-y-2">
            <LanguageToggle />
            <Button variant="ghost" size="sm" onClick={handleSignOut} className="w-full justify-start text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground">
              <LogOut className="h-4 w-4 me-2" />
              {isRTL ? 'تسجيل الخروج' : 'Sign Out'}
            </Button>
          </div>}
        {collapsed && <div className="flex flex-col gap-2">
            <Button variant="ghost" size="sm" onClick={handleSignOut} className="w-full p-2 text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground">
              <LogOut className="h-4 w-4" />
            </Button>
          </div>}
      </SidebarFooter>
    </Sidebar>;
}