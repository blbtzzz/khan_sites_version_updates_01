import { Navigation } from '@/components/Navigation';
import { Footer } from '@/components/Footer';
import { BackButton } from '@/components/BackButton';
import { useLanguage } from '@/contexts/LanguageContext';

const Terms = () => {
  const { isRTL } = useLanguage();

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-24 pb-16 md:pt-28 md:pb-20 bg-primary">
        <div className="container mx-auto px-4">
          <BackButton />
          <div className="text-center mt-6">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground mb-6">
              {isRTL ? (
                <>شروط <span className="text-accent">الخدمة</span></>
              ) : (
                <>Terms of <span className="text-accent">Service</span></>
              )}
            </h1>
            <p className="text-lg md:text-xl text-primary-foreground/80 max-w-2xl mx-auto">
              {isRTL ? 'آخر تحديث: يناير ٢٠٢٦' : 'Last updated: January 2026'}
            </p>
          </div>
        </div>
      </section>
      
      <section className="py-12">
        <div className="container mx-auto px-4 max-w-4xl">
          
          <div className="prose prose-lg max-w-none space-y-8">
            <section>
              <h2 className="text-2xl font-semibold text-foreground mb-4">
                {isRTL ? '١. قبول الشروط' : '1. Acceptance of Terms'}
              </h2>
              <p className="text-muted-foreground">
                {isRTL 
                  ? 'بالوصول إلى منصة Khan Sites لبناء المواقع أو استخدامها، فإنك توافق على الالتزام بشروط الخدمة هذه. إذا كنت لا توافق على هذه الشروط، يرجى عدم استخدام خدماتنا.'
                  : "By accessing or using Khan Sites's website builder platform, you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our services."}
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-foreground mb-4">
                {isRTL ? '٢. وصف الخدمة' : '2. Description of Service'}
              </h2>
              <p className="text-muted-foreground">
                {isRTL
                  ? 'توفر Khan Sites منصة قائمة على الويب تتيح للمستخدمين إنشاء المواقع وتخصيصها ونشرها. تشمل خدماتنا قوالب المواقع وأدوات التحرير بالسحب والإفلات والاستضافة ووظائف التجارة الإلكترونية.'
                  : 'Khan Sites provides a web-based platform that allows users to create, customize, and publish websites. Our services include website templates, drag-and-drop editing tools, hosting, and e-commerce functionality.'}
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-foreground mb-4">
                {isRTL ? '٣. حسابات المستخدمين' : '3. User Accounts'}
              </h2>
              <p className="text-muted-foreground mb-4">
                {isRTL ? 'لاستخدام خدماتنا، يجب عليك:' : 'To use our services, you must:'}
              </p>
              <ul className="list-disc list-inside text-muted-foreground space-y-2">
                <li>{isRTL ? 'أن تكون في سن ١٨ عامًا على الأقل أو لديك موافقة الوالدين' : 'Be at least 18 years old or have parental consent'}</li>
                <li>{isRTL ? 'تقديم معلومات تسجيل دقيقة وكاملة' : 'Provide accurate and complete registration information'}</li>
                <li>{isRTL ? 'الحفاظ على أمان بيانات اعتماد حسابك' : 'Maintain the security of your account credentials'}</li>
                <li>{isRTL ? 'إخطارنا فورًا بأي وصول غير مصرح به' : 'Notify us immediately of any unauthorized access'}</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-foreground mb-4">
                {isRTL ? '٤. الاستخدام المقبول' : '4. Acceptable Use'}
              </h2>
              <p className="text-muted-foreground mb-4">
                {isRTL ? 'توافق على عدم استخدام منصتنا لـ:' : 'You agree not to use our platform to:'}
              </p>
              <ul className="list-disc list-inside text-muted-foreground space-y-2">
                <li>{isRTL ? 'انتهاك أي قوانين أو لوائح سارية' : 'Violate any applicable laws or regulations'}</li>
                <li>{isRTL ? 'انتهاك حقوق الملكية الفكرية' : 'Infringe on intellectual property rights'}</li>
                <li>{isRTL ? 'توزيع البرامج الضارة أو المحتوى الضار' : 'Distribute malware or harmful content'}</li>
                <li>{isRTL ? 'إرسال رسائل غير مرغوب فيها' : 'Send spam or unsolicited communications'}</li>
                <li>{isRTL ? 'الانخراط في أنشطة احتيالية' : 'Engage in fraudulent activities'}</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-foreground mb-4">
                {isRTL ? '٥. شروط الدفع' : '5. Payment Terms'}
              </h2>
              <p className="text-muted-foreground">
                {isRTL
                  ? 'يتم فوترة الاشتراكات المدفوعة مقدمًا على أساس شهري أو سنوي. جميع الرسوم غير قابلة للاسترداد إلا كما يقتضي القانون أو كما هو منصوص عليه صراحة في سياسة الاسترداد الخاصة بنا. نحتفظ بالحق في تغيير أسعارنا مع إشعار مسبق بـ ٣٠ يومًا.'
                  : "Paid subscriptions are billed in advance on a monthly or annual basis. All fees are non-refundable except as required by law or as explicitly stated in our refund policy. We reserve the right to change our pricing with 30 days' notice."}
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-foreground mb-4">
                {isRTL ? '٦. الملكية الفكرية' : '6. Intellectual Property'}
              </h2>
              <p className="text-muted-foreground">
                {isRTL
                  ? 'أنت تحتفظ بملكية المحتوى الذي تنشئه على منصتنا. باستخدام قوالبنا وأدواتنا، تحصل على ترخيص لاستخدامها لمواقعك. تبقى منصتنا وعلامتنا التجارية وتقنيتنا الخاصة ملكية حصرية لنا.'
                  : 'You retain ownership of content you create on our platform. By using our templates and tools, you receive a license to use them for your websites. Our platform, brand, and proprietary technology remain our exclusive property.'}
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-foreground mb-4">
                {isRTL ? '٧. الإنهاء' : '7. Termination'}
              </h2>
              <p className="text-muted-foreground">
                {isRTL
                  ? 'قد نعلق أو ننهي حسابك إذا انتهكت هذه الشروط. يمكنك إلغاء حسابك في أي وقت من خلال إعدادات حسابك. عند الإنهاء، ينتهي حقك في استخدام الخدمة فورًا.'
                  : 'We may suspend or terminate your account if you violate these terms. You may cancel your account at any time through your account settings. Upon termination, your right to use the service ceases immediately.'}
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-foreground mb-4">
                {isRTL ? '٨. تحديد المسؤولية' : '8. Limitation of Liability'}
              </h2>
              <p className="text-muted-foreground">
                {isRTL
                  ? 'لن تكون Khan Sites مسؤولة عن أي أضرار غير مباشرة أو عرضية أو خاصة أو تبعية أو عقابية ناتجة عن استخدامك للخدمة أو عدم قدرتك على استخدامها.'
                  : 'Khan Sites shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your use of or inability to use the service.'}
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-foreground mb-4">
                {isRTL ? '٩. الاتصال' : '9. Contact'}
              </h2>
              <p className="text-muted-foreground">
                {isRTL
                  ? 'لأي استفسارات حول شروط الخدمة هذه، يرجى التواصل معنا على legal@khansites.eg.'
                  : 'For questions about these Terms of Service, please contact us at legal@khansites.eg.'}
              </p>
            </section>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Terms;