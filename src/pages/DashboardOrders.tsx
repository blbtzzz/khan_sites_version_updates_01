import { useState } from 'react';
import { SidebarProvider } from '@/components/ui/sidebar';
import { AppSidebar } from '@/components/AppSidebar';
import { DashboardHeader } from '@/components/DashboardHeader';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Search, Filter, Eye, ShoppingCart, Clock, CheckCircle, MoreHorizontal, Truck, Download, Printer } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useToast } from '@/hooks/use-toast';
import { useLanguage } from '@/contexts/LanguageContext';

type Order = {
  id: string;
  customer: string;
  date: string;
  total: number;
  status: string;
  items: number;
  email?: string;
  phone?: string;
  address?: string;
  products?: { name: string; quantity: number; price: number }[];
};

const DashboardOrders = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterOpen, setFilterOpen] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [viewOrderDialogOpen, setViewOrderDialogOpen] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const { toast } = useToast();
  const { isRTL } = useLanguage();

  const [orders, setOrders] = useState<Order[]>([
    { 
      id: '#ORD-001', 
      customer: isRTL ? 'أحمد محمد' : 'Ahmed Mohamed', 
      date: '2024-01-15', 
      total: 450.00, 
      status: 'Completed', 
      items: 3,
      email: 'ahmed@email.com',
      phone: '+20 100 123 4567',
      address: isRTL ? '١٢٣ ميدان التحرير، القاهرة، مصر' : '123 Tahrir Square, Cairo, Egypt',
      products: [
        { name: isRTL ? 'برتقال مصري طازج' : 'Fresh Egyptian Oranges', quantity: 2, price: 50.00 },
        { name: isRTL ? 'أرز بسمتي ٥ كجم' : 'Basmati Rice 5kg', quantity: 1, price: 120.00 },
        { name: isRTL ? 'طحينة ٥٠٠ جم' : 'Tahini Paste 500g', quantity: 5, price: 56.00 },
      ]
    },
    { 
      id: '#ORD-002', 
      customer: isRTL ? 'سارة أحمد' : 'Sara Ahmed', 
      date: '2024-01-15', 
      total: 230.00, 
      status: 'Pending', 
      items: 2,
      email: 'sara@email.com',
      phone: '+20 100 987 6543',
      address: isRTL ? '٤٥٦ الزمالك، القاهرة، مصر' : '456 Zamalek, Cairo, Egypt',
      products: [
        { name: isRTL ? 'تي شيرت قطن مصري' : 'Egyptian Cotton T-Shirt', quantity: 1, price: 150.00 },
        { name: isRTL ? 'برتقال مصري طازج' : 'Fresh Egyptian Oranges', quantity: 4, price: 20.00 },
      ]
    },
    { 
      id: '#ORD-003', 
      customer: isRTL ? 'محمد علي' : 'Mohamed Ali', 
      date: '2024-01-14', 
      total: 890.00, 
      status: 'Shipped', 
      items: 5,
      email: 'mali@email.com',
      phone: '+20 101 234 5678',
      address: isRTL ? '٧٨٩ المعادي، القاهرة، مصر' : '789 Maadi, Cairo, Egypt',
      products: [
        { name: isRTL ? 'أرز بسمتي ٥ كجم' : 'Basmati Rice 5kg', quantity: 5, price: 120.00 },
        { name: isRTL ? 'طحينة ٥٠٠ جم' : 'Tahini Paste 500g', quantity: 5, price: 45.00 },
        { name: isRTL ? 'برتقال مصري طازج' : 'Fresh Egyptian Oranges', quantity: 3, price: 25.00 },
      ]
    },
    { 
      id: '#ORD-004', 
      customer: isRTL ? 'فاطمة حسن' : 'Fatma Hassan', 
      date: '2024-01-14', 
      total: 120.00, 
      status: 'Pending', 
      items: 1,
      email: 'fatma@email.com',
      phone: '+20 102 345 6789',
      address: isRTL ? '٣٢١ مصر الجديدة، القاهرة، مصر' : '321 Heliopolis, Cairo, Egypt',
      products: [
        { name: isRTL ? 'أرز بسمتي ٥ كجم' : 'Basmati Rice 5kg', quantity: 1, price: 120.00 },
      ]
    },
    { 
      id: '#ORD-005', 
      customer: isRTL ? 'عمر يوسف' : 'Omar Youssef', 
      date: '2024-01-13', 
      total: 670.00, 
      status: 'Completed', 
      items: 4,
      email: 'omar@email.com',
      phone: '+20 103 456 7890',
      address: isRTL ? '٦٥٤ القاهرة الجديدة، مصر' : '654 New Cairo, Egypt',
      products: [
        { name: isRTL ? 'تي شيرت قطن مصري' : 'Egyptian Cotton T-Shirt', quantity: 3, price: 150.00 },
        { name: isRTL ? 'طحينة ٥٠٠ جم' : 'Tahini Paste 500g', quantity: 4, price: 45.00 },
      ]
    },
  ]);

  const getStatusText = (status: string) => {
    const statusMap: Record<string, { en: string; ar: string }> = {
      'Completed': { en: 'Completed', ar: 'مكتمل' },
      'Shipped': { en: 'Shipped', ar: 'تم الشحن' },
      'Pending': { en: 'Pending', ar: 'معلق' },
    };
    return isRTL ? statusMap[status]?.ar || status : statusMap[status]?.en || status;
  };

  const handleViewOrder = (order: Order) => {
    setSelectedOrder(order);
    setViewOrderDialogOpen(true);
  };

  const handleUpdateStatus = (orderId: string, newStatus: string) => {
    setOrders(prev => prev.map(order => 
      order.id === orderId ? { ...order, status: newStatus } : order
    ));
    toast({
      title: isRTL ? "تم تحديث الحالة" : "Status Updated",
      description: isRTL 
        ? `تم تغيير حالة الطلب ${orderId} إلى ${getStatusText(newStatus)}`
        : `Order ${orderId} status changed to ${newStatus}`,
    });
  };


  const handleDownloadOrder = (order: Order) => {
    const orderContent = `
===============================================
              ${isRTL ? 'إيصال التوصيل' : 'DELIVERY SLIP'}
===============================================

${isRTL ? 'رقم الطلب' : 'Order ID'}: ${order.id}
${isRTL ? 'التاريخ' : 'Date'}: ${order.date}
${isRTL ? 'الحالة' : 'Status'}: ${getStatusText(order.status)}

-----------------------------------------------
${isRTL ? 'بيانات العميل' : 'CUSTOMER DETAILS'}
-----------------------------------------------
${isRTL ? 'الاسم' : 'Name'}: ${order.customer}
${isRTL ? 'البريد الإلكتروني' : 'Email'}: ${order.email || 'N/A'}
${isRTL ? 'الهاتف' : 'Phone'}: ${order.phone || 'N/A'}
${isRTL ? 'العنوان' : 'Address'}: ${order.address || 'N/A'}

-----------------------------------------------
${isRTL ? 'المنتجات' : 'ORDER ITEMS'}
-----------------------------------------------
${order.products?.map(p => `${p.name} x${p.quantity} - ${isRTL ? 'ج.م' : 'EGP'} ${(p.price * p.quantity).toFixed(2)}`).join('\n') || (isRTL ? 'لا توجد منتجات' : 'No items')}

-----------------------------------------------
${isRTL ? 'الإجمالي' : 'TOTAL'}: ${isRTL ? 'ج.م' : 'EGP'} ${order.total.toFixed(2)}
-----------------------------------------------

${isRTL ? 'شكراً لطلبك!' : 'Thank you for your order!'}
===============================================
    `.trim();

    const blob = new Blob([orderContent], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${order.id.replace('#', '')}-delivery-slip.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);

    toast({
      title: isRTL ? "تم تحميل الطلب" : "Order Downloaded",
      description: isRTL 
        ? `تم تحميل إيصال التوصيل للطلب ${order.id}`
        : `Delivery slip for ${order.id} has been downloaded`,
    });
  };

  const handlePrintOrder = (order: Order) => {
    const printContent = `
      <html>
        <head>
          <title>${isRTL ? 'طلب' : 'Order'} ${order.id} - ${isRTL ? 'إيصال التوصيل' : 'Delivery Slip'}</title>
          <style>
            body { font-family: Arial, sans-serif; padding: 20px; max-width: 600px; margin: 0 auto; direction: ${isRTL ? 'rtl' : 'ltr'}; }
            h1 { text-align: center; border-bottom: 2px solid #000; padding-bottom: 10px; }
            .section { margin: 20px 0; }
            .section-title { font-weight: bold; margin-bottom: 10px; background: #f0f0f0; padding: 5px; }
            .row { display: flex; justify-content: space-between; padding: 5px 0; border-bottom: 1px solid #eee; }
            .total { font-size: 1.2em; font-weight: bold; margin-top: 20px; text-align: ${isRTL ? 'left' : 'right'}; }
            @media print { body { padding: 0; } }
          </style>
        </head>
        <body>
          <h1>${isRTL ? 'إيصال التوصيل' : 'DELIVERY SLIP'}</h1>
          <div class="section">
            <div class="row"><span>${isRTL ? 'رقم الطلب:' : 'Order ID:'}</span><span>${order.id}</span></div>
            <div class="row"><span>${isRTL ? 'التاريخ:' : 'Date:'}</span><span>${order.date}</span></div>
            <div class="row"><span>${isRTL ? 'الحالة:' : 'Status:'}</span><span>${getStatusText(order.status)}</span></div>
          </div>
          <div class="section">
            <div class="section-title">${isRTL ? 'بيانات العميل' : 'Customer Details'}</div>
            <div class="row"><span>${isRTL ? 'الاسم:' : 'Name:'}</span><span>${order.customer}</span></div>
            <div class="row"><span>${isRTL ? 'البريد الإلكتروني:' : 'Email:'}</span><span>${order.email || 'N/A'}</span></div>
            <div class="row"><span>${isRTL ? 'الهاتف:' : 'Phone:'}</span><span>${order.phone || 'N/A'}</span></div>
            <div class="row"><span>${isRTL ? 'العنوان:' : 'Address:'}</span><span>${order.address || 'N/A'}</span></div>
          </div>
          <div class="section">
            <div class="section-title">${isRTL ? 'المنتجات' : 'Order Items'}</div>
            ${order.products?.map(p => `
              <div class="row">
                <span>${p.name} x${p.quantity}</span>
                <span>${isRTL ? 'ج.م' : 'EGP'} ${(p.price * p.quantity).toFixed(2)}</span>
              </div>
            `).join('') || `<div>${isRTL ? 'لا توجد منتجات' : 'No items'}</div>`}
          </div>
          <div class="total">${isRTL ? 'الإجمالي:' : 'TOTAL:'} ${isRTL ? 'ج.م' : 'EGP'} ${order.total.toFixed(2)}</div>
        </body>
      </html>
    `;

    const printWindow = window.open('', '_blank');
    if (printWindow) {
      printWindow.document.write(printContent);
      printWindow.document.close();
      printWindow.print();
    }

    toast({
      title: isRTL ? "تم فتح نافذة الطباعة" : "Print Dialog Opened",
      description: isRTL 
        ? `جاري طباعة إيصال التوصيل للطلب ${order.id}`
        : `Printing delivery slip for ${order.id}`,
    });
  };

  const handleFilter = () => {
    setFilterOpen(!filterOpen);
  };

  const statuses = ['all', 'Pending', 'Shipped', 'Completed'];

  const stats = [
    { label: isRTL ? 'إجمالي الطلبات' : 'Total Orders', value: '156', icon: ShoppingCart, change: '+12%' },
    { label: isRTL ? 'معلق' : 'Pending', value: '12', icon: Clock, change: '-3' },
    { label: isRTL ? 'تم الشحن' : 'Shipped', value: '23', icon: Truck, change: '+5' },
    { label: isRTL ? 'مكتمل' : 'Completed', value: '121', icon: CheckCircle, change: '+15' },
    { label: isRTL ? 'متوسط وقت التوصيل' : 'Avg. Delivery Time', value: isRTL ? '٢.٣ يوم' : '2.3 days', icon: Clock, change: '-0.5' },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Completed': return 'bg-success/10 text-success';
      case 'Shipped': return 'bg-secondary/10 text-secondary-foreground';
      case 'Pending': return 'bg-accent/10 text-accent';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const filteredOrders = orders.filter(order => {
    const matchesSearch = order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.customer.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = selectedStatus === 'all' || order.status === selectedStatus;
    return matchesSearch && matchesStatus;
  });

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-background">
        <AppSidebar />
        <div className="flex-1">
          <DashboardHeader />
          
          <main className="p-6">
            <div className="mb-8">
              <h1 className="text-2xl font-bold text-foreground mb-2">
                {isRTL ? 'الطلبات' : 'Orders'}
              </h1>
              <p className="text-muted-foreground">
                {isRTL ? 'تتبع وإدارة طلبات العملاء' : 'Track and manage customer orders'}
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 mb-8">
              {stats.map((stat, index) => (
                <Card key={index}>
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-accent/15 rounded-lg flex items-center justify-center border border-accent/30">
                        <stat.icon className="w-5 h-5 text-accent" />
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">{stat.label}</p>
                        <p className="text-xl font-bold text-foreground">{stat.value}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Orders Table */}
            <Card>
              <CardHeader>
                <div className="flex flex-col sm:flex-row gap-4 justify-between">
                  <CardTitle>{isRTL ? 'الطلبات الأخيرة' : 'Recent Orders'}</CardTitle>
                  <div className="flex gap-2">
                    <div className="relative">
                      <Search className={`absolute ${isRTL ? 'right-3' : 'left-3'} top-1/2 transform -translate-y-1/2 text-muted-foreground`} size={16} />
                      <Input
                        placeholder={isRTL ? 'بحث في الطلبات...' : 'Search orders...'}
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className={`${isRTL ? 'pr-10' : 'pl-10'} w-64`}
                      />
                    </div>
                    <Button variant="outline" size="sm" onClick={handleFilter}>
                      <Filter size={16} className="me-2" />
                      {isRTL ? 'تصفية' : 'Filter'}
                    </Button>
                  </div>
                </div>
                {filterOpen && (
                  <div className="flex gap-2 flex-wrap mt-4">
                    {statuses.map((status) => (
                      <Button
                        key={status}
                        variant={selectedStatus === status ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => setSelectedStatus(status)}
                      >
                        {status === 'all' 
                          ? (isRTL ? 'جميع الطلبات' : 'All Orders') 
                          : getStatusText(status)}
                      </Button>
                    ))}
                  </div>
                )}
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>{isRTL ? 'رقم الطلب' : 'Order ID'}</TableHead>
                      <TableHead>{isRTL ? 'العميل' : 'Customer'}</TableHead>
                      <TableHead>{isRTL ? 'التاريخ' : 'Date'}</TableHead>
                      <TableHead>{isRTL ? 'المنتجات' : 'Items'}</TableHead>
                      <TableHead>{isRTL ? 'الإجمالي' : 'Total'}</TableHead>
                      <TableHead>{isRTL ? 'الحالة' : 'Status'}</TableHead>
                      <TableHead className={isRTL ? 'text-left' : 'text-right'}>{isRTL ? 'الإجراءات' : 'Actions'}</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredOrders.map((order) => (
                      <TableRow key={order.id}>
                        <TableCell className="font-medium">{order.id}</TableCell>
                        <TableCell>{order.customer}</TableCell>
                        <TableCell>{order.date}</TableCell>
                        <TableCell>{order.items}</TableCell>
                        <TableCell>{isRTL ? 'ج.م' : 'EGP'} {order.total.toFixed(2)}</TableCell>
                        <TableCell>
                          <Badge className={`${getStatusColor(order.status)} border-0`}>
                            {getStatusText(order.status)}
                          </Badge>
                        </TableCell>
                        <TableCell className={isRTL ? 'text-left' : 'text-right'}>
                          <div className={`flex gap-1 ${isRTL ? 'justify-start' : 'justify-end'}`}>
                            <Button variant="ghost" size="sm" onClick={() => handleViewOrder(order)}>
                              <Eye size={16} />
                            </Button>
                            <Button variant="ghost" size="sm" onClick={() => handleDownloadOrder(order)}>
                              <Download size={16} />
                            </Button>
                            <Button variant="ghost" size="sm" onClick={() => handlePrintOrder(order)}>
                              <Printer size={16} />
                            </Button>
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="sm">
                                  <MoreHorizontal size={16} />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end">
                                <DropdownMenuItem onClick={() => handleUpdateStatus(order.id, 'Processing')}>
                                  <Clock className="w-4 h-4 me-2" />
                                  {isRTL ? 'تحديد كقيد المعالجة' : 'Mark Processing'}
                                </DropdownMenuItem>
                                <DropdownMenuItem onClick={() => handleUpdateStatus(order.id, 'Shipped')}>
                                  <Truck className="w-4 h-4 me-2" />
                                  {isRTL ? 'تحديد كتم الشحن' : 'Mark Shipped'}
                                </DropdownMenuItem>
                                <DropdownMenuItem onClick={() => handleUpdateStatus(order.id, 'Completed')}>
                                  <CheckCircle className="w-4 h-4 me-2" />
                                  {isRTL ? 'تحديد كمكتمل' : 'Mark Completed'}
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </main>
        </div>
      </div>

      {/* View Order Dialog */}
      <Dialog open={viewOrderDialogOpen} onOpenChange={setViewOrderDialogOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle className="flex items-center justify-between">
              <span>{isRTL ? 'طلب' : 'Order'} {selectedOrder?.id}</span>
              {selectedOrder && (
                <Badge className={`${getStatusColor(selectedOrder.status)} border-0`}>
                  {getStatusText(selectedOrder.status)}
                </Badge>
              )}
            </DialogTitle>
          </DialogHeader>
          {selectedOrder && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">{isRTL ? 'التاريخ' : 'Date'}</p>
                  <p className="font-medium text-foreground">{selectedOrder.date}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">{isRTL ? 'الإجمالي' : 'Total'}</p>
                  <p className="font-medium text-foreground">{isRTL ? 'ج.م' : 'EGP'} {selectedOrder.total.toFixed(2)}</p>
                </div>
              </div>
              
              <div>
                <p className="text-sm text-muted-foreground mb-2">{isRTL ? 'بيانات العميل' : 'Customer Details'}</p>
                <div className="bg-muted/50 rounded-lg p-3 space-y-1">
                  <p className="font-medium text-foreground">{selectedOrder.customer}</p>
                  <p className="text-sm text-muted-foreground">{selectedOrder.email}</p>
                  <p className="text-sm text-muted-foreground">{selectedOrder.phone}</p>
                  <p className="text-sm text-muted-foreground">{selectedOrder.address}</p>
                </div>
              </div>

              <div>
                <p className="text-sm text-muted-foreground mb-2">{isRTL ? 'المنتجات' : 'Products'}</p>
                <div className="space-y-2">
                  {selectedOrder.products?.map((product, index) => (
                    <div key={index} className="flex justify-between items-center bg-muted/50 rounded-lg p-3">
                      <div>
                        <p className="font-medium text-foreground">{product.name}</p>
                        <p className="text-sm text-muted-foreground">{isRTL ? 'الكمية' : 'Qty'}: {product.quantity}</p>
                      </div>
                      <p className="font-medium text-foreground">{isRTL ? 'ج.م' : 'EGP'} {(product.price * product.quantity).toFixed(2)}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex gap-2 pt-4">
                <Button className="flex-1" onClick={() => handleDownloadOrder(selectedOrder)}>
                  <Download className="w-4 h-4 me-2" />
                  {isRTL ? 'تحميل' : 'Download'}
                </Button>
                <Button variant="outline" className="flex-1" onClick={() => handlePrintOrder(selectedOrder)}>
                  <Printer className="w-4 h-4 me-2" />
                  {isRTL ? 'طباعة' : 'Print'}
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </SidebarProvider>
  );
};

export default DashboardOrders;