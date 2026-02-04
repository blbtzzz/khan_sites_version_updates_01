import { useState, useEffect, useMemo } from 'react';
import { LanguageSetting } from '@/types/builder';

// Store translations
const translations = {
  en: {
    // Header
    home: 'Home',
    products: 'Products',
    about: 'About',
    contact: 'Contact',
    login: 'Login',
    account: 'Account',
    myOrders: 'My Orders',
    profile: 'Profile',
    logout: 'Logout',
    shoppingCart: 'Shopping Cart',
    yourCartIsEmpty: 'Your cart is empty',
    checkout: 'Checkout',
    total: 'Total',
    
    // Products
    addToCart: 'Add to Cart',
    shopNow: 'Shop Now',
    allCategories: 'All',
    searchProducts: 'Search products...',
    noProductsFound: 'No products found',
    
    // Checkout
    shippingDetails: 'Shipping Details',
    phoneNumber: 'Phone Number',
    city: 'City',
    address: 'Address',
    paymentMethod: 'Payment Method',
    orderSummary: 'Order Summary',
    placeOrder: 'Place Order',
    continueToPayment: 'Continue to Payment',
    confirmPayment: 'Confirm Payment',
    confirmOrder: 'Confirm Your Order',
    cashOnDelivery: 'Cash on Delivery',
    payWhenReceive: 'Pay when you receive your order',
    creditDebitCard: 'Credit/Debit Card',
    vodafoneCash: 'Vodafone Cash',
    payViaVodafone: 'Pay via Vodafone Cash wallet',
    instaPay: 'InstaPay',
    instantBankTransfer: 'Instant bank transfer',
    fawry: 'Fawry',
    payAtFawry: 'Pay at any Fawry outlet',
    orderPlaced: 'Order Placed Successfully!',
    
    // Footer
    quickLinks: 'Quick Links',
    followUs: 'Follow Us',
    privacyPolicy: 'Privacy Policy',
    termsOfService: 'Terms of Service',
    
    // General
    loading: 'Loading...',
    error: 'Error',
    success: 'Success',
    back: 'Back',
    continue: 'Continue',
    qty: 'Qty',
    subtotal: 'Subtotal',
    shipping: 'Shipping',
    calculatedAtCheckout: 'Calculated at checkout',
  },
  ar: {
    // Header
    home: 'الرئيسية',
    products: 'المنتجات',
    about: 'من نحن',
    contact: 'اتصل بنا',
    login: 'تسجيل الدخول',
    account: 'حسابي',
    myOrders: 'طلباتي',
    profile: 'الملف الشخصي',
    logout: 'تسجيل الخروج',
    shoppingCart: 'سلة التسوق',
    yourCartIsEmpty: 'سلة التسوق فارغة',
    checkout: 'الدفع',
    total: 'المجموع',
    
    // Products
    addToCart: 'أضف للسلة',
    shopNow: 'تسوق الآن',
    allCategories: 'الكل',
    searchProducts: 'ابحث عن منتجات...',
    noProductsFound: 'لم يتم العثور على منتجات',
    
    // Checkout
    shippingDetails: 'بيانات الشحن',
    phoneNumber: 'رقم الهاتف',
    city: 'المدينة',
    address: 'العنوان',
    paymentMethod: 'طريقة الدفع',
    orderSummary: 'ملخص الطلب',
    placeOrder: 'تأكيد الطلب',
    continueToPayment: 'متابعة للدفع',
    confirmPayment: 'تأكيد الدفع',
    confirmOrder: 'تأكيد طلبك',
    cashOnDelivery: 'الدفع عند الاستلام',
    payWhenReceive: 'ادفع عند استلام طلبك',
    creditDebitCard: 'بطاقة ائتمان / خصم',
    vodafoneCash: 'فودافون كاش',
    payViaVodafone: 'ادفع عبر محفظة فودافون كاش',
    instaPay: 'إنستا باي',
    instantBankTransfer: 'تحويل فوري بين البنوك',
    fawry: 'فوري',
    payAtFawry: 'ادفع في أي منفذ فوري',
    orderPlaced: 'تم تقديم الطلب بنجاح!',
    
    // Footer
    quickLinks: 'روابط سريعة',
    followUs: 'تابعنا',
    privacyPolicy: 'سياسة الخصوصية',
    termsOfService: 'شروط الخدمة',
    
    // General
    loading: 'جاري التحميل...',
    error: 'خطأ',
    success: 'نجاح',
    back: 'رجوع',
    continue: 'متابعة',
    qty: 'الكمية',
    subtotal: 'المجموع الفرعي',
    shipping: 'الشحن',
    calculatedAtCheckout: 'يحسب عند الدفع',
  },
};

type TranslationKey = keyof typeof translations.en;

export const useStoreLanguage = (languageSetting: LanguageSetting = 'en') => {
  // Determine initial language based on setting
  const getInitialLanguage = (): 'en' | 'ar' => {
    if (languageSetting === 'en') return 'en';
    if (languageSetting === 'ar') return 'ar';
    // For 'both', check localStorage or default to 'en'
    const saved = localStorage.getItem('store_language');
    return saved === 'ar' ? 'ar' : 'en';
  };

  const [currentLanguage, setCurrentLanguage] = useState<'en' | 'ar'>(getInitialLanguage);

  // Update language when setting changes
  useEffect(() => {
    if (languageSetting === 'en') {
      setCurrentLanguage('en');
    } else if (languageSetting === 'ar') {
      setCurrentLanguage('ar');
    }
  }, [languageSetting]);

  // Save to localStorage when language changes (only for 'both' mode)
  useEffect(() => {
    if (languageSetting === 'both') {
      localStorage.setItem('store_language', currentLanguage);
    }
  }, [currentLanguage, languageSetting]);

  const toggleLanguage = () => {
    if (languageSetting === 'both') {
      setCurrentLanguage(prev => prev === 'en' ? 'ar' : 'en');
    }
  };

  const t = (key: TranslationKey): string => {
    return translations[currentLanguage][key] || key;
  };

  const isRTL = currentLanguage === 'ar';
  const showToggle = languageSetting === 'both';

  return {
    currentLanguage,
    toggleLanguage,
    t,
    isRTL,
    showToggle,
  };
};
