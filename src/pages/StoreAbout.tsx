import { useStoreTheme } from '@/hooks/useStoreTheme';
import { renderStoreSections } from '@/components/store/StoreSectionRenderer';
import StoreLayout from '@/components/store/StoreLayout';
import { Users, Award, Truck, Shield } from 'lucide-react';

const StoreAbout = () => {
  const { theme, storeName, pageSections } = useStoreTheme('about');

  const hasCustomSections = pageSections.length > 0;

  const defaultFeatures = [
    { icon: Users, title: 'Customer First', description: 'We put our customers at the heart of everything we do' },
    { icon: Award, title: 'Quality Products', description: 'Only the best products make it to our store' },
    { icon: Truck, title: 'Fast Delivery', description: 'Get your orders delivered quickly and safely' },
    { icon: Shield, title: 'Secure Shopping', description: 'Your data and payments are always protected' },
  ];

  return (
    <StoreLayout>
      {/* Render custom sections if available */}
      {hasCustomSections && renderStoreSections(pageSections, theme)}

      {/* Default about layout */}
      {!hasCustomSections && (
        <div className="container mx-auto px-4 py-12">
          {/* Hero Section */}
          <div 
            className="text-center mb-16 p-12 rounded-2xl"
            style={{ 
              background: `linear-gradient(135deg, ${theme.primaryColor}10, ${theme.secondaryColor}10)`,
              borderRadius: theme.borderRadius,
            }}
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-4" style={{ color: theme.textColor }}>
              About {storeName}
            </h1>
            <p className="text-lg max-w-2xl mx-auto" style={{ color: `${theme.textColor}99` }}>
              Welcome to {storeName}! We are dedicated to bringing you the best products with exceptional service and unbeatable prices.
            </p>
          </div>

          {/* Our Story */}
          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h2 className="text-3xl font-bold mb-4" style={{ color: theme.textColor }}>Our Story</h2>
              <p className="mb-4" style={{ color: `${theme.textColor}99` }}>
                Founded with a passion for quality and customer satisfaction, {storeName} has grown from a small idea to a trusted destination for shoppers seeking authentic products.
              </p>
              <p style={{ color: `${theme.textColor}99` }}>
                We believe in building lasting relationships with our customers by providing exceptional value and a seamless shopping experience from browse to delivery.
              </p>
            </div>
            <div 
              className="aspect-video rounded-lg flex items-center justify-center"
              style={{ 
                background: `linear-gradient(135deg, ${theme.primaryColor}20, ${theme.secondaryColor}20)`,
                borderRadius: theme.borderRadius,
              }}
            >
              <div 
                className="w-24 h-24 rounded-full flex items-center justify-center"
                style={{ 
                  background: `linear-gradient(135deg, ${theme.primaryColor}, ${theme.secondaryColor})`,
                }}
              >
                <span className="text-3xl font-bold text-white">{storeName.substring(0, 2).toUpperCase()}</span>
              </div>
            </div>
          </div>

          {/* Features */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-center mb-8" style={{ color: theme.textColor }}>Why Choose Us</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {defaultFeatures.map((feature, index) => (
                <div 
                  key={index}
                  className="text-center p-6 rounded-lg"
                  style={{ 
                    backgroundColor: `${theme.primaryColor}08`,
                    borderRadius: theme.borderRadius,
                  }}
                >
                  <div 
                    className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4"
                    style={{ 
                      background: `linear-gradient(135deg, ${theme.primaryColor}, ${theme.secondaryColor})`,
                    }}
                  >
                    <feature.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="font-semibold mb-2" style={{ color: theme.textColor }}>{feature.title}</h3>
                  <p className="text-sm" style={{ color: `${theme.textColor}99` }}>{feature.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Stats */}
          <div 
            className="grid grid-cols-2 md:grid-cols-4 gap-6 p-8 rounded-2xl"
            style={{ 
              background: `linear-gradient(135deg, ${theme.primaryColor}, ${theme.secondaryColor})`,
              borderRadius: theme.borderRadius,
            }}
          >
            {[
              { value: '1000+', label: 'Happy Customers' },
              { value: '500+', label: 'Products' },
              { value: '24/7', label: 'Support' },
              { value: '99%', label: 'Satisfaction' },
            ].map((stat, index) => (
              <div key={index} className="text-center text-white">
                <p className="text-3xl md:text-4xl font-bold mb-1">{stat.value}</p>
                <p className="text-sm opacity-90">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </StoreLayout>
  );
};

export default StoreAbout;
