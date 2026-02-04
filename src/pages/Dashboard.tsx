import { useState, useEffect } from 'react';
import { SidebarProvider } from '@/components/ui/sidebar';
import { AppSidebar } from '@/components/AppSidebar';
import { DashboardHeader } from '@/components/DashboardHeader';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { Badge } from '@/components/ui/badge';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/hooks/useAuth';
import { useUserSettings } from '@/hooks/useUserSettings';
import { useUserStorage, STORAGE_KEYS } from '@/hooks/useUserStorage';
import { 
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { 
  Globe, 
  BarChart3, 
  Settings, 
  Plus, 
  Eye,
  Edit,
  TrendingUp,
  TrendingDown,
  Users,
  ShoppingCart,
  Package,
  DollarSign,
  AlertTriangle,
  Sparkles
} from 'lucide-react';

interface WebsiteData {
  id: string;
  name: string;
  subdomain?: string;
  templateId?: string;
  status?: string;
  sections?: any[];
  updatedAt?: string;
}

const Dashboard = () => {
  const { isRTL } = useLanguage();
  const { profile } = useAuth();
  const { settings } = useUserSettings();
  const { getItem, setItem, isReady: storageReady } = useUserStorage();
  const [websites, setWebsites] = useState<WebsiteData[]>([]);
  
  // Simulate if store is new (less than 7 days of data)
  const isNewStore = true;
  
  // Stock filter states
  const [stockFilter, setStockFilter] = useState<'all' | 'low' | 'out'>('all');
  const [displayCount, setDisplayCount] = useState<number>(5);

  // Load websites from user-scoped storage
  useEffect(() => {
    if (storageReady) {
      loadWebsites();
    }
  }, [storageReady, settings.storeName]);

  const loadWebsites = () => {
    let loadedWebsites: WebsiteData[] = getItem<WebsiteData[]>(STORAGE_KEYS.USER_WEBSITES) || [];

    // Also check for website_draft if no websites exist
    if (loadedWebsites.length === 0) {
      const draftData = getItem<any>(STORAGE_KEYS.WEBSITE_DRAFT);
      if (draftData && draftData.id) {
        loadedWebsites = [draftData];
        setItem(STORAGE_KEYS.USER_WEBSITES, [draftData]);
      }
    }

    // Sync first website name with user settings store name
    if (loadedWebsites.length > 0 && settings.storeName && settings.storeName !== 'My Store') {
      const updatedWebsites = loadedWebsites.map((website, index) => {
        if (index === 0 && website.name !== settings.storeName) {
          const updated = { ...website, name: settings.storeName };
          const draftData = getItem<any>(STORAGE_KEYS.WEBSITE_DRAFT);
          if (draftData && draftData.id === website.id) {
            setItem(STORAGE_KEYS.WEBSITE_DRAFT, { ...draftData, name: settings.storeName });
          }
          return updated;
        }
        return website;
      });
      setItem(STORAGE_KEYS.USER_WEBSITES, updatedWebsites);
      setWebsites(updatedWebsites);
    } else {
      setWebsites(loadedWebsites);
    }
  };

  // Generate store URL from store name
  const generateStoreUrl = (name: string) => {
    return name.toLowerCase().replace(/\s+/g, '-') + '.khan.eg';
  };

  const getTimeAgo = (dateString?: string) => {
    if (!dateString) return isRTL ? 'مؤخراً' : 'Recently';
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    const diffDays = Math.floor(diffHours / 24);
    
    if (diffHours < 1) return isRTL ? 'الآن' : 'Just now';
    if (diffHours < 24) return isRTL ? `منذ ${diffHours} ساعة` : `${diffHours} hours ago`;
    if (diffDays === 1) return isRTL ? 'أمس' : 'Yesterday';
    return isRTL ? `منذ ${diffDays} يوم` : `${diffDays} days ago`;
  };

  const lowStockProducts = [
    { id: 1, name: isRTL ? 'أرز بسمتي 5 كجم' : 'Basmati Rice 5kg', stock: 3, status: 'low' },
    { id: 2, name: isRTL ? 'زيت زيتون 1 لتر' : 'Olive Oil 1L', stock: 0, status: 'out' },
    { id: 3, name: isRTL ? 'عسل 500 جم' : 'Honey 500g', stock: 2, status: 'low' },
    { id: 4, name: isRTL ? 'شاي أسود 250 جم' : 'Black Tea 250g', stock: 5, status: 'low' },
    { id: 5, name: isRTL ? 'طحينة 400 جم' : 'Tahini 400g', stock: 0, status: 'out' },
    { id: 6, name: isRTL ? 'قهوة تركية 200 جم' : 'Turkish Coffee 200g', stock: 1, status: 'low' },
    { id: 7, name: isRTL ? 'سكر 2 كجم' : 'Sugar 2kg', stock: 0, status: 'out' },
  ];

  // Filter and limit products
  const filteredStockProducts = lowStockProducts
    .filter(p => stockFilter === 'all' || p.status === stockFilter)
    .slice(0, displayCount);

  const stats = [
    {
      label: isRTL ? 'إجمالي الإيرادات' : 'Total Revenue',
      value: isRTL ? '24,543 ج.م' : 'EGP 24,543',
      change: '+12%',
      icon: DollarSign,
      positive: true
    },
    {
      label: isRTL ? 'إجمالي الطلبات' : 'Total Orders',
      value: '342',
      change: '+8%',
      icon: ShoppingCart,
      positive: true
    },
    {
      label: isRTL ? 'إجمالي الزوار' : 'Total Visitors',
      value: '2,847',
      change: '+23%',
      icon: Eye,
      positive: true
    },
    {
      label: isRTL ? 'العملاء المسجلين' : 'Registered Customers',
      value: '127',
      subValue: isRTL ? '38 مشتري' : '38 purchasers',
      change: '+15%',
      newThisMonth: 12,
      icon: Users,
      positive: true
    }
  ];

  const renderStatChange = (stat: typeof stats[0]) => {
    // For Registered Customers, show new this month
    if (stat.newThisMonth !== undefined) {
      return (
        <Badge variant="secondary" className="text-xs bg-primary/10 text-primary border-0">
          <Sparkles className="w-3 h-3 me-1" />
          {stat.newThisMonth} {isRTL ? 'جديد هذا الشهر' : 'new this month'}
        </Badge>
      );
    }
    
    if (isNewStore) {
      return (
        <Badge variant="secondary" className="text-xs bg-primary/10 text-primary border-0">
          <Sparkles className="w-3 h-3 me-1" />
          {isRTL ? 'جديد' : 'New'}
        </Badge>
      );
    }
    
    return (
      <p className={`text-sm flex items-center gap-1 ${stat.positive ? 'text-success' : 'text-destructive'}`}>
        {stat.positive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
        {stat.change} {isRTL ? 'من الشهر الماضي' : 'from last month'}
      </p>
    );
  };

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-background">
        <AppSidebar />
        <div className="flex-1">
          <DashboardHeader />
          
          <main className="p-6">
            {/* Welcome Section */}
            <div className="mb-8">
              <h1 className="text-2xl font-bold text-foreground mb-2">
                {isRTL ? `مرحباً بعودتك، ${profile?.firstName || 'مستخدم'}!` : `Welcome back, ${profile?.firstName || 'User'}!`}
              </h1>
              <p className="text-muted-foreground">
                {isRTL ? 'إليك ما يحدث مع عملك اليوم.' : "Here's what's happening with your business today."}
              </p>
            </div>

            {/* Stats */}
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {stats.map((stat, index) => (
                <Card key={index}>
                  <CardContent className="p-6">
                    <div className={`flex items-center justify-between ${isRTL ? 'flex-row-reverse' : ''}`}>
                      <div className="w-12 h-12 bg-accent/15 rounded-lg flex items-center justify-center border border-accent/30">
                        <stat.icon className="w-6 h-6 text-accent" />
                      </div>
                      <div className={`flex-1 ${isRTL ? 'text-start me-4' : 'text-start ms-4'}`}>
                        <p className="text-muted-foreground text-sm mb-1">{stat.label}</p>
                        <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                        {stat.subValue && (
                          <p className="text-xs text-muted-foreground">{stat.subValue}</p>
                        )}
                        <div className="mt-1">
                          {renderStatChange(stat)}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Low Stock Alert & Quick Actions */}
            <div className="grid lg:grid-cols-3 gap-6 mb-8">
              <Card className="lg:col-span-2">
                <CardHeader className="pb-3">
                  <div className={`flex items-center justify-between ${isRTL ? 'flex-row-reverse' : ''}`}>
                    <div className={`flex items-center gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
                      <AlertTriangle className="w-5 h-5 text-warning" />
                      <h3 className="font-semibold text-foreground">
                        {isRTL ? 'منخفض ونفد من المخزون' : 'Low & Out of Stock'}
                      </h3>
                    </div>
                    <Button asChild variant="outline" size="sm">
                      <Link to="/dashboard/products">
                        {isRTL ? 'عرض جميع المنتجات' : 'View All Products'}
                      </Link>
                    </Button>
                  </div>
                  
                  {/* Filters Row */}
                  <div className={`flex flex-wrap gap-3 mt-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
                    {/* Status Filter */}
                    <div className={`flex items-center gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
                      <span className="text-sm text-muted-foreground">{isRTL ? 'الحالة:' : 'Status:'}</span>
                      <div className="flex bg-muted rounded-lg p-1">
                        <Button
                          variant={stockFilter === 'all' ? 'default' : 'ghost'}
                          size="sm"
                          onClick={() => setStockFilter('all')}
                          className="h-7 px-3 text-xs"
                        >
                          {isRTL ? 'الكل' : 'All'}
                        </Button>
                        <Button
                          variant={stockFilter === 'low' ? 'default' : 'ghost'}
                          size="sm"
                          onClick={() => setStockFilter('low')}
                          className="h-7 px-3 text-xs"
                        >
                          {isRTL ? 'منخفض' : 'Low'}
                        </Button>
                        <Button
                          variant={stockFilter === 'out' ? 'default' : 'ghost'}
                          size="sm"
                          onClick={() => setStockFilter('out')}
                          className="h-7 px-3 text-xs"
                        >
                          {isRTL ? 'نفد' : 'Out'}
                        </Button>
                      </div>
                    </div>
                    
                    {/* Count Filter */}
                    <div className={`flex items-center gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
                      <span className="text-sm text-muted-foreground">{isRTL ? 'عرض:' : 'Show:'}</span>
                      <select
                        value={displayCount}
                        onChange={(e) => setDisplayCount(Number(e.target.value))}
                        className="h-7 px-2 text-xs bg-muted border-0 rounded-lg focus:ring-1 focus:ring-primary"
                      >
                        <option value={3}>3</option>
                        <option value={5}>5</option>
                        <option value={10}>10</option>
                        <option value={15}>15</option>
                      </select>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead className={isRTL ? 'text-end' : 'text-start'}>{isRTL ? 'المنتج' : 'Product'}</TableHead>
                        <TableHead className="text-center">{isRTL ? 'المخزون' : 'Stock'}</TableHead>
                        <TableHead className="text-center">{isRTL ? 'الحالة' : 'Status'}</TableHead>
                        <TableHead className={isRTL ? 'text-start' : 'text-end'}>{isRTL ? 'إجراء' : 'Action'}</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredStockProducts.length === 0 ? (
                        <TableRow>
                          <TableCell colSpan={4} className="text-center py-8 text-muted-foreground">
                            {isRTL ? 'لا توجد منتجات مطابقة' : 'No matching products'}
                          </TableCell>
                        </TableRow>
                      ) : (
                        filteredStockProducts.map((product) => (
                          <TableRow key={product.id}>
                            <TableCell className={`font-medium ${isRTL ? 'text-end' : 'text-start'}`}>{product.name}</TableCell>
                            <TableCell className="text-center">{product.stock}</TableCell>
                            <TableCell className="text-center">
                              <Badge 
                                variant={product.status === 'out' ? 'destructive' : 'secondary'}
                                className={product.status === 'low' ? 'bg-warning/10 text-warning border-warning/20' : ''}
                              >
                                {product.status === 'out' 
                                  ? (isRTL ? 'نفد المخزون' : 'Out of Stock')
                                  : (isRTL ? 'مخزون منخفض' : 'Low Stock')}
                              </Badge>
                            </TableCell>
                            <TableCell className={isRTL ? 'text-start' : 'text-end'}>
                              <Button asChild variant="ghost" size="sm">
                                <Link to="/dashboard/products">
                                  <Edit className="w-4 h-4" />
                                </Link>
                              </Button>
                            </TableCell>
                          </TableRow>
                        ))
                      )}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>

              {/* Quick Actions */}
              <Card>
                <CardHeader className="pb-3">
                  <h3 className="font-semibold text-foreground">
                    {isRTL ? 'إجراءات سريعة' : 'Quick Actions'}
                  </h3>
                </CardHeader>
                <CardContent className="space-y-2">
                  <Button asChild className="w-full justify-start bg-accent hover:bg-accent/90 text-accent-foreground font-medium">
                    <Link to="/dashboard/templates">
                      <Plus className="w-4 h-4 me-2" />
                      {isRTL ? 'إنشاء موقع جديد' : 'Create New Website'}
                    </Link>
                  </Button>
                  <Button asChild variant="outline" className="w-full justify-start">
                    <Link to="/dashboard/products">
                      <Package className="w-4 h-4 me-2" />
                      {isRTL ? 'إضافة منتج' : 'Add Product'}
                    </Link>
                  </Button>
                  <Button asChild variant="outline" className="w-full justify-start">
                    <Link to="/dashboard/analytics">
                      <BarChart3 className="w-4 h-4 me-2" />
                      {isRTL ? 'عرض التحليلات' : 'View Analytics'}
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Recent Activity */}
            <Card className="mb-8">
              <CardHeader className="pb-3">
                <h3 className="font-semibold text-foreground">
                  {isRTL ? 'النشاط الأخير' : 'Recent Activity'}
                </h3>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className={`flex items-center gap-3 p-3 bg-muted/30 rounded-lg ${isRTL ? 'flex-row-reverse' : ''}`}>
                    <div className="w-2 h-2 bg-success rounded-full"></div>
                    <div className={`flex-1 ${isRTL ? 'text-end' : 'text-start'}`}>
                      <p className="text-sm font-medium">{isRTL ? 'تم استلام طلب جديد' : 'New order received'}</p>
                      <p className="text-xs text-muted-foreground">
                        {isRTL ? 'طلب #1234 - 299 ج.م' : 'Order #1234 - EGP 299'}
                      </p>
                    </div>
                    <span className="text-xs text-muted-foreground">{isRTL ? 'منذ دقيقتين' : '2 min ago'}</span>
                  </div>
                  <div className={`flex items-center gap-3 p-3 bg-muted/30 rounded-lg ${isRTL ? 'flex-row-reverse' : ''}`}>
                    <div className="w-2 h-2 bg-accent rounded-full"></div>
                    <div className={`flex-1 ${isRTL ? 'text-end' : 'text-start'}`}>
                      <p className="text-sm font-medium">{isRTL ? 'تم نشر الموقع' : 'Website published'}</p>
                      <p className="text-xs text-muted-foreground">
                        {isRTL ? `${settings.storeName} أصبح مباشراً الآن` : `${settings.storeName} is now live`}
                      </p>
                    </div>
                    <span className="text-xs text-muted-foreground">{isRTL ? 'منذ ساعة' : '1 hour ago'}</span>
                  </div>
                  <div className={`flex items-center gap-3 p-3 bg-muted/30 rounded-lg ${isRTL ? 'flex-row-reverse' : ''}`}>
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <div className={`flex-1 ${isRTL ? 'text-end' : 'text-start'}`}>
                      <p className="text-sm font-medium">{isRTL ? 'عميل جديد مسجل' : 'New customer registered'}</p>
                      <p className="text-xs text-muted-foreground">
                        {isRTL ? 'فاطمة أحمد انضمت' : 'Fatima Ahmed joined'}
                      </p>
                    </div>
                    <span className="text-xs text-muted-foreground">{isRTL ? 'منذ 3 ساعات' : '3 hours ago'}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Websites */}
            <Card>
              <CardHeader>
                <div className={`flex justify-between items-center ${isRTL ? 'flex-row-reverse' : ''}`}>
                  <h2 className="text-xl font-semibold text-foreground">
                    {isRTL ? 'موقعي' : 'My Website'}
                  </h2>
                  <Button asChild variant="outline" size="sm">
                    <Link to="/dashboard/websites">
                      <Eye className={`w-4 h-4 ${isRTL ? 'ms-2' : 'me-2'}`} />
                      {isRTL ? 'إدارة' : 'Manage'}
                    </Link>
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {websites.length > 0 ? (
                    websites.map((website) => (
                      <div key={website.id} className={`flex items-center justify-between p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors ${isRTL ? 'flex-row-reverse' : ''}`}>
                        <div className={`flex items-center gap-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
                          <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center border border-accent/30">
                            <Globe className="w-6 h-6 text-accent" />
                          </div>
                          <div className={isRTL ? 'text-end' : 'text-start'}>
                            <h3 className="font-semibold text-foreground">{website.name}</h3>
                            <p className="text-sm text-muted-foreground" dir="ltr">
                              {website.subdomain ? `${website.subdomain}.khan.eg` : generateStoreUrl(website.name)}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {website.templateId || (isRTL ? 'مخصص' : 'Custom')} • {isRTL ? 'آخر تحديث' : 'Updated'} {getTimeAgo(website.updatedAt)}
                            </p>
                          </div>
                        </div>
                        
                        <div className={`flex items-center gap-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
                          <div className={isRTL ? 'text-start' : 'text-end'}>
                            <p className={`text-xs px-2 py-1 rounded-full ${
                              website.status === 'Published'
                                ? 'bg-success/10 text-success' 
                                : 'bg-muted text-muted-foreground'
                            }`}>
                              {website.status === 'Published' ? (isRTL ? 'منشور' : 'Published') : (isRTL ? 'مسودة' : 'Draft')}
                            </p>
                          </div>
                          
                          <div className={`flex gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
                            <Button asChild variant="ghost" size="sm">
                              <Link to="/dashboard/websites">
                                <Eye className="w-4 h-4" />
                              </Link>
                            </Button>
                            <Button asChild variant="ghost" size="sm">
                              <Link to="/dashboard/builder">
                                <Edit className="w-4 h-4" />
                              </Link>
                            </Button>
                            <Button asChild variant="ghost" size="sm">
                              <Link to="/dashboard/settings">
                                <Settings className="w-4 h-4" />
                              </Link>
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-12">
                      <Globe className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                      <h3 className="text-lg font-medium text-foreground mb-2">
                        {isRTL ? 'لا يوجد موقع بعد' : 'No website yet'}
                      </h3>
                      <p className="text-muted-foreground mb-4">
                        {isRTL ? 'أنشئ موقعك للبدء' : 'Create your website to get started'}
                      </p>
                      <Button asChild className="bg-accent hover:bg-accent/90 text-primary font-medium">
                        <Link to="/dashboard/templates">
                          <Plus className="w-5 h-5 me-2" />
                          {isRTL ? 'إنشاء موقع' : 'Create Website'}
                        </Link>
                      </Button>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
};

export default Dashboard;