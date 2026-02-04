import { Navigation } from '@/components/Navigation';
import { Footer } from '@/components/Footer';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Link } from 'react-router-dom';
import { Eye, Sparkles, ExternalLink, ShoppingBag, Star } from 'lucide-react';
import { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { templateDesigns, TemplateDesign } from '@/data/templateDesigns';
import { TemplatePreview } from '@/components/templates/TemplatePreview';
import { getProductsForTemplate } from '@/data/templateProducts';

const TemplatesPage = () => {
  const { isRTL } = useLanguage();
  const [activeCategory, setActiveCategory] = useState('all');
  const [previewTemplate, setPreviewTemplate] = useState<TemplateDesign | null>(null);
  
  const categories = [
    { id: 'all', label: isRTL ? 'جميع القوالب' : 'All Templates' },
    { id: 'retail', label: isRTL ? 'متاجر التجزئة' : 'Retail & Shops' },
    { id: 'food', label: isRTL ? 'الطعام والمقاهي' : 'Food & Café' },
    { id: 'fashion', label: isRTL ? 'الأزياء' : 'Fashion' },
    { id: 'electronics', label: isRTL ? 'الإلكترونيات' : 'Electronics' },
    { id: 'services', label: isRTL ? 'الخدمات' : 'Services' },
  ];

  const displayTemplates = templateDesigns.filter(t => t.id !== 'scratch');

  const filteredTemplates = activeCategory === 'all' 
    ? displayTemplates 
    : displayTemplates.filter(t => t.category === activeCategory);

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="py-16 md:py-20 bg-primary">
        <div className="container mx-auto px-4 text-center">
          <Badge className="mb-4 bg-accent/20 text-accent border-accent/40">
            <Sparkles className="w-3 h-3 me-1" />
            {displayTemplates.length} {isRTL ? 'قالب احترافي' : 'Professional Templates'}
          </Badge>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground mb-6">
            {isRTL ? 'قوالب احترافية لكل عمل' : 'Professional Templates for Every Business'}
          </h1>
          <p className="text-lg md:text-xl text-primary-foreground/80 max-w-2xl mx-auto mb-8">
            {isRTL 
              ? 'اختر من القوالب المصممة بشكل جميل مع منتجات مطابقة. جميعها قابلة للتخصيص ومتجاوبة مع الجوال.'
              : 'Choose from beautifully designed templates with matching products included. All fully customizable and mobile-responsive.'}
          </p>
          <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-primary font-semibold shadow-lg">
            <Link to="/signup">{isRTL ? 'ابدأ مع قالب' : 'Start with a Template'}</Link>
          </Button>
        </div>
      </section>

      {/* Categories Filter */}
      <section className="py-8 border-b border-border bg-card/50">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map((category) => (
              <Button
                key={category.id}
                variant={activeCategory === category.id ? 'default' : 'outline'}
                size="sm"
                onClick={() => setActiveCategory(category.id)}
                className={activeCategory === category.id 
                  ? 'bg-accent text-primary hover:bg-accent/90' 
                  : 'hover:bg-accent/10 hover:border-accent/50'}
              >
                {category.label}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Templates Grid */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="mb-8 flex items-center justify-between">
            <p className="text-muted-foreground">
              {isRTL ? 'عرض' : 'Showing'}{' '}
              <span className="font-semibold text-foreground">{filteredTemplates.length}</span>{' '}
              {isRTL ? 'قوالب' : 'templates'}
              {activeCategory !== 'all' && (
                <span> {isRTL ? 'في' : 'in'} <span className="text-accent font-medium">{categories.find(c => c.id === activeCategory)?.label}</span></span>
              )}
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredTemplates.map((template) => {
              const products = getProductsForTemplate(template.id);
              return (
                <Card key={template.id} className="relative group overflow-hidden border-border hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    {template.image ? (
                      <img
                        src={template.image}
                        alt={template.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                    ) : (
                      <div className="w-full h-full bg-primary flex items-center justify-center">
                        <span className="text-primary-foreground font-bold text-4xl">
                          {template.name.charAt(0)}
                        </span>
                      </div>
                    )}
                    
                    {/* Hover overlay with sample products */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                      {products.length > 0 && (
                        <div className="mb-3">
                          <p className="text-white/80 text-xs mb-2">
                            {isRTL ? 'منتجات نموذجية:' : 'Sample Products:'}
                          </p>
                          <div className="flex gap-1">
                            {products.slice(0, 4).map((p, idx) => (
                              <img 
                                key={idx}
                                src={p.image} 
                                alt={p.name}
                                className="w-10 h-10 rounded object-cover border border-white/30"
                              />
                            ))}
                            {products.length > 4 && (
                              <div className="w-10 h-10 rounded bg-white/20 flex items-center justify-center text-white text-xs">
                                +{products.length - 4}
                              </div>
                            )}
                          </div>
                        </div>
                      )}
                      <div className="flex gap-2">
                        <Button 
                          size="sm" 
                          variant="secondary" 
                          className="flex-1 gap-2 shadow-lg"
                          onClick={() => setPreviewTemplate(template)}
                        >
                          <Eye className="w-4 h-4" />
                          {isRTL ? 'معاينة' : 'Preview'}
                        </Button>
                        <Button asChild size="sm" className="flex-1 bg-accent text-primary hover:bg-accent/90 shadow-lg">
                          <Link to="/signup">{isRTL ? 'استخدام' : 'Use'}</Link>
                        </Button>
                      </div>
                    </div>
                    
                    {/* Badges */}
                    <div className="absolute top-2 start-2 flex gap-2">
                      {template.popular && (
                        <Badge className="bg-accent text-primary shadow-md">
                          <Star className="w-3 h-3 me-1 fill-current" />
                          {isRTL ? 'شائع' : 'Popular'}
                        </Badge>
                      )}
                    </div>
                  </div>
                  <CardContent className="p-4 bg-card">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="font-semibold text-foreground">
                        {isRTL && template.nameAr ? template.nameAr : template.name}
                      </h3>
                      {!isRTL && template.nameAr && (
                        <span className="text-sm text-muted-foreground font-arabic">{template.nameAr}</span>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground line-clamp-2 mb-2">{template.description}</p>
                    <div className="flex items-center justify-between">
                      <Badge variant="outline" className="text-xs capitalize border-border">
                        {template.category}
                      </Badge>
                      {products.length > 0 && (
                        <span className="text-xs text-muted-foreground flex items-center gap-1">
                          <ShoppingBag className="w-3 h-3" />
                          {products.length} {isRTL ? 'منتجات' : 'products'}
                        </span>
                      )}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-20 bg-primary">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-primary-foreground mb-4">
            {isRTL ? 'لم تجد ما تبحث عنه؟' : "Can't Find What You're Looking For?"}
          </h2>
          <p className="text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
            {isRTL 
              ? 'ابدأ من الصفر مع منشئ السحب والإفلات أو تواصل معنا للحصول على تصميم مخصص.'
              : 'Start from scratch with our drag-and-drop builder or contact us for a custom design.'}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-primary font-semibold shadow-lg">
              <Link to="/signup">{isRTL ? 'ابدأ من الصفر' : 'Start from Scratch'}</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="border-2 border-accent/50 text-accent hover:bg-accent/10 hover:border-accent">
              <Link to="/contact">{isRTL ? 'طلب تصميم مخصص' : 'Request Custom Design'}</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Template Preview Dialog */}
      <Dialog open={!!previewTemplate} onOpenChange={() => setPreviewTemplate(null)}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <div className="flex items-center justify-between">
              <div>
                <DialogTitle className="text-2xl font-bold flex items-center gap-3 text-foreground">
                  {isRTL && previewTemplate?.nameAr ? previewTemplate.nameAr : previewTemplate?.name}
                  {!isRTL && previewTemplate?.nameAr && (
                    <span className="text-lg font-normal text-muted-foreground font-arabic">
                      {previewTemplate.nameAr}
                    </span>
                  )}
                  {previewTemplate?.popular && (
                    <Badge className="bg-accent text-primary">
                      <Sparkles className="w-3 h-3 me-1" />
                      {isRTL ? 'شائع' : 'Popular'}
                    </Badge>
                  )}
                </DialogTitle>
                <p className="text-muted-foreground mt-1">{previewTemplate?.description}</p>
              </div>
            </div>
          </DialogHeader>
          
          {previewTemplate && (
            <>
              <TemplatePreview template={previewTemplate} />
              
              <div className="flex gap-4 mt-6 justify-center sticky bottom-0 bg-background pt-4 border-t border-border">
                <Button 
                  variant="outline" 
                  size="lg"
                  onClick={() => setPreviewTemplate(null)}
                  className="border-border"
                >
                  {isRTL ? 'إغلاق المعاينة' : 'Close Preview'}
                </Button>
                <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-primary font-semibold">
                  <Link to="/signup">
                    {isRTL ? 'استخدم هذا القالب' : 'Use This Template'}
                    <ExternalLink className="w-4 h-4 ms-2" />
                  </Link>
                </Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      <Footer />
    </div>
  );
};

export default TemplatesPage;
