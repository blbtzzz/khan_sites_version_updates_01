import { useState } from 'react';
import { SidebarProvider } from '@/components/ui/sidebar';
import { AppSidebar } from '@/components/AppSidebar';
import { DashboardHeader } from '@/components/DashboardHeader';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Search, Eye, Users, UserPlus, Mail, MoreHorizontal, UserX, ShoppingBag, DollarSign, Calendar } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { useToast } from '@/hooks/use-toast';
import { useLanguage } from '@/contexts/LanguageContext';

interface Customer {
  id: number;
  name: string;
  email: string;
  orders: number;
  spent: number;
  joined: string;
}

const DashboardCustomers = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  const [viewDialogOpen, setViewDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [customerToDelete, setCustomerToDelete] = useState<Customer | null>(null);
  const { toast } = useToast();
  const { isRTL } = useLanguage();

  const [customers, setCustomers] = useState<Customer[]>([
    { id: 1, name: isRTL ? 'أحمد محمد' : 'Ahmed Mohamed', email: 'ahmed@email.com', orders: 12, spent: 2450.00, joined: '2023-06-15' },
    { id: 2, name: isRTL ? 'سارة أحمد' : 'Sara Ahmed', email: 'sara@email.com', orders: 8, spent: 1230.00, joined: '2023-08-20' },
    { id: 3, name: isRTL ? 'محمد علي' : 'Mohamed Ali', email: 'mali@email.com', orders: 25, spent: 5890.00, joined: '2023-01-10' },
    { id: 4, name: isRTL ? 'فاطمة حسن' : 'Fatma Hassan', email: 'fatma@email.com', orders: 3, spent: 320.00, joined: '2024-01-05' },
    { id: 5, name: isRTL ? 'عمر يوسف' : 'Omar Youssef', email: 'omar@email.com', orders: 15, spent: 3670.00, joined: '2023-04-22' },
  ]);


  const handleViewCustomer = (customer: Customer) => {
    setSelectedCustomer(customer);
    setViewDialogOpen(true);
  };

  const handleEmailCustomer = (customerEmail: string) => {
    window.open(`mailto:${customerEmail}`, '_blank');
    toast({
      title: isRTL ? "تم فتح البريد الإلكتروني" : "Email Opened",
      description: isRTL 
        ? `جاري فتح عميل البريد لـ ${customerEmail}`
        : `Opening email client for ${customerEmail}`,
    });
  };


  const handleRemoveCustomer = (customer: Customer) => {
    setCustomerToDelete(customer);
    setDeleteDialogOpen(true);
  };

  const confirmRemoveCustomer = () => {
    if (customerToDelete) {
      setCustomers(prev => prev.filter(c => c.id !== customerToDelete.id));
      toast({
        title: isRTL ? "تمت إزالة العميل" : "Customer Removed",
        description: isRTL 
          ? `تم إزالة ${customerToDelete.name}`
          : `${customerToDelete.name} has been removed`,
        variant: "destructive"
      });
      setDeleteDialogOpen(false);
      setCustomerToDelete(null);
    }
  };


  // Calculate purchasers (customers with orders > 0)
  const purchasersCount = customers.filter(c => c.orders > 0).length;

  const stats = [
    { label: isRTL ? 'العملاء المسجلين' : 'Registered Customers', value: customers.length.toString(), icon: Users, change: '+15%' },
    { label: isRTL ? 'جديد هذا الشهر' : 'New This Month', value: '2', icon: UserPlus, change: '+22%' },
    { label: isRTL ? 'المشترين' : 'Purchasers', value: purchasersCount.toString(), icon: ShoppingBag, change: `${Math.round((purchasersCount / customers.length) * 100)}%` },
  ];


  const filteredCustomers = customers.filter(customer => {
    const matchesSearch = customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      customer.email.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSearch;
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
                {isRTL ? 'العملاء' : 'Customers'}
              </h1>
              <p className="text-muted-foreground">
                {isRTL ? 'إدارة علاقات العملاء' : 'Manage your customer relationships'}
              </p>
            </div>

            {/* Stats */}
            <div className="grid md:grid-cols-3 gap-4 mb-8">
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
                        <p className="text-xs text-success">
                          {stat.change} {isRTL ? 'من الشهر الماضي' : 'from last month'}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Customers Table */}
            <Card>
              <CardHeader>
                <div className="flex flex-col sm:flex-row gap-4 justify-between">
                  <CardTitle>{isRTL ? 'جميع العملاء' : 'All Customers'}</CardTitle>
                  <div className="flex gap-2">
                    <div className="relative">
                      <Search className={`absolute ${isRTL ? 'right-3' : 'left-3'} top-1/2 transform -translate-y-1/2 text-muted-foreground`} size={16} />
                      <Input
                        placeholder={isRTL ? 'بحث عن العملاء...' : 'Search customers...'}
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className={`${isRTL ? 'pr-10' : 'pl-10'} w-64`}
                      />
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>{isRTL ? 'العميل' : 'Customer'}</TableHead>
                      <TableHead>{isRTL ? 'البريد الإلكتروني' : 'Email'}</TableHead>
                      <TableHead>{isRTL ? 'الطلبات' : 'Orders'}</TableHead>
                      <TableHead>{isRTL ? 'إجمالي المشتريات' : 'Total Spent'}</TableHead>
                      <TableHead>{isRTL ? 'تاريخ الانضمام' : 'Joined'}</TableHead>
                      <TableHead className={isRTL ? 'text-left' : 'text-right'}>{isRTL ? 'الإجراءات' : 'Actions'}</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredCustomers.map((customer) => (
                      <TableRow key={customer.id}>
                        <TableCell>
                          <div className="flex items-center gap-3">
                            <Avatar className="w-8 h-8">
                              <AvatarFallback className="bg-primary text-accent text-xs">
                                {customer.name.split(' ').map(n => n[0]).join('')}
                              </AvatarFallback>
                            </Avatar>
                            <span className="font-medium">{customer.name}</span>
                          </div>
                        </TableCell>
                        <TableCell>{customer.email}</TableCell>
                        <TableCell>{customer.orders}</TableCell>
                        <TableCell>{isRTL ? 'ج.م' : 'EGP'} {customer.spent.toFixed(2)}</TableCell>
                        <TableCell>{customer.joined}</TableCell>
                        <TableCell className={isRTL ? 'text-left' : 'text-right'}>
                          <div className={`flex gap-1 ${isRTL ? 'justify-start' : 'justify-end'}`}>
                            <Button variant="ghost" size="sm" onClick={() => handleViewCustomer(customer)}>
                              <Eye size={16} />
                            </Button>
                            <Button variant="ghost" size="sm" onClick={() => handleEmailCustomer(customer.email)}>
                              <Mail size={16} />
                            </Button>
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="sm">
                                  <MoreHorizontal size={16} />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end">
                                <DropdownMenuItem onClick={() => handleRemoveCustomer(customer)} className="text-destructive">
                                  <UserX className="w-4 h-4 me-2" />
                                  {isRTL ? 'إزالة العميل' : 'Remove Customer'}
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

      {/* View Customer Dialog */}
      <Dialog open={viewDialogOpen} onOpenChange={setViewDialogOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>{isRTL ? 'تفاصيل العميل' : 'Customer Details'}</DialogTitle>
          </DialogHeader>
          {selectedCustomer && (
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <Avatar className="w-16 h-16">
                  <AvatarFallback className="bg-primary text-accent text-xl">
                    {selectedCustomer.name.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <h3 className="text-lg font-semibold">{selectedCustomer.name}</h3>
                  <p className="text-muted-foreground">{selectedCustomer.email}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <Card>
                  <CardContent className="p-4 flex items-center gap-3">
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                      <ShoppingBag className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">{isRTL ? 'إجمالي الطلبات' : 'Total Orders'}</p>
                      <p className="text-xl font-bold">{selectedCustomer.orders}</p>
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4 flex items-center gap-3">
                    <div className="w-10 h-10 bg-success/10 rounded-lg flex items-center justify-center">
                      <DollarSign className="w-5 h-5 text-success" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">{isRTL ? 'إجمالي المشتريات' : 'Total Spent'}</p>
                      <p className="text-xl font-bold">{isRTL ? 'ج.م' : 'EGP'} {selectedCustomer.spent.toFixed(2)}</p>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="flex items-center gap-2 text-muted-foreground">
                <Calendar className="w-4 h-4" />
                <span className="text-sm">
                  {isRTL ? `عميل منذ ${selectedCustomer.joined}` : `Customer since ${selectedCustomer.joined}`}
                </span>
              </div>

              <Button className="w-full" onClick={() => handleEmailCustomer(selectedCustomer.email)}>
                <Mail className="w-4 h-4 me-2" />
                {isRTL ? 'إرسال بريد' : 'Send Email'}
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{isRTL ? 'إزالة العميل' : 'Remove Customer'}</AlertDialogTitle>
            <AlertDialogDescription>
              {isRTL 
                ? `هل أنت متأكد من إزالة ${customerToDelete?.name}؟ لا يمكن التراجع عن هذا الإجراء.`
                : `Are you sure you want to remove ${customerToDelete?.name}? This action cannot be undone.`}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>{isRTL ? 'إلغاء' : 'Cancel'}</AlertDialogCancel>
            <AlertDialogAction onClick={confirmRemoveCustomer} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
              {isRTL ? 'إزالة' : 'Remove'}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </SidebarProvider>
  );
};

export default DashboardCustomers;