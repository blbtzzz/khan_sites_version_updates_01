import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { useToast } from '@/hooks/use-toast';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/hooks/useAuth';
import { ArrowRight, ArrowLeft, Loader2, Send, Building2, Phone, Mail } from 'lucide-react';

interface ContactSalesDialogProps {
  trigger?: React.ReactNode;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

export const ContactSalesDialog = ({ trigger, open, onOpenChange }: ContactSalesDialogProps) => {
  const { isRTL } = useLanguage();
  const { toast } = useToast();
  const { profile } = useAuth();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    companyName: '',
    phone: '',
    message: '',
  });

  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.companyName || !formData.phone || !formData.message) {
      toast({
        title: isRTL ? 'خطأ' : 'Error',
        description: isRTL ? 'يرجى ملء جميع الحقول' : 'Please fill in all fields',
        variant: 'destructive',
      });
      return;
    }

    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    toast({
      title: isRTL ? 'تم الإرسال بنجاح!' : 'Request Submitted!',
      description: isRTL 
        ? 'سيتواصل معك فريق المبيعات خلال ٢٤ ساعة' 
        : 'Our sales team will contact you within 24 hours',
    });
    
    setFormData({ companyName: '', phone: '', message: '' });
    setIsSubmitting(false);
    onOpenChange?.(false);
  };

  const dialogContent = (
    <DialogContent className="sm:max-w-[500px]">
      <DialogHeader>
        <DialogTitle className="text-xl">
          {isRTL ? 'تواصل مع فريق المبيعات' : 'Contact Sales Team'}
        </DialogTitle>
        <DialogDescription>
          {isRTL 
            ? 'أخبرنا عن احتياجات عملك وسنتواصل معك في أقرب وقت' 
            : 'Tell us about your business needs and we\'ll get back to you shortly'}
        </DialogDescription>
      </DialogHeader>
      
      <form onSubmit={handleSubmit} className="space-y-4 mt-4">
        {/* Pre-filled user info */}
        <div className="bg-muted/50 p-4 rounded-lg space-y-2">
          <div className="flex items-center gap-2 text-sm">
            <Mail className="w-4 h-4 text-muted-foreground" />
            <span className="text-muted-foreground">{isRTL ? 'البريد الإلكتروني:' : 'Email:'}</span>
            <span className="text-foreground font-medium">{profile?.email || 'user@example.com'}</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <span className="text-muted-foreground">{isRTL ? 'الاسم:' : 'Name:'}</span>
            <span className="text-foreground font-medium">{profile?.fullName || (isRTL ? 'مستخدم' : 'User')}</span>
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="companyName" className="flex items-center gap-2">
            <Building2 className="w-4 h-4" />
            {isRTL ? 'اسم الشركة' : 'Company Name'}
          </Label>
          <Input
            id="companyName"
            value={formData.companyName}
            onChange={(e) => setFormData(prev => ({ ...prev, companyName: e.target.value }))}
            placeholder={isRTL ? 'مثال: شركة الخان' : 'e.g., Khan Company'}
            className="h-11"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="phone" className="flex items-center gap-2">
            <Phone className="w-4 h-4" />
            {isRTL ? 'رقم الهاتف' : 'Phone Number'}
          </Label>
          <Input
            id="phone"
            type="tel"
            value={formData.phone}
            onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
            placeholder={isRTL ? '+20 1XX XXX XXXX' : '+20 1XX XXX XXXX'}
            className="h-11"
            dir="ltr"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="message">
            {isRTL ? 'كيف يمكننا مساعدتك؟' : 'How can we help you?'}
          </Label>
          <Textarea
            id="message"
            value={formData.message}
            onChange={(e) => setFormData(prev => ({ ...prev, message: e.target.value }))}
            placeholder={isRTL 
              ? 'أخبرنا عن حجم فريقك واحتياجاتك...' 
              : 'Tell us about your team size and requirements...'}
            className="min-h-[100px] resize-none"
          />
        </div>

        <div className="flex gap-3 pt-2">
          <Button 
            type="submit" 
            className="flex-1 h-11 bg-primary hover:bg-primary/90"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 me-2 animate-spin" />
                {isRTL ? 'جاري الإرسال...' : 'Sending...'}
              </>
            ) : (
              <>
                <Send className="w-4 h-4 me-2" />
                {isRTL ? 'إرسال الطلب' : 'Send Request'}
              </>
            )}
          </Button>
        </div>
      </form>
    </DialogContent>
  );

  if (trigger) {
    return (
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogTrigger asChild>
          {trigger}
        </DialogTrigger>
        {dialogContent}
      </Dialog>
    );
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      {dialogContent}
    </Dialog>
  );
};
