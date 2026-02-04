import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Eye, ArrowRight, ExternalLink, Sparkles, ShoppingBag, Star } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { templateDesigns, TemplateDesign } from '@/data/templateDesigns';
import { TemplatePreview } from '@/components/templates/TemplatePreview';
import { getProductsForTemplate } from '@/data/templateProducts';

export const TemplatesSection = () => {
  const [previewTemplate, setPreviewTemplate] = useState<TemplateDesign | null>(null);

  // Show only first 6 templates (excluding scratch), prioritizing popular ones
  const displayTemplates = templateDesigns
    .filter(t => t.id !== 'scratch')
    .sort((a, b) => (b.popular ? 1 : 0) - (a.popular ? 1 : 0))
    .slice(0, 6);

  return (
    <section id="templates" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6">
            Ready-Made Templates for
            <span className="bg-gradient-primary bg-clip-text text-transparent"> Every Business</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
            Choose from professionally designed templates with matching products included. Each template is fully customizable and mobile-ready.
          </p>
          <Button variant="outline" size="lg" asChild>
            <Link to="/templates">
              View All Templates
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </Button>
        </div>

        {/* Templates Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {displayTemplates.map((template) => {
            const products = getProductsForTemplate(template.id);
            return (
              <Card 
                key={template.id} 
                className="relative group overflow-hidden hover:shadow-strong transition-all duration-medium hover:-translate-y-2"
              >
                <div className="relative overflow-hidden">
                  {template.image ? (
                    <img
                      src={template.image}
                      alt={template.name}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-medium"
                    />
                  ) : (
                    <div className="w-full h-48 bg-gradient-primary flex items-center justify-center">
                      <span className="text-primary-foreground font-bold text-4xl">
                        {template.name.charAt(0)}
                      </span>
                    </div>
                  )}
                  
                  {/* Hover overlay with sample products */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-medium flex flex-col justify-end p-4">
                    {products.length > 0 && (
                      <div className="mb-3">
                        <p className="text-white/80 text-xs mb-2">Sample Products:</p>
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
                    <Button 
                      size="sm" 
                      className="bg-card text-foreground hover:bg-card/90"
                      onClick={() => setPreviewTemplate(template)}
                    >
                      <Eye className="w-4 h-4 me-2" />
                      Preview Template
                    </Button>
                  </div>
                  
                  {/* Badges */}
                  <div className="absolute top-3 start-3 flex gap-2">
                    <Badge className="bg-accent text-accent-foreground capitalize">
                      {template.category}
                    </Badge>
                    {template.popular && (
                      <Badge className="bg-secondary text-secondary-foreground">
                        <Star className="w-3 h-3 me-1" />
                        Popular
                      </Badge>
                    )}
                  </div>
                </div>
                
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-xl font-semibold text-foreground">
                      {template.name}
                    </h3>
                    <span className="text-sm text-muted-foreground font-arabic">
                      {template.nameAr}
                    </span>
                  </div>
                  <p className="text-muted-foreground mb-4 line-clamp-2">
                    {template.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <ShoppingBag className="w-4 h-4" />
                      {products.length} sample products
                    </div>
                    <Button 
                      size="sm" 
                      variant="ghost"
                      onClick={() => setPreviewTemplate(template)}
                    >
                      <Eye className="w-4 h-4 mr-1" />
                      Preview
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Template Preview Dialog */}
      <Dialog open={!!previewTemplate} onOpenChange={() => setPreviewTemplate(null)}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <div className="flex items-center justify-between">
              <div>
                <DialogTitle className="text-2xl font-bold flex items-center gap-3">
                  {previewTemplate?.name}
                  <span className="text-lg font-normal text-muted-foreground font-arabic">
                    {previewTemplate?.nameAr}
                  </span>
                  {previewTemplate?.popular && (
                    <Badge className="bg-accent text-accent-foreground">
                      <Sparkles className="w-3 h-3 mr-1" />
                      Popular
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
              
              <div className="flex gap-4 mt-6 justify-center sticky bottom-0 bg-background pt-4 border-t">
                <Button 
                  variant="outline" 
                  size="lg"
                  onClick={() => setPreviewTemplate(null)}
                >
                  Close Preview
                </Button>
                <Button asChild size="lg" className="bg-gradient-primary hover:opacity-90">
                  <Link to="/signup">
                    Use This Template
                    <ExternalLink className="w-4 h-4 ml-2" />
                  </Link>
                </Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
};
