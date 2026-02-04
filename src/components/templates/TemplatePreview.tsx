import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { 
  Layout, 
  ShoppingBag, 
  MessageSquare, 
  Image as ImageIcon,
  Phone,
  Star,
  Check,
  Palette
} from 'lucide-react';
import { TemplateDesign } from '@/data/templateDesigns';
import { getProductsForTemplate, SampleProduct } from '@/data/templateProducts';

interface TemplatePreviewProps {
  template: TemplateDesign;
}

const sectionIcons: Record<string, React.ReactNode> = {
  header: <Layout className="w-4 h-4" />,
  hero: <ImageIcon className="w-4 h-4" />,
  features: <Star className="w-4 h-4" />,
  products: <ShoppingBag className="w-4 h-4" />,
  'products-small': <ShoppingBag className="w-4 h-4" />,
  testimonials: <MessageSquare className="w-4 h-4" />,
  gallery: <ImageIcon className="w-4 h-4" />,
  contact: <Phone className="w-4 h-4" />,
  cta: <Star className="w-4 h-4" />,
  footer: <Layout className="w-4 h-4" />,
  text: <MessageSquare className="w-4 h-4" />,
};

export const TemplatePreview = ({ template }: TemplatePreviewProps) => {
  const products = getProductsForTemplate(template.id);
  const displayProducts = products.slice(0, 4);
  
  // Get unique section types
  const sectionTypes = [...new Set(template.sections.map(s => s.type))];

  return (
    <div className="space-y-6">
      {/* Live Preview Mockup */}
      <div className="rounded-xl overflow-hidden border border-border shadow-2xl">
        {/* Browser Chrome */}
        <div className="bg-muted px-4 py-3 flex items-center gap-3 border-b border-border">
          <div className="flex gap-2">
            <div className="w-3 h-3 rounded-full bg-red-400" />
            <div className="w-3 h-3 rounded-full bg-yellow-400" />
            <div className="w-3 h-3 rounded-full bg-green-400" />
          </div>
          <div className="flex-1 bg-background rounded-lg px-4 py-1.5 text-sm text-muted-foreground text-center">
            your-store.khan.eg
          </div>
        </div>
        
        {/* Website Preview Content */}
        <div className="bg-background">
          {/* Mock Header */}
          <div 
            className="px-6 py-4 flex items-center justify-between border-b"
            style={{ backgroundColor: template.theme.primaryColor + '10' }}
          >
            <div className="flex items-center gap-2">
              <div 
                className="w-8 h-8 rounded-lg flex items-center justify-center text-white font-bold"
                style={{ backgroundColor: template.theme.primaryColor }}
              >
                {template.name.charAt(0)}
              </div>
              <span className="font-semibold text-foreground">{template.name}</span>
            </div>
            <div className="flex gap-4 text-sm text-muted-foreground">
              <span>Home</span>
              <span>Products</span>
              <span>About</span>
              <span>Contact</span>
            </div>
          </div>
          
          {/* Mock Hero Section */}
          <div 
            className="relative h-48 flex items-center justify-center overflow-hidden"
            style={{ 
              background: `linear-gradient(135deg, ${template.theme.primaryColor}20, ${template.theme.secondaryColor}20)` 
            }}
          >
            {template.image && (
              <img 
                src={template.image} 
                alt={template.name}
                className="absolute inset-0 w-full h-full object-cover opacity-30"
              />
            )}
            <div className="relative z-10 text-center px-6">
              <h3 
                className="text-2xl font-bold mb-2"
                style={{ color: template.theme.primaryColor }}
              >
                Welcome to {template.name}
              </h3>
              <p className="text-muted-foreground text-sm mb-4">{template.description}</p>
              <button 
                className="px-4 py-2 rounded-lg text-white text-sm font-medium"
                style={{ backgroundColor: template.theme.accentColor }}
              >
                Shop Now
              </button>
            </div>
          </div>
          
          {/* Mock Products Section */}
          {displayProducts.length > 0 && (
            <div className="p-6">
              <h4 className="font-semibold text-foreground mb-4">Featured Products</h4>
              <div className="grid grid-cols-4 gap-3">
                {displayProducts.map((product, idx) => (
                  <div key={idx} className="rounded-lg border border-border overflow-hidden bg-card">
                    <div className="aspect-square overflow-hidden">
                      <img 
                        src={product.image} 
                        alt={product.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-2">
                      <p className="text-xs font-medium text-foreground truncate">{product.name}</p>
                      <p 
                        className="text-xs font-bold"
                        style={{ color: template.theme.accentColor }}
                      >
                        EGP {product.price}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
          
          {/* Mock Footer */}
          <div 
            className="px-6 py-4 text-center text-xs"
            style={{ 
              backgroundColor: template.theme.primaryColor,
              color: 'white'
            }}
          >
            © 2026 {template.name}. All rights reserved.
          </div>
        </div>
      </div>

      {/* Template Info */}
      <div className="grid md:grid-cols-2 gap-4">
        {/* Included Sections */}
        <Card>
          <CardContent className="p-4">
            <h4 className="font-medium text-foreground mb-3 flex items-center gap-2">
              <Layout className="w-4 h-4" />
              Included Sections
            </h4>
            <div className="flex flex-wrap gap-2">
              {sectionTypes.map((type, idx) => (
                <Badge key={idx} variant="secondary" className="capitalize gap-1">
                  {sectionIcons[type] || <Layout className="w-3 h-3" />}
                  {type.replace('-', ' ')}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Theme Colors */}
        <Card>
          <CardContent className="p-4">
            <h4 className="font-medium text-foreground mb-3 flex items-center gap-2">
              <Palette className="w-4 h-4" />
              Theme Colors
            </h4>
            <div className="flex gap-3">
              <div className="flex items-center gap-2">
                <div 
                  className="w-6 h-6 rounded-full border-2 border-white shadow"
                  style={{ backgroundColor: template.theme.primaryColor }}
                />
                <span className="text-xs text-muted-foreground">Primary</span>
              </div>
              <div className="flex items-center gap-2">
                <div 
                  className="w-6 h-6 rounded-full border-2 border-white shadow"
                  style={{ backgroundColor: template.theme.secondaryColor }}
                />
                <span className="text-xs text-muted-foreground">Secondary</span>
              </div>
              <div className="flex items-center gap-2">
                <div 
                  className="w-6 h-6 rounded-full border-2 border-white shadow"
                  style={{ backgroundColor: template.theme.accentColor }}
                />
                <span className="text-xs text-muted-foreground">Accent</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Sample Products */}
      {products.length > 0 && (
        <Card>
          <CardContent className="p-4">
            <h4 className="font-medium text-foreground mb-3 flex items-center gap-2">
              <ShoppingBag className="w-4 h-4" />
              Sample Products Included ({products.length} products)
            </h4>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {products.slice(0, 8).map((product, idx) => (
                <div key={idx} className="flex items-center gap-2 p-2 rounded-lg bg-muted/50">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-10 h-10 rounded object-cover"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium text-foreground truncate">{product.name}</p>
                    <p className="text-xs text-muted-foreground">{product.category}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Features */}
      <div className="flex flex-wrap gap-2">
        <Badge variant="outline" className="gap-1">
          <Check className="w-3 h-3 text-green-500" />
          Mobile Responsive
        </Badge>
        <Badge variant="outline" className="gap-1">
          <Check className="w-3 h-3 text-green-500" />
          Arabic Support
        </Badge>
        <Badge variant="outline" className="gap-1">
          <Check className="w-3 h-3 text-green-500" />
          E-commerce Ready
        </Badge>
        <Badge variant="outline" className="gap-1">
          <Check className="w-3 h-3 text-green-500" />
          SEO Optimized
        </Badge>
      </div>
    </div>
  );
};
