import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, ArrowRight, Check, Eye, Layout, ShoppingBag, Coffee, Shirt, Monitor, Wrench, FileX, Sparkles, ExternalLink } from 'lucide-react';
import { LanguageToggle } from '@/components/LanguageToggle';
import { useToast } from '@/hooks/use-toast';
import { templateDesigns, getTemplateById, TemplateDesign } from '@/data/templateDesigns';
import { useLanguage } from '@/contexts/LanguageContext';
import { useUserStorage, STORAGE_KEYS } from '@/hooks/useUserStorage';
import { TemplatePreview } from '@/components/templates/TemplatePreview';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

const OnboardingTemplates = () => {
  const { t, isRTL } = useLanguage();
  const { getItem, setItem, isReady: storageReady } = useUserStorage();
  const [selectedTemplate, setSelectedTemplate] = useState<string | null>(null);
  const [previewTemplate, setPreviewTemplate] = useState<TemplateDesign | null>(null);
  const navigate = useNavigate();
  const { toast } = useToast();

  // Check if user already has a website (user-scoped)
  useEffect(() => {
    if (!storageReady) return;
    
    const savedWebsites = getItem<any[]>(STORAGE_KEYS.USER_WEBSITES);
    if (savedWebsites && savedWebsites.length > 0) {
      toast({
        title: t('onboarding.websiteExists'),
        description: t('onboarding.websiteExistsDesc'),
      });
      navigate('/dashboard/websites');
    }
  }, [storageReady, navigate, toast, t, getItem]);

  const categories = [
    { id: 'all', label: t('templates.allTemplates'), icon: Layout },
    { id: 'blank', label: t('templates.blank'), icon: FileX },
    { id: 'retail', label: t('templates.retail'), icon: ShoppingBag },
    { id: 'food', label: t('templates.foodCafe'), icon: Coffee },
    { id: 'fashion', label: t('templates.fashion'), icon: Shirt },
    { id: 'electronics', label: t('templates.electronics'), icon: Monitor },
    { id: 'services', label: t('templates.services'), icon: Wrench },
  ];

  const [activeCategory, setActiveCategory] = useState('all');

  const filteredTemplates = activeCategory === 'all' 
    ? templateDesigns 
    : templateDesigns.filter(t => t.category === activeCategory);

  const handlePreview = (e: React.MouseEvent, template: TemplateDesign) => {
    e.stopPropagation();
    if (template.id !== 'scratch') {
      setPreviewTemplate(template);
    }
  };

  const handleContinue = () => {
    if (!selectedTemplate) {
      toast({
        title: t('onboarding.pleaseSelectTemplate'),
        description: t('onboarding.selectTemplateDesc'),
        variant: "destructive",
      });
      return;
    }

    const template = getTemplateById(selectedTemplate);
    if (template) {
      // Create website data from template
      const websiteData = {
        id: Math.random().toString(36).substr(2, 9),
        name: template.id === 'scratch' ? 'My Website' : template.name,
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

    navigate('/onboarding/store-setup');
  };

  const BackIcon = isRTL ? ArrowRight : ArrowLeft;

  return (
    <div className="min-h-screen bg-gradient-hero">
      <div className="container mx-auto px-4 py-8">
        {/* Progress Steps */}
        <div className={`flex items-center justify-center mb-8 ${isRTL ? 'flex-row-reverse' : ''}`}>
          <div className={`flex items-center gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
            <div className="w-8 h-8 rounded-full bg-secondary text-secondary-foreground flex items-center justify-center text-sm font-medium">
              <Check size={16} />
            </div>
            <span className="text-sm text-muted-foreground">{t('onboarding.account')}</span>
          </div>
          <div className="w-12 h-0.5 bg-secondary mx-2" />
          <div className={`flex items-center gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
            <div className="w-8 h-8 rounded-full bg-secondary text-secondary-foreground flex items-center justify-center text-sm font-medium">
              <Check size={16} />
            </div>
            <span className="text-sm text-muted-foreground">{t('onboarding.payment')}</span>
          </div>
          <div className="w-12 h-0.5 bg-secondary mx-2" />
          <div className={`flex items-center gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
            <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-medium">3</div>
            <span className="text-sm font-medium text-foreground">{t('onboarding.template')}</span>
          </div>
          <div className="w-12 h-0.5 bg-border mx-2" />
          <div className={`flex items-center gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
            <div className="w-8 h-8 rounded-full bg-muted text-muted-foreground flex items-center justify-center text-sm font-medium">4</div>
            <span className="text-sm text-muted-foreground">{t('onboarding.storeInfo')}</span>
          </div>
        </div>

        {/* Header */}
        <div className={`flex items-center justify-between mb-8 ${isRTL ? 'flex-row-reverse' : ''}`}>
          <div className={isRTL ? 'text-end' : 'text-start'}>
            <Link to="/payment" className={`inline-flex items-center gap-2 mb-2 text-muted-foreground hover:text-foreground transition-colors ${isRTL ? 'flex-row-reverse' : ''}`}>
              <BackIcon size={16} />
              {t('onboarding.backToPayment')}
            </Link>
            <h1 className="text-3xl font-bold text-foreground">{t('onboarding.chooseTemplate')}</h1>
            <p className="text-muted-foreground">{t('onboarding.chooseTemplateSubtitle')}</p>
          </div>
          <LanguageToggle />
        </div>

        {/* Category Filter */}
        <div className={`flex flex-wrap gap-2 mb-8 ${isRTL ? 'flex-row-reverse' : ''}`}>
          {categories.map((category) => (
            <Button
              key={category.id}
              variant={activeCategory === category.id ? "default" : "outline"}
              className={`${activeCategory === category.id ? "bg-gradient-primary" : ""} ${isRTL ? 'flex-row-reverse' : ''}`}
              onClick={() => setActiveCategory(category.id)}
            >
              <category.icon className={`w-4 h-4 ${isRTL ? 'ms-2' : 'me-2'}`} />
              {category.label}
            </Button>
          ))}
        </div>

        {/* Templates Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {filteredTemplates.map((template) => (
            <Card 
              key={template.id}
              className={`cursor-pointer transition-all duration-300 hover:shadow-medium overflow-hidden group ${
                selectedTemplate === template.id 
                  ? 'ring-2 ring-primary shadow-medium' 
                  : 'hover:-translate-y-1'
              }`}
              onClick={() => setSelectedTemplate(template.id)}
            >
              <div className="relative aspect-[4/3] bg-muted">
                {template.id === 'scratch' ? (
                  <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-muted to-muted/50">
                    <div className="text-center">
                      <FileX className="w-12 h-12 mx-auto text-muted-foreground mb-2" />
                      <p className="text-sm text-muted-foreground">{t('templates.emptyCanvas')}</p>
                    </div>
                  </div>
                ) : (
                  <img 
                    src={template.image} 
                    alt={template.name}
                    className="w-full h-full object-cover"
                  />
                )}
                {template.popular && (
                  <Badge className={`absolute top-2 ${isRTL ? 'left-2' : 'right-2'} bg-secondary text-secondary-foreground`}>
                    {t('templates.popular')}
                  </Badge>
                )}
                {selectedTemplate === template.id && (
                  <div className="absolute inset-0 bg-primary/20 flex items-center justify-center">
                    <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center">
                      <Check size={24} />
                    </div>
                  </div>
                )}
                {template.id !== 'scratch' && (
                  <div className={`absolute bottom-2 ${isRTL ? 'left-2' : 'right-2'} opacity-0 group-hover:opacity-100 transition-opacity`}>
                    <Button 
                      size="sm" 
                      variant="secondary"
                      onClick={(e) => handlePreview(e, template)}
                    >
                      <Eye className={`w-4 h-4 ${isRTL ? 'ms-1' : 'me-1'}`} />
                      {t('templates.preview')}
                    </Button>
                  </div>
                )}
              </div>
              <CardContent className="p-4">
                <div className={`flex items-center justify-between mb-1 ${isRTL ? 'flex-row-reverse' : ''}`}>
                  <h3 className="font-semibold text-foreground">{isRTL ? template.nameAr : template.name}</h3>
                  {template.nameAr && template.id !== 'scratch' && (
                    <span className="text-sm text-muted-foreground font-arabic">{isRTL ? template.name : template.nameAr}</span>
                  )}
                </div>
                <p className={`text-sm text-muted-foreground ${isRTL ? 'text-end' : 'text-start'}`}>
                  {template.description || (template.id === 'scratch' ? t('templates.buildYourOwn') : template.category)}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Continue Button */}
        <div className="flex justify-center">
          <Button 
            onClick={handleContinue}
            className="h-12 px-8 bg-gradient-primary hover:opacity-90 text-lg"
            disabled={!selectedTemplate}
          >
            {t('onboarding.continueToStoreSetup')}
          </Button>
        </div>
      </div>

      {/* Template Preview Dialog */}
      <Dialog open={!!previewTemplate} onOpenChange={(open) => !open && setPreviewTemplate(null)}>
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
                  {t('templates.close')}
                </Button>
                <Button 
                  size="lg" 
                  className="bg-primary hover:bg-primary/90 text-primary-foreground"
                  onClick={() => {
                    setSelectedTemplate(previewTemplate.id);
                    setPreviewTemplate(null);
                  }}
                >
                  <Check className={`w-4 h-4 ${isRTL ? 'ms-2' : 'me-2'}`} />
                  {t('templates.selectTemplate')}
                </Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default OnboardingTemplates;