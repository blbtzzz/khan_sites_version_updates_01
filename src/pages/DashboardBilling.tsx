import { useState } from 'react';
import { SidebarProvider } from '@/components/ui/sidebar';
import { AppSidebar } from '@/components/AppSidebar';
import { DashboardHeader } from '@/components/DashboardHeader';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { CreditCard, Check, Download, Calendar, Star, ArrowRight, ArrowLeft, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useLanguage } from '@/contexts/LanguageContext';
import { useUserSettings, SubscriptionPlan } from '@/hooks/useUserSettings';
import { ContactSalesDialog } from '@/components/dashboard/ContactSalesDialog';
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

interface PlanData {
  id: SubscriptionPlan;
  name: string;
  price: string;
  numericPrice: number;
  period: string;
  description: string;
  features: string[];
  popular?: boolean;
  isEnterprise?: boolean;
}

const DashboardBilling = () => {
  const { toast } = useToast();
  const { isRTL } = useLanguage();
  const { settings, updateSettings, loading: settingsLoading } = useUserSettings();
  const [upgradeDialogOpen, setUpgradeDialogOpen] = useState(false);
  const [selectedUpgradePlan, setSelectedUpgradePlan] = useState<PlanData | null>(null);
  const [isUpgrading, setIsUpgrading] = useState(false);

  const plans: PlanData[] = [
    {
      id: 'free-trial',
      name: isRTL ? 'تجربة مجانية' : 'Free Trial',
      price: isRTL ? 'مجاني' : 'Free',
      numericPrice: 0,
      period: isRTL ? '١٤ يوم' : '14 days',
      description: isRTL ? 'جرب منصتنا مجاناً' : 'Try our platform for free',
      features: isRTL 
        ? ['موقع واحد', '٣ صفحات فقط', 'قوالب أساسية', 'شهادة SSL', 'دعم البريد الإلكتروني']
        : ['1 Website', '3 Pages Only', 'Basic Templates', 'SSL Certificate', 'Email Support'],
    },
    {
      id: 'starter',
      name: isRTL ? 'المبتدئ' : 'Starter',
      price: '99',
      numericPrice: 99,
      period: isRTL ? '/شهر' : '/month',
      description: isRTL ? 'مثالي للشركات الصغيرة' : 'Perfect for small businesses',
      features: isRTL 
        ? ['٣ مواقع', '١٠ صفحات لكل موقع', 'جميع القوالب', 'نطاق مخصص', 'دعم العربية', 'أدوات SEO', 'تحليلات أساسية']
        : ['3 Websites', '10 Pages per Website', 'All Templates', 'Custom Domain', 'Arabic Support', 'SEO Tools', 'Basic Analytics'],
    },
    {
      id: 'professional',
      name: isRTL ? 'احترافي' : 'Professional',
      price: '249',
      numericPrice: 249,
      period: isRTL ? '/شهر' : '/month',
      description: isRTL ? 'للشركات النامية' : 'For growing businesses',
      features: isRTL 
        ? ['١٠ مواقع', 'صفحات غير محدودة', 'قوالب مميزة', 'متجر إلكتروني كامل', 'تحليلات متقدمة', 'أدوات تسويق', 'دعم أولوية', 'كود مخصص']
        : ['10 Websites', 'Unlimited Pages', 'Premium Templates', 'Full E-commerce Store', 'Advanced Analytics', 'Marketing Tools', 'Priority Support', 'Custom Code'],
      popular: true,
    },
    {
      id: 'enterprise',
      name: isRTL ? 'مؤسسات' : 'Enterprise',
      price: isRTL ? 'مخصص' : 'Custom',
      numericPrice: 0,
      period: '',
      description: isRTL ? 'للشركات الكبيرة والوكالات' : 'For large businesses & agencies',
      features: isRTL 
        ? ['مواقع غير محدودة', 'العلامة البيضاء', 'مدير حساب مخصص', 'تطوير مخصص', 'ضمان SLA', 'أمان متقدم']
        : ['Unlimited Websites', 'White Label', 'Dedicated Account Manager', 'Custom Development', 'SLA Guarantee', 'Advanced Security'],
      isEnterprise: true,
    }
  ];

  const currentPlanData = plans.find(p => p.id === settings.subscriptionPlan) || plans[1];

  const handleUpgradeClick = (plan: PlanData) => {
    setSelectedUpgradePlan(plan);
    setUpgradeDialogOpen(true);
  };

  const handleConfirmUpgrade = async () => {
    if (!selectedUpgradePlan) return;

    setIsUpgrading(true);
    try {
      const result = await updateSettings({
        subscriptionPlan: selectedUpgradePlan.id,
        subscriptionStartDate: new Date().toISOString(),
        subscriptionEndDate: null,
      });

      if (result.success) {
        toast({
          title: isRTL ? "تم ترقية الباقة بنجاح!" : "Plan Upgraded Successfully!",
          description: isRTL 
            ? `تم ترقية اشتراكك إلى باقة ${selectedUpgradePlan.name}`
            : `Your subscription has been upgraded to ${selectedUpgradePlan.name} plan`,
        });
      } else {
        toast({
          title: isRTL ? "خطأ في الترقية" : "Upgrade Error",
          description: result.error || (isRTL ? "حدث خطأ أثناء الترقية" : "An error occurred during upgrade"),
          variant: "destructive",
        });
      }
    } catch (error) {
      toast({
        title: isRTL ? "خطأ" : "Error",
        description: isRTL ? "حدث خطأ غير متوقع" : "An unexpected error occurred",
        variant: "destructive",
      });
    } finally {
      setIsUpgrading(false);
      setUpgradeDialogOpen(false);
      setSelectedUpgradePlan(null);
    }
  };

  const handleDownloadInvoice = (invoice: { id: string; date: string; amount: number }) => {
    const invoiceContent = `
${isRTL ? 'فاتورة' : 'INVOICE'}
========================================
${isRTL ? 'رقم الفاتورة' : 'Invoice ID'}: ${invoice.id}
${isRTL ? 'التاريخ' : 'Date'}: ${invoice.date}
${isRTL ? 'المبلغ' : 'Amount'}: ${isRTL ? 'ج.م' : 'EGP'} ${invoice.amount}
${isRTL ? 'الحالة' : 'Status'}: ${isRTL ? 'مدفوع' : 'Paid'}

Khan Sites
123 Tahrir Square
Cairo, Egypt

${isRTL ? 'شكراً لتعاملك معنا!' : 'Thank you for your business!'}
========================================
    `.trim();

    const blob = new Blob([invoiceContent], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${invoice.id}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);

    toast({
      title: isRTL ? "تم تحميل الفاتورة" : "Invoice Downloaded",
      description: isRTL ? `تم تحميل ${invoice.id}` : `${invoice.id} has been downloaded`,
    });
  };

  const handleUpdatePayment = () => {
    toast({
      title: isRTL ? "تحديث طريقة الدفع" : "Update Payment Method",
      description: isRTL ? "نموذج تحديث طريقة الدفع قريباً" : "Payment method update form coming soon",
    });
  };

  const invoices = [
    { id: 'INV-001', date: '2024-01-01', amount: currentPlanData.numericPrice, status: isRTL ? 'مدفوع' : 'Paid' },
    { id: 'INV-002', date: '2023-12-01', amount: currentPlanData.numericPrice, status: isRTL ? 'مدفوع' : 'Paid' },
    { id: 'INV-003', date: '2023-11-01', amount: currentPlanData.numericPrice, status: isRTL ? 'مدفوع' : 'Paid' },
  ];

  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;

  const isPlanCurrent = (planId: SubscriptionPlan) => settings.subscriptionPlan === planId;

  const getButtonText = (plan: PlanData) => {
    if (isPlanCurrent(plan.id)) {
      return isRTL ? 'الباقة الحالية' : 'Current Plan';
    }
    if (plan.id === 'free-trial') {
      return isRTL ? 'ابدأ التجربة' : 'Start Trial';
    }
    
    const currentIndex = plans.findIndex(p => p.id === settings.subscriptionPlan);
    const targetIndex = plans.findIndex(p => p.id === plan.id);
    
    if (targetIndex < currentIndex) {
      return isRTL ? 'تخفيض الباقة' : 'Downgrade';
    }
    return isRTL ? 'ترقية الآن' : 'Upgrade Now';
  };

  if (settingsLoading) {
    return (
      <SidebarProvider>
        <div className="min-h-screen flex w-full bg-background">
          <AppSidebar />
          <div className="flex-1">
            <DashboardHeader />
            <main className="p-6 flex items-center justify-center">
              <Loader2 className="w-8 h-8 animate-spin text-primary" />
            </main>
          </div>
        </div>
      </SidebarProvider>
    );
  }

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-background">
        <AppSidebar />
        <div className="flex-1">
          <DashboardHeader />
          
          <main className="p-6">
            <div className="mb-8">
              <h1 className="text-2xl font-bold text-foreground mb-2">
                {isRTL ? 'الفواتير' : 'Billing'}
              </h1>
              <p className="text-muted-foreground">
                {isRTL ? 'إدارة اشتراكك وطرق الدفع' : 'Manage your subscription and payment methods'}
              </p>
            </div>

            {/* Current Plan Summary */}
            <Card className="mb-8 border-primary/20">
              <CardHeader className="bg-primary/5">
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>{isRTL ? 'الباقة الحالية' : 'Current Plan'}</CardTitle>
                    <CardDescription>{isRTL ? 'تفاصيل اشتراكك' : 'Your subscription details'}</CardDescription>
                  </div>
                  <Badge className="bg-secondary text-secondary-foreground">
                    {currentPlanData.name}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="flex items-end gap-1 mb-6">
                  {currentPlanData.numericPrice > 0 ? (
                    <>
                      <span className="text-4xl font-bold text-foreground">{isRTL ? 'ج.م' : 'EGP'} {currentPlanData.numericPrice}</span>
                      <span className="text-muted-foreground mb-1">{currentPlanData.period}</span>
                    </>
                  ) : (
                    <span className="text-4xl font-bold text-foreground">{currentPlanData.price}</span>
                  )}
                </div>
                <ul className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {currentPlanData.features.map((feature, index) => (
                    <li key={index} className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-success flex-shrink-0" />
                      <span className="text-foreground text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Available Plans */}
            <div className="mb-8">
              <h2 className="text-xl font-semibold text-foreground mb-4">
                {isRTL ? 'الباقات المتاحة' : 'Available Plans'}
              </h2>
              <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">
                {plans.map((plan, index) => {
                  const isCurrent = isPlanCurrent(plan.id);
                  
                  return (
                    <Card 
                      key={index}
                      className={`relative overflow-hidden transition-all hover:shadow-medium flex flex-col h-full ${
                        isCurrent ? 'border-primary ring-2 ring-primary/20' : ''
                      } ${plan.popular && !isCurrent ? 'border-accent ring-2 ring-accent/20' : ''}`}
                    >
                      {plan.popular && !isCurrent && (
                        <div className="absolute top-0 right-0 left-0">
                          <div className="bg-accent text-accent-foreground text-xs font-semibold py-2 text-center flex items-center justify-center gap-1">
                            <Star className="w-3.5 h-3.5 fill-current" />
                            {isRTL ? 'الأكثر شعبية' : 'Most Popular'}
                          </div>
                        </div>
                      )}
                      {isCurrent && (
                        <div className="absolute top-0 right-0 left-0">
                          <div className="bg-primary text-primary-foreground text-xs font-semibold py-2 text-center">
                            {isRTL ? 'الباقة الحالية' : 'Current Plan'}
                          </div>
                        </div>
                      )}
                      <CardContent className={`flex-1 flex flex-col p-6 ${(plan.popular && !isCurrent) || isCurrent ? 'pt-14' : 'pt-6'}`}>
                        <h3 className="font-bold text-foreground text-lg mb-1">{plan.name}</h3>
                        <p className="text-sm text-muted-foreground mb-4">{plan.description}</p>
                        <div className="mb-6">
                          <div className="flex items-baseline gap-1">
                            <span className="text-3xl font-bold text-foreground">
                              {plan.price === 'Custom' || plan.price === 'مخصص' || plan.price === 'Free' || plan.price === 'مجاني' 
                                ? plan.price 
                                : plan.price}
                            </span>
                            {plan.price !== 'Custom' && plan.price !== 'مخصص' && plan.price !== 'Free' && plan.price !== 'مجاني' && (
                              <span className="text-sm text-muted-foreground">{isRTL ? 'ج.م' : 'EGP'}</span>
                            )}
                          </div>
                          {plan.period && (
                            <span className="text-sm text-muted-foreground">{plan.period}</span>
                          )}
                        </div>
                        <ul className="space-y-2.5 mb-6 flex-1">
                          {plan.features.map((feature, i) => (
                            <li key={i} className="flex items-start gap-2 text-sm">
                              <Check className="w-4 h-4 text-success flex-shrink-0 mt-0.5" />
                              <span className="text-foreground">{feature}</span>
                            </li>
                          ))}
                        </ul>
                        <div className="mt-auto pt-2">
                          {isCurrent ? (
                            <Button variant="outline" className="w-full h-10" disabled>
                              {isRTL ? 'الباقة الحالية' : 'Current Plan'}
                            </Button>
                          ) : plan.isEnterprise ? (
                            <ContactSalesDialog
                              trigger={
                                <Button className="w-full h-10 bg-primary hover:bg-primary/90 text-primary-foreground">
                                  {isRTL ? 'تواصل مع المبيعات' : 'Contact Sales'}
                                  <ArrowIcon className="w-4 h-4 ms-2" />
                                </Button>
                              }
                            />
                          ) : (
                            <Button 
                              className="w-full h-10 bg-secondary hover:bg-secondary/90 text-secondary-foreground" 
                              onClick={() => handleUpgradeClick(plan)}
                            >
                              {getButtonText(plan)}
                            </Button>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </div>

            <div className="grid lg:grid-cols-3 gap-6">
              {/* Billing History */}
              <div className="lg:col-span-2">
                <Card>
                  <CardHeader>
                    <CardTitle>{isRTL ? 'سجل الفواتير' : 'Billing History'}</CardTitle>
                    <CardDescription>{isRTL ? 'تحميل فواتيرك السابقة' : 'Download your past invoices'}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {invoices.map((invoice) => (
                        <div key={invoice.id} className="flex items-center justify-between p-4 bg-muted/30 rounded-xl border border-border/50">
                          <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center">
                              <Calendar className="w-6 h-6 text-primary-foreground" />
                            </div>
                            <div>
                              <p className="font-semibold text-foreground">{invoice.id}</p>
                              <p className="text-sm text-muted-foreground">{invoice.date}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-4">
                            <div className={isRTL ? 'text-left' : 'text-right'}>
                              <p className="font-bold text-foreground text-lg">{isRTL ? 'ج.م' : 'EGP'} {invoice.amount}</p>
                              <Badge className="bg-success/15 text-success border-0 font-medium">
                                {invoice.status}
                              </Badge>
                            </div>
                            <Button variant="outline" size="icon" className="h-10 w-10" onClick={() => handleDownloadInvoice(invoice)}>
                              <Download className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Payment Method & Next Payment */}
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>{isRTL ? 'طريقة الدفع' : 'Payment Method'}</CardTitle>
                    <CardDescription>{isRTL ? 'بيانات الدفع المحفوظة' : 'Your saved payment details'}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="p-4 border border-border rounded-lg mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-8 bg-primary rounded flex items-center justify-center">
                          <CreditCard className="w-5 h-5 text-primary-foreground" />
                        </div>
                        <div>
                          <p className="font-medium text-foreground">•••• •••• •••• 4242</p>
                          <p className="text-sm text-muted-foreground">{isRTL ? 'تنتهي ١٢/٢٥' : 'Expires 12/25'}</p>
                        </div>
                      </div>
                    </div>
                    <Button variant="outline" className="w-full" onClick={handleUpdatePayment}>
                      {isRTL ? 'تحديث طريقة الدفع' : 'Update Payment Method'}
                    </Button>
                  </CardContent>
                </Card>

                <Card className="bg-primary/5 border-primary/20">
                  <CardHeader>
                    <CardTitle>{isRTL ? 'الدفعة القادمة' : 'Next Payment'}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center py-2">
                      <p className="text-3xl font-bold text-foreground mb-2">
                        {currentPlanData.numericPrice > 0 
                          ? `${isRTL ? 'ج.م' : 'EGP'} ${currentPlanData.numericPrice}`
                          : (isRTL ? 'مجاني' : 'Free')
                        }
                      </p>
                      <p className="text-muted-foreground">
                        {currentPlanData.numericPrice > 0 
                          ? (isRTL ? 'مستحق في ١ فبراير ٢٠٢٤' : 'Due on February 1, 2024')
                          : (isRTL ? 'لا توجد دفعات قادمة' : 'No upcoming payments')
                        }
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </main>
        </div>
      </div>

      {/* Upgrade Confirmation Dialog */}
      <AlertDialog open={upgradeDialogOpen} onOpenChange={setUpgradeDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              {isRTL ? 'تأكيد تغيير الباقة' : 'Confirm Plan Change'}
            </AlertDialogTitle>
            <AlertDialogDescription>
              {selectedUpgradePlan && (
                isRTL 
                  ? `هل أنت متأكد من أنك تريد التغيير إلى باقة ${selectedUpgradePlan.name}؟ ${selectedUpgradePlan.numericPrice > 0 ? `سيتم خصم ${selectedUpgradePlan.numericPrice} ج.م ${selectedUpgradePlan.period}` : ''}`
                  : `Are you sure you want to switch to the ${selectedUpgradePlan.name} plan? ${selectedUpgradePlan.numericPrice > 0 ? `You will be charged ${selectedUpgradePlan.numericPrice} EGP ${selectedUpgradePlan.period}` : ''}`
              )}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={isUpgrading}>
              {isRTL ? 'إلغاء' : 'Cancel'}
            </AlertDialogCancel>
            <AlertDialogAction onClick={handleConfirmUpgrade} disabled={isUpgrading}>
              {isUpgrading ? (
                <>
                  <Loader2 className="w-4 h-4 me-2 animate-spin" />
                  {isRTL ? 'جاري التحديث...' : 'Updating...'}
                </>
              ) : (
                isRTL ? 'تأكيد' : 'Confirm'
              )}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </SidebarProvider>
  );
};

export default DashboardBilling;