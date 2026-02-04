import { useState } from 'react';
import { SidebarProvider } from '@/components/ui/sidebar';
import { AppSidebar } from '@/components/AppSidebar';
import { DashboardHeader } from '@/components/DashboardHeader';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { TrendingUp, Users, Eye, ShoppingCart, ArrowUpRight, ArrowDownRight, Calendar, DollarSign, AlertTriangle, Target } from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  FunnelChart,
  Funnel,
  LabelList,
  Cell,
} from 'recharts';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Calendar as CalendarComponent } from '@/components/ui/calendar';
import { format } from 'date-fns';
import { useToast } from '@/hooks/use-toast';
import { useLanguage } from '@/contexts/LanguageContext';

const DashboardAnalytics = () => {
  const [selectedRange, setSelectedRange] = useState('7days');
  const [dateRange, setDateRange] = useState<{ from: Date | undefined; to: Date | undefined }>({
    from: undefined,
    to: undefined,
  });
  const [calendarOpen, setCalendarOpen] = useState(false);
  const { toast } = useToast();
  const { isRTL } = useLanguage();

  // Revenue Over Time Data (7 days)
  const revenueOvertime7Days = [
    { name: isRTL ? 'الإثنين' : 'Mon', revenue: 4000, orders: 24 },
    { name: isRTL ? 'الثلاثاء' : 'Tue', revenue: 3000, orders: 18 },
    { name: isRTL ? 'الأربعاء' : 'Wed', revenue: 5000, orders: 32 },
    { name: isRTL ? 'الخميس' : 'Thu', revenue: 2780, orders: 16 },
    { name: isRTL ? 'الجمعة' : 'Fri', revenue: 6890, orders: 45 },
    { name: isRTL ? 'السبت' : 'Sat', revenue: 8390, orders: 52 },
    { name: isRTL ? 'الأحد' : 'Sun', revenue: 4490, orders: 28 },
  ];

  // Revenue Over Time Data (30 days)
  const revenueOvertime30Days = [
    { name: isRTL ? 'الأسبوع ١' : 'Week 1', revenue: 28000, orders: 168 },
    { name: isRTL ? 'الأسبوع ٢' : 'Week 2', revenue: 32500, orders: 195 },
    { name: isRTL ? 'الأسبوع ٣' : 'Week 3', revenue: 41200, orders: 247 },
    { name: isRTL ? 'الأسبوع ٤' : 'Week 4', revenue: 38750, orders: 232 },
  ];

  // Conversion Rate Over Time Data
  const conversionData7Days = [
    { name: isRTL ? 'الإثنين' : 'Mon', rate: 2.8 },
    { name: isRTL ? 'الثلاثاء' : 'Tue', rate: 3.2 },
    { name: isRTL ? 'الأربعاء' : 'Wed', rate: 3.5 },
    { name: isRTL ? 'الخميس' : 'Thu', rate: 2.9 },
    { name: isRTL ? 'الجمعة' : 'Fri', rate: 4.1 },
    { name: isRTL ? 'السبت' : 'Sat', rate: 4.8 },
    { name: isRTL ? 'الأحد' : 'Sun', rate: 3.6 },
  ];

  const conversionData30Days = [
    { name: isRTL ? 'الأسبوع ١' : 'Week 1', rate: 3.1 },
    { name: isRTL ? 'الأسبوع ٢' : 'Week 2', rate: 3.4 },
    { name: isRTL ? 'الأسبوع ٣' : 'Week 3', rate: 4.2 },
    { name: isRTL ? 'الأسبوع ٤' : 'Week 4', rate: 3.8 },
  ];

  const stats7Days = [
    { label: isRTL ? 'إجمالي الإيرادات' : 'Total Revenue', value: isRTL ? 'ج.م ٣٤,٥٥٠' : 'EGP 34,550', change: '+20.1%', positive: true, icon: DollarSign },
    { label: isRTL ? 'مشاهدات الصفحة' : 'Page Views', value: '9,960', change: '+15.3%', positive: true, icon: Eye },
    { label: isRTL ? 'الزوار' : 'Visitors', value: '3,320', change: '+8.2%', positive: true, icon: Users },
    { label: isRTL ? 'معدل التحويل' : 'Conversion Rate', value: '3.2%', change: '-0.4%', positive: false, icon: ShoppingCart },
  ];

  const stats30Days = [
    { label: isRTL ? 'إجمالي الإيرادات' : 'Total Revenue', value: isRTL ? 'ج.م ١٤٠,٤٥٠' : 'EGP 140,450', change: '+32.5%', positive: true, icon: DollarSign },
    { label: isRTL ? 'مشاهدات الصفحة' : 'Page Views', value: '38,250', change: '+22.1%', positive: true, icon: Eye },
    { label: isRTL ? 'الزوار' : 'Visitors', value: '12,750', change: '+18.4%', positive: true, icon: Users },
    { label: isRTL ? 'معدل التحويل' : 'Conversion Rate', value: '3.8%', change: '+0.6%', positive: true, icon: ShoppingCart },
  ];

  // Top 5 Selling Products for Bar Chart (sorted by revenue)
  const topSellingProducts7Days = [
    { name: isRTL ? 'برتقال' : 'Oranges', revenue: 4680, sales: 156 },
    { name: isRTL ? 'أرز' : 'Rice', revenue: 3560, sales: 89 },
    { name: isRTL ? 'تي شيرت' : 'T-Shirt', revenue: 2680, sales: 67 },
    { name: isRTL ? 'طحينة' : 'Tahini', revenue: 1800, sales: 45 },
    { name: isRTL ? 'عسل' : 'Honey', revenue: 1520, sales: 38 },
  ];

  const topSellingProducts30Days = [
    { name: isRTL ? 'برتقال' : 'Oranges', revenue: 18720, sales: 624 },
    { name: isRTL ? 'أرز' : 'Rice', revenue: 14240, sales: 356 },
    { name: isRTL ? 'تي شيرت' : 'T-Shirt', revenue: 10720, sales: 268 },
    { name: isRTL ? 'طحينة' : 'Tahini', revenue: 7200, sales: 180 },
    { name: isRTL ? 'عسل' : 'Honey', revenue: 5680, sales: 142 },
  ];

  // Loyal Customers (top 5 by number of orders)
  const loyalCustomers7Days = [
    { name: isRTL ? 'أحمد محمد' : 'Ahmed Mohamed', orders: 12, totalSpent: 2450 },
    { name: isRTL ? 'سارة أحمد' : 'Sara Ahmed', orders: 9, totalSpent: 1890 },
    { name: isRTL ? 'محمد علي' : 'Mohamed Ali', orders: 8, totalSpent: 1650 },
    { name: isRTL ? 'فاطمة حسن' : 'Fatma Hassan', orders: 7, totalSpent: 1420 },
    { name: isRTL ? 'عمر يوسف' : 'Omar Youssef', orders: 6, totalSpent: 1280 },
  ];

  const loyalCustomers30Days = [
    { name: isRTL ? 'أحمد محمد' : 'Ahmed Mohamed', orders: 28, totalSpent: 6850 },
    { name: isRTL ? 'سارة أحمد' : 'Sara Ahmed', orders: 22, totalSpent: 5340 },
    { name: isRTL ? 'محمد علي' : 'Mohamed Ali', orders: 19, totalSpent: 4520 },
    { name: isRTL ? 'فاطمة حسن' : 'Fatma Hassan', orders: 16, totalSpent: 3890 },
    { name: isRTL ? 'عمر يوسف' : 'Omar Youssef', orders: 14, totalSpent: 3240 },
  ];

  // Products Needing Attention
  const productsNeedingAttention7Days = [
    { name: isRTL ? 'زيت زيتون ١ لتر' : 'Olive Oil 1L', unitsSold: 2, revenue: 180 },
    { name: isRTL ? 'شاي أخضر ٢٥٠ جم' : 'Green Tea 250g', unitsSold: 3, revenue: 135 },
    { name: isRTL ? 'قهوة عربية ٢٠٠ جم' : 'Arabic Coffee 200g', unitsSold: 4, revenue: 200 },
    { name: isRTL ? 'سكر ٢ كجم' : 'Sugar 2kg', unitsSold: 5, revenue: 125 },
    { name: isRTL ? 'ملح بحري ٥٠٠ جم' : 'Sea Salt 500g', unitsSold: 6, revenue: 90 },
  ];

  const productsNeedingAttention30Days = [
    { name: isRTL ? 'زيت زيتون ١ لتر' : 'Olive Oil 1L', unitsSold: 8, revenue: 720 },
    { name: isRTL ? 'شاي أخضر ٢٥٠ جم' : 'Green Tea 250g', unitsSold: 12, revenue: 540 },
    { name: isRTL ? 'قهوة عربية ٢٠٠ جم' : 'Arabic Coffee 200g', unitsSold: 15, revenue: 750 },
    { name: isRTL ? 'سكر ٢ كجم' : 'Sugar 2kg', unitsSold: 18, revenue: 450 },
    { name: isRTL ? 'ملح بحري ٥٠٠ جم' : 'Sea Salt 500g', unitsSold: 22, revenue: 330 },
  ];

  // Popular But Not Selling (high views, low sales)
  const popularNotSelling7Days = [
    { name: isRTL ? 'ساعة ذكية فاخرة' : 'Luxury Smart Watch', views: 1245, sales: 2 },
    { name: isRTL ? 'سماعات لاسلكية' : 'Wireless Headphones', views: 987, sales: 3 },
    { name: isRTL ? 'حقيبة جلد طبيعي' : 'Genuine Leather Bag', views: 856, sales: 1 },
    { name: isRTL ? 'نظارات شمسية' : 'Sunglasses', views: 743, sales: 4 },
    { name: isRTL ? 'عطر فاخر' : 'Luxury Perfume', views: 698, sales: 2 },
  ];

  const popularNotSelling30Days = [
    { name: isRTL ? 'ساعة ذكية فاخرة' : 'Luxury Smart Watch', views: 4980, sales: 8 },
    { name: isRTL ? 'سماعات لاسلكية' : 'Wireless Headphones', views: 3948, sales: 12 },
    { name: isRTL ? 'حقيبة جلد طبيعي' : 'Genuine Leather Bag', views: 3424, sales: 5 },
    { name: isRTL ? 'نظارات شمسية' : 'Sunglasses', views: 2972, sales: 15 },
    { name: isRTL ? 'عطر فاخر' : 'Luxury Perfume', views: 2792, sales: 9 },
  ];

  // Purchase Funnel Data
  const funnelData7Days = [
    { name: isRTL ? 'زيارات الموقع' : 'Site Visits', value: 3320, fill: 'hsl(var(--primary))' },
    { name: isRTL ? 'مشاهدات المنتج' : 'Product Views', value: 1850, fill: 'hsl(var(--accent))' },
    { name: isRTL ? 'أضيف للسلة' : 'Added to Cart', value: 520, fill: 'hsl(var(--secondary))' },
    { name: isRTL ? 'بدء الدفع' : 'Checkout Started', value: 280, fill: 'hsl(var(--warning))' },
    { name: isRTL ? 'اكتمال الشراء' : 'Purchase Complete', value: 106, fill: 'hsl(var(--success))' },
  ];

  const funnelData30Days = [
    { name: isRTL ? 'زيارات الموقع' : 'Site Visits', value: 12750, fill: 'hsl(var(--primary))' },
    { name: isRTL ? 'مشاهدات المنتج' : 'Product Views', value: 7650, fill: 'hsl(var(--accent))' },
    { name: isRTL ? 'أضيف للسلة' : 'Added to Cart', value: 2140, fill: 'hsl(var(--secondary))' },
    { name: isRTL ? 'بدء الدفع' : 'Checkout Started', value: 1180, fill: 'hsl(var(--warning))' },
    { name: isRTL ? 'اكتمال الشراء' : 'Purchase Complete', value: 485, fill: 'hsl(var(--success))' },
  ];

  // Get data based on selected range
  const revenueOvertime = selectedRange === '30days' ? revenueOvertime30Days : revenueOvertime7Days;
  const conversionData = selectedRange === '30days' ? conversionData30Days : conversionData7Days;
  const topSellingProducts = selectedRange === '30days' ? topSellingProducts30Days : topSellingProducts7Days;
  const loyalCustomers = selectedRange === '30days' ? loyalCustomers30Days : loyalCustomers7Days;
  const productsNeedingAttention = selectedRange === '30days' ? productsNeedingAttention30Days : productsNeedingAttention7Days;
  const popularNotSelling = selectedRange === '30days' ? popularNotSelling30Days : popularNotSelling7Days;
  const funnelData = selectedRange === '30days' ? funnelData30Days : funnelData7Days;
  const stats = selectedRange === '30days' ? stats30Days : stats7Days;

  const handleDateRange = (range: string, label: string) => {
    setSelectedRange(range);
    toast({
      title: isRTL ? "تم تحديث النطاق الزمني" : "Date Range Updated",
      description: isRTL ? `عرض التحليلات لـ ${label}` : `Showing analytics for ${label}`,
    });
  };

  const handleCustomRange = () => {
    setCalendarOpen(true);
  };

  const applyCustomRange = () => {
    if (dateRange.from && dateRange.to) {
      setSelectedRange('custom');
      setCalendarOpen(false);
      toast({
        title: isRTL ? "تم تطبيق النطاق المخصص" : "Custom Range Applied",
        description: isRTL 
          ? `عرض البيانات من ${format(dateRange.from, 'MMM dd')} إلى ${format(dateRange.to, 'MMM dd')}`
          : `Showing data from ${format(dateRange.from, 'MMM dd')} to ${format(dateRange.to, 'MMM dd')}`,
      });
    }
  };

  const CustomRevenueTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-card border border-border rounded-lg p-3 shadow-lg">
          <p className="font-medium text-foreground mb-1">{label}</p>
          <p className="text-sm text-primary">
            {isRTL ? 'الإيرادات' : 'Revenue'}: {isRTL ? 'ج.م' : 'EGP'} {payload[0].value.toLocaleString()}
          </p>
          <p className="text-sm text-muted-foreground">
            {isRTL ? 'الطلبات' : 'Orders'}: {payload[0].payload.orders}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-background">
        <AppSidebar />
        <div className="flex-1">
          <DashboardHeader />
          
          <main className="p-6">
            <div className="flex justify-between items-center mb-8">
              <div>
                <h1 className="text-2xl font-bold text-foreground mb-2">
                  {isRTL ? 'التحليلات' : 'Analytics'}
                </h1>
                <p className="text-muted-foreground">
                  {isRTL ? 'تتبع أداء متجرك' : 'Track your store performance'}
                </p>
              </div>
              <div className="flex gap-2">
                <Button 
                  variant={selectedRange === '7days' ? 'default' : 'outline'} 
                  size="sm"
                  onClick={() => handleDateRange('7days', isRTL ? 'آخر ٧ أيام' : 'Last 7 days')}
                >
                  {isRTL ? 'آخر ٧ أيام' : 'Last 7 days'}
                </Button>
                <Button 
                  variant={selectedRange === '30days' ? 'default' : 'outline'} 
                  size="sm"
                  onClick={() => handleDateRange('30days', isRTL ? 'آخر ٣٠ يوم' : 'Last 30 days')}
                >
                  {isRTL ? 'آخر ٣٠ يوم' : 'Last 30 days'}
                </Button>
                <Popover open={calendarOpen} onOpenChange={setCalendarOpen}>
                  <PopoverTrigger asChild>
                    <Button 
                      size="sm" 
                      variant={selectedRange === 'custom' ? 'default' : 'outline'}
                      className={selectedRange === 'custom' ? '' : 'border-accent/30 hover:bg-accent/10'}
                      onClick={handleCustomRange}
                    >
                      <Calendar className="w-4 h-4 me-2" />
                      {selectedRange === 'custom' && dateRange.from && dateRange.to
                        ? `${format(dateRange.from, 'MMM dd')} - ${format(dateRange.to, 'MMM dd')}`
                        : (isRTL ? 'مخصص' : 'Custom')}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-4" align="end">
                    <div className="space-y-4">
                      <CalendarComponent
                        mode="range"
                        selected={{ from: dateRange.from, to: dateRange.to }}
                        onSelect={(range) => setDateRange({ from: range?.from, to: range?.to })}
                        numberOfMonths={2}
                      />
                      <div className="flex gap-2 justify-end">
                        <Button variant="outline" size="sm" onClick={() => setCalendarOpen(false)}>
                          {isRTL ? 'إلغاء' : 'Cancel'}
                        </Button>
                        <Button size="sm" onClick={applyCustomRange} disabled={!dateRange.from || !dateRange.to}>
                          {isRTL ? 'تطبيق' : 'Apply'}
                        </Button>
                      </div>
                    </div>
                  </PopoverContent>
                </Popover>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              {stats.map((stat, index) => (
                <Card key={index}>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-2">
                      <stat.icon className="w-5 h-5 text-muted-foreground" />
                      <span className={`text-sm flex items-center gap-1 ${stat.positive ? 'text-success' : 'text-destructive'}`}>
                        {stat.positive ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                        {stat.change}
                      </span>
                    </div>
                    <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Row 1: Revenue Overtime + Top Selling Products */}
            <div className="grid lg:grid-cols-2 gap-6 mb-6">
              {/* 1. Revenue Overtime Line Chart */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="w-5 h-5" />
                    {isRTL ? 'الإيرادات عبر الزمن' : 'Revenue Overtime'}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={revenueOvertime}>
                        <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                        <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                        <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
                        <Tooltip content={<CustomRevenueTooltip />} />
                        <Line 
                          type="monotone" 
                          dataKey="revenue" 
                          stroke="hsl(var(--primary))" 
                          strokeWidth={2} 
                          dot={{ fill: 'hsl(var(--primary))', strokeWidth: 2 }} 
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>

              {/* 3. Top 5 Selling Products Bar Chart (by Revenue) */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <DollarSign className="w-5 h-5" />
                    {isRTL ? 'أفضل ٥ منتجات (حسب الإيرادات)' : 'Top 5 Products (by Revenue)'}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={topSellingProducts} layout="vertical">
                        <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                        <XAxis type="number" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                        <YAxis dataKey="name" type="category" stroke="hsl(var(--muted-foreground))" fontSize={12} width={80} />
                        <Tooltip 
                          contentStyle={{ 
                            backgroundColor: 'hsl(var(--card))', 
                            border: '1px solid hsl(var(--border))',
                            borderRadius: '8px'
                          }}
                          content={({ active, payload, label }) => {
                            if (active && payload && payload.length) {
                              const data = payload[0].payload;
                              return (
                                <div className="bg-card border border-border rounded-lg p-3 shadow-lg">
                                  <p className="font-medium text-foreground mb-1">{label}</p>
                                  <p className="text-sm text-primary">
                                    {isRTL ? 'الإيرادات' : 'Revenue'}: {isRTL ? 'ج.م' : 'EGP'} {data.revenue.toLocaleString()}
                                  </p>
                                  <p className="text-sm text-muted-foreground">
                                    {isRTL ? 'عدد المبيعات' : 'Sales'}: {data.sales}
                                  </p>
                                </div>
                              );
                            }
                            return null;
                          }}
                        />
                        <Bar dataKey="revenue" fill="hsl(var(--accent))" radius={[0, 4, 4, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Row 2: Loyal Customers + Products Needing Attention */}
            <div className="grid lg:grid-cols-2 gap-6 mb-6">
              {/* 2. Loyal Customers */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Users className="w-5 h-5" />
                    {isRTL ? 'العملاء المخلصين' : 'Loyal Customers'}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {loyalCustomers.map((customer, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                        <div className="flex items-center gap-3">
                          <span className="w-7 h-7 bg-primary rounded-full flex items-center justify-center text-xs text-primary-foreground font-bold">
                            {index + 1}
                          </span>
                          <span className="font-medium text-foreground">{customer.name}</span>
                        </div>
                        <div className={isRTL ? 'text-left' : 'text-right'}>
                          <p className="font-semibold text-foreground">{customer.orders} {isRTL ? 'طلب' : 'orders'}</p>
                          <p className="text-xs text-muted-foreground">{isRTL ? 'ج.م' : 'EGP'} {customer.totalSpent.toLocaleString()}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* 4. Products Needing Attention Table */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5 text-warning" />
                    {isRTL ? 'منتجات تحتاج اهتمام' : 'Products Needing Attention'}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>{isRTL ? 'المنتج' : 'Product'}</TableHead>
                        <TableHead className="text-center">{isRTL ? 'الوحدات المباعة' : 'Units Sold'}</TableHead>
                        <TableHead className={isRTL ? 'text-left' : 'text-right'}>{isRTL ? 'الإيرادات' : 'Revenue'}</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {productsNeedingAttention.map((product, index) => (
                        <TableRow key={index}>
                          <TableCell className="font-medium">{product.name}</TableCell>
                          <TableCell className="text-center">{product.unitsSold}</TableCell>
                          <TableCell className={isRTL ? 'text-left' : 'text-right'}>{isRTL ? 'ج.م' : 'EGP'} {product.revenue}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </div>

            {/* Row 3: Popular But Not Selling + Purchase Funnel */}
            <div className="grid lg:grid-cols-2 gap-6 mb-6">
              {/* 5. Popular But Not Selling */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Eye className="w-5 h-5" />
                    {isRTL ? 'شائعة لكن لا تُباع' : 'Popular But Not Selling'}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {popularNotSelling.map((product, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                        <div className="flex items-center gap-3">
                          <span className="w-7 h-7 bg-secondary rounded-full flex items-center justify-center text-xs text-secondary-foreground font-bold">
                            {index + 1}
                          </span>
                          <span className="font-medium text-foreground">{product.name}</span>
                        </div>
                        <div className={isRTL ? 'text-left' : 'text-right'}>
                          <p className="font-semibold text-foreground">{product.views.toLocaleString()} {isRTL ? 'مشاهدة' : 'views'}</p>
                          <p className="text-xs text-destructive">{product.sales} {isRTL ? 'مبيعات فقط' : 'sales only'}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* 6. Purchase Funnel */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Target className="w-5 h-5" />
                    {isRTL ? 'قمع الشراء' : 'Purchase Funnel'}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <FunnelChart>
                        <Tooltip 
                          contentStyle={{ 
                            backgroundColor: 'hsl(var(--card))', 
                            border: '1px solid hsl(var(--border))',
                            borderRadius: '8px'
                          }}
                          formatter={(value: number) => [value.toLocaleString(), '']}
                        />
                        <Funnel
                          dataKey="value"
                          data={funnelData}
                          isAnimationActive
                        >
                          <LabelList 
                            position="right" 
                            fill="hsl(var(--foreground))" 
                            stroke="none" 
                            dataKey="name" 
                            fontSize={11}
                          />
                          {funnelData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.fill} />
                          ))}
                        </Funnel>
                      </FunnelChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="mt-4 space-y-1">
                    {funnelData.slice(0, -1).map((item, index) => {
                      const dropoff = ((funnelData[index].value - funnelData[index + 1].value) / funnelData[index].value * 100).toFixed(1);
                      return (
                        <div key={index} className="flex justify-between text-xs text-muted-foreground">
                          <span>{item.name} → {funnelData[index + 1].name}</span>
                          <span className="text-destructive">-{dropoff}%</span>
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Row 4: Conversion Rate Over Time */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5" />
                  {isRTL ? 'معدل التحويل عبر الزمن' : 'Conversion Rate Overtime'}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={conversionData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                      <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                      <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} unit="%" />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: 'hsl(var(--card))', 
                          border: '1px solid hsl(var(--border))',
                          borderRadius: '8px'
                        }}
                        formatter={(value: number) => [`${value}%`, isRTL ? 'معدل التحويل' : 'Conversion Rate']}
                      />
                      <Line 
                        type="monotone" 
                        dataKey="rate" 
                        stroke="hsl(var(--success))" 
                        strokeWidth={2} 
                        dot={{ fill: 'hsl(var(--success))', strokeWidth: 2 }} 
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
};

export default DashboardAnalytics;
