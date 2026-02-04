import { useState } from 'react';
import { SidebarProvider } from '@/components/ui/sidebar';
import { AppSidebar } from '@/components/AppSidebar';
import { DashboardHeader } from '@/components/DashboardHeader';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { 
  Search, 
  Eye, 
  Star,
  Filter,
  Grid3X3,
  List,
  Coffee,
  ShoppingBag,
  Store,
  Laptop,
  Wrench,
  Sparkles,
  ExternalLink,
  Shirt
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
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
import { templateDesigns, TemplateDesign, getTemplateById } from '@/data/templateDesigns';
import { TemplatePreview } from '@/components/templates/TemplatePreview';
import { getProductsForTemplate } from '@/data/templateProducts';
import { useLanguage } from '@/contexts/LanguageContext';
import { useUserStorage, STORAGE_KEYS } from '@/hooks/useUserStorage';
import { useUserSettings } from '@/hooks/useUserSettings';

const Templates = () => {
  const { t, isRTL } = useLanguage();
  const { setItem, isReady: storageReady } = useUserStorage();
  const { settings } = useUserSettings();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [previewTemplate, setPreviewTemplate] = useState<TemplateDesign | null>(null);
  const [confirmDialogOpen, setConfirmDialogOpen] = useState(false);
  const [pendingTemplateId, setPendingTemplateId] = useState<string | null>(null);
  const navigate = useNavigate();

  const categories = [
    { id: 'all', name: t('templates.allTemplates'), icon: Grid3X3 },
    { id: 'retail', name: t('templates.retailShops'), icon: Store },
    { id: 'food', name: t('templates.foodCafe'), icon: Coffee },
    { id: 'fashion', name: t('templates.fashion'), icon: Shirt },
    { id: 'electronics', name: t('templates.electronics'), icon: Laptop },
    { id: 'services', name: t('templates.services'), icon: Wrench },
  ];

  // Filter out the blank template
  const displayTemplates = templateDesigns.filter(t => t.id !== 'scratch');

  const filteredTemplates = displayTemplates.filter(template => {
    const matchesSearch = template.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         template.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         template.nameAr.includes(searchQuery);
    const matchesCategory = selectedCategory === 'all' || template.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleUseTemplate = (templateId: string) => {
    // Show confirmation dialog before applying template
    setPendingTemplateId(templateId);
    setConfirmDialogOpen(true);
  };

  const confirmTemplateSelection = () => {
    if (pendingTemplateId && storageReady) {
      const template = getTemplateById(pendingTemplateId);
      if (template) {
        // Use store name from settings, or template name as fallback
        const websiteName = settings.storeName && settings.storeName !== 'My Store' 
          ? settings.storeName 
          : template.name;
        
        // Create website data from template and save to user storage
        const websiteData = {
          id: Math.random().toString(36).substr(2, 9),
          name: websiteName,
          templateId: template.id,
          sections: template.sections,
          productsSections: template.productsSections,
          aboutSections: template.aboutSections,
          contactSections: template.contactSections,
          theme: template.theme,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        };
        setItem(STORAGE_KEYS.WEBSITE_DRAFT, websiteData);
      }
      navigate('/dashboard/builder');
    }
    setConfirmDialogOpen(false);
    setPendingTemplateId(null);
  };

  const cancelTemplateSelection = () => {
    setConfirmDialogOpen(false);
    setPendingTemplateId(null);
  };

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-background">
        <AppSidebar />
        <div className="flex-1">
          <DashboardHeader />
          
          <main className="p-6">
            {/* Header */}
            <div className={`mb-8 ${isRTL ? 'text-end' : 'text-start'}`}>
              <h1 className="text-2xl font-bold text-foreground mb-2">{t('templates.pageTitle')}</h1>
              <p className="text-muted-foreground">{t('templates.pageSubtitle')}</p>
            </div>

            {/* Filters */}
            <div className={`flex flex-col lg:flex-row gap-4 mb-8 ${isRTL ? 'lg:flex-row-reverse' : ''}`}>
              <div className="flex-1">
                <div className="relative">
                  <Search className={`absolute ${isRTL ? 'right-3' : 'left-3'} top-1/2 transform -translate-y-1/2 text-muted-foreground`} size={16} />
                  <Input
                    placeholder={t('templates.searchPlaceholder')}
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className={isRTL ? 'pr-10' : 'pl-10'}
                    dir={isRTL ? 'rtl' : 'ltr'}
                  />
                </div>
              </div>
              
              <div className={`flex items-center gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
                <Button variant="outline" size="sm">
                  <Filter size={16} className={isRTL ? 'ms-2' : 'me-2'} />
                  {t('templates.filter')}
                </Button>
                
                <div className="flex bg-muted rounded-lg p-1">
                  <Button
                    variant={viewMode === 'grid' ? 'default' : 'ghost'}
                    size="sm"
                    onClick={() => setViewMode('grid')}
                    className="h-8 px-3"
                  >
                    <Grid3X3 size={16} />
                  </Button>
                  <Button
                    variant={viewMode === 'list' ? 'default' : 'ghost'}
                    size="sm"
                    onClick={() => setViewMode('list')}
                    className="h-8 px-3"
                  >
                    <List size={16} />
                  </Button>
                </div>
              </div>
            </div>

            <div className={`flex gap-8 ${isRTL ? 'flex-row-reverse' : ''}`}>
              {/* Categories Sidebar */}
              <div className="w-64 space-y-2 hidden lg:block">
                <h3 className={`font-semibold text-foreground mb-3 ${isRTL ? 'text-end' : 'text-start'}`}>{t('templates.categories')}</h3>
                {categories.map((category) => (
                  <Button
                    key={category.id}
                    variant={selectedCategory === category.id ? 'default' : 'ghost'}
                    className={`w-full ${isRTL ? 'justify-end flex-row-reverse' : 'justify-start'}`}
                    onClick={() => setSelectedCategory(category.id)}
                  >
                    <category.icon size={16} className={isRTL ? 'ms-2' : 'me-2'} />
                    {category.name}
                  </Button>
                ))}
              </div>

              {/* Templates Grid */}
              <div className="flex-1">
                <div className={`flex justify-between items-center mb-6 ${isRTL ? 'flex-row-reverse' : ''}`}>
                  <p className="text-muted-foreground">
                    {filteredTemplates.length} {filteredTemplates.length !== 1 ? t('templates.templatesFound') : t('templates.templateFound')}
                  </p>
                  <select className={`p-2 border border-border rounded-lg bg-background text-sm ${isRTL ? 'text-end' : 'text-start'}`}>
                    <option>{t('templates.mostPopular')}</option>
                    <option>{t('templates.newest')}</option>
                    <option>{t('templates.aToZ')}</option>
                  </select>
                </div>

                {viewMode === 'grid' ? (
                  <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
                    {filteredTemplates.map((template) => {
                      const products = getProductsForTemplate(template.id);
                      return (
                        <Card key={template.id} className="relative overflow-hidden hover:shadow-lg transition-all duration-300 group">
                          {template.popular && (
                            <div className={`absolute top-4 ${isRTL ? 'right-4' : 'left-4'} z-10`}>
                              <Badge className="bg-accent text-accent-foreground">
                                <Star size={12} className="me-1" />
                                {t('templates.popular')}
                              </Badge>
                            </div>
                          )}
                          
                          <div className="relative overflow-hidden aspect-[4/3]">
                            {template.image ? (
                              <img 
                                src={template.image} 
                                alt={template.name}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                              />
                            ) : (
                              <div className="w-full h-full bg-gradient-primary flex items-center justify-center">
                                <span className="text-primary-foreground font-bold text-4xl">
                                  {template.name.charAt(0)}
                                </span>
                              </div>
                            )}
                            
                            {/* Hover overlay with sample products */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-4">
                              {products.length > 0 && (
                                <div className="mb-3">
                                  <p className="text-white/80 text-xs mb-2">{t('templates.sampleProducts')}</p>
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
                                variant="secondary" 
                                size="sm"
                                className="w-full"
                                onClick={() => setPreviewTemplate(template)}
                              >
                                <Eye size={16} className={isRTL ? 'ms-2' : 'me-2'} />
                                {t('templates.previewTemplate')}
                              </Button>
                            </div>
                          </div>

                          <CardContent className="p-4">
                            <div className={`flex items-center justify-between mb-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
                              <h3 className="font-semibold text-foreground">{isRTL ? template.nameAr : template.name}</h3>
                              <span className="text-sm text-muted-foreground font-arabic">{isRTL ? template.name : template.nameAr}</span>
                            </div>
                            
                            <p className={`text-sm text-muted-foreground mb-3 line-clamp-2 ${isRTL ? 'text-end' : 'text-start'}`}>
                              {template.description}
                            </p>
                            
                            <div className={`flex items-center justify-between ${isRTL ? 'flex-row-reverse' : ''}`}>
                              <Badge variant="outline" className="text-xs capitalize">
                                {template.category}
                              </Badge>
                              {products.length > 0 && (
                                <span className="text-xs text-muted-foreground">
                                  <ShoppingBag size={12} className={`inline ${isRTL ? 'ms-1' : 'me-1'}`} />
                                  {products.length} {t('templates.products')}
                                </span>
                              )}
                            </div>
                          </CardContent>

                          <CardFooter className={`p-4 pt-0 flex gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
                            <Button 
                              variant="outline" 
                              size="sm" 
                              className="flex-1"
                              onClick={() => setPreviewTemplate(template)}
                            >
                              <Eye size={16} className={isRTL ? 'ms-2' : 'me-2'} />
                              {t('templates.preview')}
                            </Button>
                            <Button 
                              size="sm" 
                              className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground"
                              onClick={() => handleUseTemplate(template.id)}
                            >
                              {t('templates.useTemplate')}
                            </Button>
                          </CardFooter>
                        </Card>
                      );
                    })}
                  </div>
                ) : (
                  <div className="space-y-4">
                    {filteredTemplates.map((template) => {
                      const products = getProductsForTemplate(template.id);
                      return (
                        <Card key={template.id} className="relative p-4">
                          <div className={`flex gap-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
                            <div className="w-48 h-32 rounded-lg overflow-hidden flex-shrink-0 relative group">
                              {template.image ? (
                                <img 
                                  src={template.image} 
                                  alt={template.name}
                                  className="w-full h-full object-cover"
                                />
                              ) : (
                                <div className="w-full h-full bg-gradient-primary flex items-center justify-center">
                                  <span className="text-primary-foreground font-bold text-2xl">
                                    {template.name.charAt(0)}
                                  </span>
                                </div>
                              )}
                              
                              {/* Theme color dots */}
                              <div className={`absolute bottom-2 ${isRTL ? 'right-2' : 'left-2'} flex gap-1`}>
                                <div 
                                  className="w-4 h-4 rounded-full border-2 border-white shadow"
                                  style={{ backgroundColor: template.theme.primaryColor }}
                                />
                                <div 
                                  className="w-4 h-4 rounded-full border-2 border-white shadow"
                                  style={{ backgroundColor: template.theme.accentColor }}
                                />
                              </div>
                            </div>
                            
                            <div className={`flex-1 ${isRTL ? 'text-end' : 'text-start'}`}>
                              <div className={`flex items-start justify-between mb-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
                                <div className={`flex items-center gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
                                  <h3 className="font-semibold text-foreground">{isRTL ? template.nameAr : template.name}</h3>
                                  <span className="text-sm text-muted-foreground font-arabic">{isRTL ? template.name : template.nameAr}</span>
                                  {template.popular && (
                                    <Badge className="bg-accent text-accent-foreground">
                                      <Star size={12} className="me-1" />
                                      {t('templates.popular')}
                                    </Badge>
                                  )}
                                </div>
                              </div>
                              
                              <p className="text-muted-foreground mb-3">{template.description}</p>
                              
                              {/* Sample products preview */}
                              {products.length > 0 && (
                                <div className={`flex items-center gap-2 mb-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
                                  <span className="text-xs text-muted-foreground">{t('templates.products')}:</span>
                                  <div className="flex gap-1">
                                    {products.slice(0, 6).map((p, idx) => (
                                      <img 
                                        key={idx}
                                        src={p.image} 
                                        alt={p.name}
                                        className="w-8 h-8 rounded object-cover"
                                        title={p.name}
                                      />
                                    ))}
                                    {products.length > 6 && (
                                      <div className="w-8 h-8 rounded bg-muted flex items-center justify-center text-xs">
                                        +{products.length - 6}
                                      </div>
                                    )}
                                  </div>
                                </div>
                              )}
                              
                              <div className={`flex items-center justify-between ${isRTL ? 'flex-row-reverse' : ''}`}>
                                <div className={`flex gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
                                  <Badge variant="outline" className="text-xs capitalize">
                                    {template.category}
                                  </Badge>
                                  <Badge variant="secondary" className="text-xs">
                                    {template.sections.length} {t('templates.sections')}
                                  </Badge>
                                </div>
                                
                                <div className={`flex gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
                                  <Button 
                                    variant="outline" 
                                    size="sm"
                                    onClick={() => setPreviewTemplate(template)}
                                  >
                                    <Eye size={16} className={isRTL ? 'ms-2' : 'me-2'} />
                                    {t('templates.preview')}
                                  </Button>
                                  <Button 
                                    size="sm" 
                                    className="bg-primary hover:bg-primary/90 text-primary-foreground"
                                    onClick={() => handleUseTemplate(template.id)}
                                  >
                                    {t('templates.useTemplate')}
                                  </Button>
                                </div>
                              </div>
                            </div>
                          </div>
                        </Card>
                      );
                    })}
                  </div>
                )}

                {filteredTemplates.length === 0 && (
                  <div className="text-center py-12">
                    <Grid3X3 className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-foreground mb-2">{t('templates.noTemplatesFound')}</h3>
                    <p className="text-muted-foreground mb-4">{t('templates.tryAdjusting')}</p>
                    <Button variant="outline" onClick={() => {
                      setSearchQuery('');
                      setSelectedCategory('all');
                    }}>
                      {t('templates.clearFilters')}
                    </Button>
                  </div>
                )}
              </div>
            </div>
          </main>
        </div>
      </div>

      {/* Template Preview Dialog */}
      <Dialog open={!!previewTemplate} onOpenChange={() => setPreviewTemplate(null)}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <div className={`flex items-center justify-between ${isRTL ? 'flex-row-reverse' : ''}`}>
              <div>
                <DialogTitle className={`text-2xl font-bold flex items-center gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
                  {isRTL ? previewTemplate?.nameAr : previewTemplate?.name}
                  <span className="text-lg font-normal text-muted-foreground font-arabic">
                    {isRTL ? previewTemplate?.name : previewTemplate?.nameAr}
                  </span>
                  {previewTemplate?.popular && (
                    <Badge className="bg-accent text-accent-foreground">
                      <Sparkles className="w-3 h-3 me-1" />
                      {t('templates.popular')}
                    </Badge>
                  )}
                </DialogTitle>
                <p className={`text-muted-foreground mt-1 ${isRTL ? 'text-end' : 'text-start'}`}>{previewTemplate?.description}</p>
              </div>
            </div>
          </DialogHeader>
          
          {previewTemplate && (
            <>
              <TemplatePreview template={previewTemplate} />
              
              <div className={`flex gap-4 mt-6 justify-center sticky bottom-0 bg-background pt-4 border-t ${isRTL ? 'flex-row-reverse' : ''}`}>
                <Button 
                  variant="outline" 
                  size="lg"
                  onClick={() => setPreviewTemplate(null)}
                >
                  {t('templates.closePreview')}
                </Button>
                <Button 
                  size="lg" 
                  className="bg-primary hover:bg-primary/90 text-primary-foreground"
                  onClick={() => {
                    handleUseTemplate(previewTemplate.id);
                  }}
                >
                  {t('templates.useThisTemplate')}
                  <ExternalLink className={`w-4 h-4 ${isRTL ? 'me-2' : 'ms-2'}`} />
                </Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Confirmation Dialog */}
      <AlertDialog open={confirmDialogOpen} onOpenChange={setConfirmDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              {isRTL ? 'تأكيد تغيير القالب' : 'Confirm Template Change'}
            </AlertDialogTitle>
            <AlertDialogDescription>
              {isRTL 
                ? 'هل أنت متأكد من استخدام هذا القالب؟ سيؤدي هذا إلى استبدال جميع التعديلات التي أجريتها على المُنشئ.'
                : 'Are you sure you want to use this template? This will replace any edits you\'ve made in the builder.'}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className={isRTL ? 'flex-row-reverse' : ''}>
            <AlertDialogCancel onClick={cancelTemplateSelection}>
              {isRTL ? 'إلغاء' : 'Cancel'}
            </AlertDialogCancel>
            <AlertDialogAction 
              onClick={confirmTemplateSelection}
              className="bg-accent hover:bg-accent/90 text-primary"
            >
              {isRTL ? 'نعم، استخدم القالب' : 'Yes, Use Template'}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </SidebarProvider>
  );
};

export default Templates;