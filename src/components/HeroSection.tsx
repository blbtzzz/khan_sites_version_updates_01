import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import { ShoppingCart, Package, BarChart3, CreditCard } from 'lucide-react';

export const HeroSection = () => {
  const { t, isRTL } = useLanguage();

  return (
    <section className="relative min-h-screen overflow-hidden">
      {/* Navy background */}
      <div className="absolute inset-0 bg-primary"></div>
      
      {/* Subtle gradient circle decoration */}
      <div className="absolute top-20 right-1/4 w-[500px] h-[500px] rounded-full bg-primary-foreground/5 blur-3xl"></div>
      
      {/* Floating background icons */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <ShoppingCart className="absolute top-1/3 left-[55%] w-10 h-10 text-primary-foreground/10" />
        <Package className="absolute top-1/4 right-[15%] w-12 h-12 text-primary-foreground/10" />
        <BarChart3 className="absolute top-[45%] right-[10%] w-8 h-8 text-primary-foreground/10" />
        <CreditCard className="absolute top-1/3 right-[25%] w-10 h-10 text-primary-foreground/10" />
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-6 relative z-10 pt-32 pb-0">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[calc(100vh-8rem)]">
          
          {/* Left Column - Text Content */}
          <div className={`${isRTL ? 'lg:order-2 text-right' : 'lg:order-1'}`}>
            <h1 
              className="text-4xl md:text-5xl lg:text-6xl font-semibold text-primary-foreground mb-8 leading-tight"
              style={{ fontFamily: 'Playfair Display, Georgia, serif' }}
            >
              {isRTL ? (
                <>
                  <span className="block">نُحَدِّث</span>
                  <span className="block">الكلاسيكيات.</span>
                </>
              ) : (
                <>
                  <span className="block">We Modernize</span>
                  <span className="block">the Classic.</span>
                </>
              )}
            </h1>

            <div className="space-y-2 mb-10">
              <p className="text-lg md:text-xl text-primary-foreground/90 font-medium">
                {isRTL 
                  ? 'ابنِ متجرًا إلكترونيًا قويًا بسهولة.'
                  : 'Build a powerful online store with ease.'}
              </p>
              <p className="text-lg text-primary-foreground/70 italic">
                {isRTL
                  ? 'الأدوات الخالدة التي تحتاجها للنجاح في التجارة الإلكترونية الحديثة.'
                  : 'The timeless tools you need for modern e-commerce success.'}
              </p>
            </div>

            <div className={`flex gap-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
              <Button 
                asChild 
                size="lg" 
                className="bg-accent hover:bg-accent/90 text-white font-medium px-8 py-6 text-base rounded-md"
              >
                <Link to="/signup">
                  {t('hero.cta')}
                </Link>
              </Button>
              
              <Button 
                asChild 
                variant="outline" 
                size="lg" 
                className="border-2 border-primary-foreground/40 text-primary-foreground hover:bg-primary-foreground/10 hover:border-primary-foreground/60 px-8 py-6 text-base rounded-md bg-transparent"
              >
                <Link to="/templates">
                  {t('hero.secondary')}
                </Link>
              </Button>
            </div>
          </div>

          {/* Right Column - Device Mockups */}
          <div className={`relative ${isRTL ? 'lg:order-1' : 'lg:order-2'} flex justify-center lg:justify-end`}>
            {/* Laptop Mockup */}
            <div className="relative">
              <div className="w-[480px] max-w-full">
                {/* Laptop Screen */}
                <div className="bg-[#1a1a2e] rounded-t-lg p-1">
                  {/* Browser Chrome */}
                  <div className="bg-[#2a2a3e] rounded-t-md px-3 py-2 flex items-center gap-2">
                    <div className="flex gap-1.5">
                      <div className="w-2.5 h-2.5 rounded-full bg-red-400"></div>
                      <div className="w-2.5 h-2.5 rounded-full bg-yellow-400"></div>
                      <div className="w-2.5 h-2.5 rounded-full bg-green-400"></div>
                    </div>
                    <div className="flex-1 text-center">
                      <span className="text-xs text-primary-foreground/60">Elegant Apparel</span>
                    </div>
                  </div>
                  
                  {/* Screen Content */}
                  <div className="bg-[#f5f0e8] aspect-[16/10] rounded-b-sm overflow-hidden">
                    <div className="h-full flex flex-col">
                      {/* Store Header */}
                      <div className="bg-[#e8e0d0] px-4 py-2 flex items-center justify-between">
                        <div className="flex gap-4">
                          <div className="w-6 h-6 rounded-full bg-accent/30"></div>
                          <div className="flex gap-3">
                            <div className="w-8 h-1.5 bg-accent/30 rounded self-center"></div>
                            <div className="w-8 h-1.5 bg-accent/30 rounded self-center"></div>
                            <div className="w-8 h-1.5 bg-accent/30 rounded self-center"></div>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <div className="w-5 h-5 rounded-full bg-accent/20"></div>
                          <div className="w-5 h-5 rounded-full bg-accent/20"></div>
                        </div>
                      </div>
                      
                      {/* Hero Banner */}
                      <div className="flex-1 bg-gradient-to-br from-[#d4c4a8] to-[#c9b896] p-6 flex items-center">
                        <div className="flex-1">
                          <p className="text-[#172451] text-sm font-semibold mb-1">New Summer</p>
                          <p className="text-[#172451] text-lg font-bold mb-3">Collection</p>
                          <div className="bg-accent text-white text-xs px-3 py-1.5 rounded inline-block font-medium">
                            Shop Now
                          </div>
                        </div>
                        <div className="flex-1 flex justify-center">
                          {/* Product placeholder */}
                          <div className="w-24 h-20 bg-[#c4a77d] rounded-lg opacity-60"></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Laptop Base */}
                <div className="bg-[#2a2a3e] h-3 rounded-b-lg mx-8"></div>
                <div className="bg-[#3a3a4e] h-1 rounded-b-lg mx-16"></div>
              </div>

              {/* Phone Mockup */}
              <div className="absolute -right-8 bottom-0 w-32">
                <div className="bg-white rounded-2xl p-1.5 shadow-2xl">
                  {/* Phone Notch */}
                  <div className="bg-[#f8f6f2] rounded-xl overflow-hidden">
                    <div className="bg-[#f8f6f2] px-2 py-1.5 flex items-center justify-between">
                      <div className="w-3 h-0.5 bg-accent/30 rounded"></div>
                      <div className="flex gap-1">
                        <div className="w-1 h-1 rounded-full bg-accent/30"></div>
                        <div className="w-3 h-1 rounded-full bg-accent/30"></div>
                      </div>
                    </div>
                    
                    {/* Phone Content */}
                    <div className="aspect-[9/16] bg-white p-2">
                      {/* Product Card */}
                      <div className="bg-[#f5f0e8] rounded-lg p-2 mb-2">
                        <div className="w-full aspect-square bg-gradient-to-br from-[#e8dcc8] to-[#d4c4a8] rounded-md mb-2"></div>
                      </div>
                      <p className="text-[8px] font-medium text-[#172451] px-1">Classic Leather Bag</p>
                      <p className="text-[7px] text-accent font-semibold px-1 mb-1">$120.00</p>
                      <div className="bg-accent text-white text-[6px] px-2 py-1 rounded text-center font-medium mx-1">
                        Add to Cart
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom curve transition to cream background */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg 
          viewBox="0 0 1440 120" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-auto"
          preserveAspectRatio="none"
        >
          <path 
            d="M0 120V60C240 20 480 0 720 0C960 0 1200 20 1440 60V120H0Z" 
            className="fill-background"
          />
        </svg>
      </div>
    </section>
  );
};
