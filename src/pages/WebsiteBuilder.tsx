import { useState, useCallback, useEffect } from 'react';
import { SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar';
import { AppSidebar } from '@/components/AppSidebar';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { 
  Save, 
  Eye, 
  Smartphone, 
  Monitor, 
  Undo, 
  Redo, 
  Settings,
  Palette,
  Layout,
  Globe,
  ArrowLeft,
  Home,
  ShoppingBag,
  Info,
  Mail
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useToast } from '@/hooks/use-toast';
import { useLanguage } from '@/contexts/LanguageContext';
import { SectionData, SectionType, ThemeSettings, defaultSectionProps, defaultTheme, sectionMetadata, PageView, getDefaultPageSections, isFixedLayoutPage } from '@/types/builder';
import { BuilderCanvas, SectionsList, PropertyEditor, StyleEditor } from '@/components/builder';
import { useUserStorage, STORAGE_KEYS } from '@/hooks/useUserStorage';
import { useUserSettings } from '@/hooks/useUserSettings';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';



const WebsiteBuilder = () => {
  const { t, isRTL } = useLanguage();
  const { getItem, setItem, isReady: storageReady, userId } = useUserStorage();
  const { settings } = useUserSettings();
  const [selectedDevice, setSelectedDevice] = useState<'desktop' | 'mobile'>('desktop');
  const [selectedTool, setSelectedTool] = useState<'layout' | 'style'>('layout');
  const [isPreviewMode, setIsPreviewMode] = useState(false);
  const [currentPage, setCurrentPage] = useState<PageView>('home');
  const [sections, setSections] = useState<SectionData[]>([]);
  const [selectedSectionId, setSelectedSectionId] = useState<string | null>(null);
  const [theme, setTheme] = useState<ThemeSettings>(defaultTheme);

  const [websiteId, setWebsiteId] = useState<string | null>(null);
  const [websiteName, setWebsiteName] = useState<string>('My Website');
  const [websiteCreatedAt, setWebsiteCreatedAt] = useState<string | null>(null);

  const [isLoaded, setIsLoaded] = useState(false);
  
  // Page-specific sections (initialized with defaults)
  const [productsSections, setProductsSections] = useState<SectionData[]>(() => getDefaultPageSections('products'));
  const [aboutSections, setAboutSections] = useState<SectionData[]>(() => getDefaultPageSections('about'));
  const [contactSections, setContactSections] = useState<SectionData[]>(() => getDefaultPageSections('contact'));
  
  // Undo/Redo history management
  interface HistoryState {
    sections: SectionData[];
    productsSections: SectionData[];
    aboutSections: SectionData[];
    contactSections: SectionData[];
  }
  const [history, setHistory] = useState<HistoryState[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [isUndoRedo, setIsUndoRedo] = useState(false);
  
  const { toast } = useToast();

  // Save state to history (called after any change)
  const saveToHistory = useCallback(() => {
    if (isUndoRedo) return;
    
    const currentState: HistoryState = {
      sections: JSON.parse(JSON.stringify(sections)),
      productsSections: JSON.parse(JSON.stringify(productsSections)),
      aboutSections: JSON.parse(JSON.stringify(aboutSections)),
      contactSections: JSON.parse(JSON.stringify(contactSections)),
    };
    
    setHistory(prev => {
      // Remove any future states if we're not at the end
      const newHistory = prev.slice(0, historyIndex + 1);
      // Add current state and limit history to 50 items
      return [...newHistory, currentState].slice(-50);
    });
    setHistoryIndex(prev => Math.min(prev + 1, 49));
  }, [sections, productsSections, aboutSections, contactSections, historyIndex, isUndoRedo]);

  // Undo function
  const handleUndo = useCallback(() => {
    if (historyIndex <= 0) {
      toast({ title: isRTL ? 'لا يوجد تراجع متاح' : 'Nothing to undo' });
      return;
    }
    
    setIsUndoRedo(true);
    const prevState = history[historyIndex - 1];
    setSections(prevState.sections);
    setProductsSections(prevState.productsSections);
    setAboutSections(prevState.aboutSections);
    setContactSections(prevState.contactSections);
    setHistoryIndex(prev => prev - 1);
    setTimeout(() => setIsUndoRedo(false), 100);
    toast({ title: isRTL ? 'تم التراجع' : 'Undo' });
  }, [history, historyIndex, toast, isRTL]);

  // Redo function
  const handleRedo = useCallback(() => {
    if (historyIndex >= history.length - 1) {
      toast({ title: isRTL ? 'لا يوجد إعادة متاحة' : 'Nothing to redo' });
      return;
    }
    
    setIsUndoRedo(true);
    const nextState = history[historyIndex + 1];
    setSections(nextState.sections);
    setProductsSections(nextState.productsSections);
    setAboutSections(nextState.aboutSections);
    setContactSections(nextState.contactSections);
    setHistoryIndex(prev => prev + 1);
    setTimeout(() => setIsUndoRedo(false), 100);
    toast({ title: isRTL ? 'تم الإعادة' : 'Redo' });
  }, [history, historyIndex, toast, isRTL]);

  // Track changes to save to history
  useEffect(() => {
    if (isLoaded && !isUndoRedo) {
      saveToHistory();
    }
  }, [sections, productsSections, aboutSections, contactSections, isLoaded]);

  // Load saved website data on mount (user-scoped)
  useEffect(() => {
    if (!storageReady) return;
    
    const savedData = getItem<any>(STORAGE_KEYS.WEBSITE_DRAFT);
    if (savedData) {
      if (savedData.id) setWebsiteId(savedData.id);
      if (savedData.name) setWebsiteName(savedData.name);
      if (savedData.createdAt) setWebsiteCreatedAt(savedData.createdAt);

      if (savedData.sections?.length > 0) {
        setSections(savedData.sections);
      }
      if (savedData.productsSections?.length > 0) {
        setProductsSections(savedData.productsSections);
      }
      if (savedData.aboutSections?.length > 0) {
        setAboutSections(savedData.aboutSections);
      }
      if (savedData.contactSections?.length > 0) {
        setContactSections(savedData.contactSections);
      }
      if (savedData.theme) {
        setTheme(savedData.theme);
      }
    }
    // If no saved data exists, the builder stays empty - user must choose a template
    setIsLoaded(true);
  }, [storageReady, userId, getItem]);

  // Initialize history with first state after load
  useEffect(() => {
    if (isLoaded && history.length === 0) {
      const initialState: HistoryState = {
        sections: JSON.parse(JSON.stringify(sections)),
        productsSections: JSON.parse(JSON.stringify(productsSections)),
        aboutSections: JSON.parse(JSON.stringify(aboutSections)),
        contactSections: JSON.parse(JSON.stringify(contactSections)),
      };
      setHistory([initialState]);
      setHistoryIndex(0);
    }
  }, [isLoaded]);

  // Sync website name with settings store name
  useEffect(() => {
    if (settings.storeName && settings.storeName !== 'My Store' && isLoaded) {
      setWebsiteName(settings.storeName);
    }
  }, [settings.storeName, isLoaded]);

  // Get header and footer from home sections (they are global)
  const globalHeader = sections.find(s => s.type === 'header');
  const globalFooter = sections.find(s => s.type === 'footer');

  // Get current page sections based on selected page
  const getCurrentSections = () => {
    switch (currentPage) {
      case 'products': return productsSections;
      case 'about': return aboutSections;
      case 'contact': return contactSections;
      default: return sections;
    }
  };

  const setCurrentSections = (updater: (prev: SectionData[]) => SectionData[]) => {
    switch (currentPage) {
      case 'products': 
        setProductsSections(updater);
        break;
      case 'about': 
        setAboutSections(updater);
        break;
      case 'contact': 
        setContactSections(updater);
        break;
      default: 
        setSections(updater);
    }
  };

  // For non-home pages, combine global header/footer with page content
  const getDisplaySections = (): SectionData[] => {
    if (currentPage === 'home') {
      return sections;
    }
    
    const pageSections = getCurrentSections();
    const result: SectionData[] = [];
    
    // Add global header at the start if exists
    if (globalHeader) {
      result.push({ ...globalHeader, order: -1 });
    }
    
    // Add page-specific sections
    result.push(...pageSections.map((s, i) => ({ ...s, order: i })));
    
    // Add global footer at the end if exists
    if (globalFooter) {
      result.push({ ...globalFooter, order: 999 });
    }
    
    return result;
  };

  const currentSections = getCurrentSections();
  const displaySections = getDisplaySections();
  const selectedSection = [...sections, ...productsSections, ...aboutSections, ...contactSections]
    .find(s => s.id === selectedSectionId);

  const pageOptions = [
    { value: 'home', label: t('builder.home'), icon: Home },
    { value: 'products', label: t('builder.products'), icon: ShoppingBag },
    { value: 'about', label: t('builder.about'), icon: Info },
    { value: 'contact', label: t('builder.contact'), icon: Mail },
  ];

  const generateId = () => Math.random().toString(36).substr(2, 9);

  const addSection = useCallback((type: SectionType) => {
    const newSection: SectionData = {
      id: generateId(),
      type,
      order: currentSections.length,
      props: { ...defaultSectionProps[type] }
    };
    setCurrentSections(prev => [...prev, newSection]);
    setSelectedSectionId(newSection.id);
    toast({ title: `${sectionMetadata[type].name} ${t('builder.sectionAdded')}` });
  }, [currentSections.length, toast, currentPage, t]);

  const deleteSection = useCallback((id: string) => {
    // Check if this is a global section being deleted from non-home page
    const isGlobalSection = (globalHeader?.id === id || globalFooter?.id === id);
    
    if (isGlobalSection && currentPage !== 'home') {
      // For global sections, delete from home sections
      setSections(prev => {
        const filtered = prev.filter(s => s.id !== id);
        return filtered.map((s, i) => ({ ...s, order: i }));
      });
    } else {
      setCurrentSections(prev => {
        const filtered = prev.filter(s => s.id !== id);
        return filtered.map((s, i) => ({ ...s, order: i }));
      });
    }
    if (selectedSectionId === id) setSelectedSectionId(null);
    toast({ title: t('builder.sectionDeleted') });
  }, [selectedSectionId, toast, currentPage, globalHeader, globalFooter, t]);

  const moveSection = useCallback((id: string, direction: 'up' | 'down') => {
    // Don't allow moving global header/footer on non-home pages
    if (currentPage !== 'home' && (globalHeader?.id === id || globalFooter?.id === id)) {
      return;
    }
    
    setCurrentSections(prev => {
      const sorted = [...prev].sort((a, b) => a.order - b.order);
      const index = sorted.findIndex(s => s.id === id);
      if ((direction === 'up' && index === 0) || (direction === 'down' && index === sorted.length - 1)) {
        return prev;
      }
      const swapIndex = direction === 'up' ? index - 1 : index + 1;
      [sorted[index].order, sorted[swapIndex].order] = [sorted[swapIndex].order, sorted[index].order];
      return sorted;
    });
  }, [currentPage, globalHeader, globalFooter]);

  const updateSectionProps = useCallback((props: Record<string, any>) => {
    if (!selectedSectionId) return;
    
    // Check if updating a global section
    const isUpdatingGlobal = globalHeader?.id === selectedSectionId || globalFooter?.id === selectedSectionId;
    
    if (isUpdatingGlobal) {
      // Update in home sections
      setSections(prev => prev.map(s => 
        s.id === selectedSectionId ? { ...s, props } : s
      ));
    } else {
      setCurrentSections(prev => prev.map(s => 
        s.id === selectedSectionId ? { ...s, props } : s
      ));
    }
  }, [selectedSectionId, currentPage, globalHeader, globalFooter]);

  const handleSave = () => {
    const id = websiteId ?? generateId();
    const createdAt = websiteCreatedAt ?? new Date().toISOString();

    if (!websiteId) setWebsiteId(id);
    if (!websiteCreatedAt) setWebsiteCreatedAt(createdAt);

    const websiteData = {
      id,
      name: websiteName || 'My Website',
      sections,
      productsSections,
      aboutSections,
      contactSections,
      theme,
      createdAt,
      updatedAt: new Date().toISOString(),
    };

    setItem(STORAGE_KEYS.WEBSITE_DRAFT, websiteData);
    toast({ title: t('builder.websiteSaved'), description: t('builder.websiteSavedDesc') });
  };

  const handlePageChange = (page: PageView) => {
    setCurrentPage(page);
    setSelectedSectionId(null);
  };

  const handlePublish = () => {
    const id = websiteId ?? generateId();
    const createdAt = websiteCreatedAt ?? new Date().toISOString();

    if (!websiteId) setWebsiteId(id);
    if (!websiteCreatedAt) setWebsiteCreatedAt(createdAt);

    const websiteData = {
      id,
      name: websiteName || 'My Website',
      sections,
      productsSections,
      aboutSections,
      contactSections,
      theme,
      createdAt,
      updatedAt: new Date().toISOString(),
    };

    setItem(STORAGE_KEYS.WEBSITE_DRAFT, websiteData);

    window.open('/store', '_blank');
    toast({ title: t('builder.websitePublished'), description: t('builder.websitePublishedDesc') });
  };

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-background">
        <AppSidebar />
        
        <div className="flex-1 flex flex-col">
          <header className="h-16 border-b border-border bg-card/95 backdrop-blur-md">
            <div className={`flex items-center justify-between h-full px-6 ${isRTL ? 'flex-row-reverse' : ''}`}>
              <div className={`flex items-center gap-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
                <SidebarTrigger className="h-8 w-8" />
                <Separator orientation="vertical" className="h-6" />
                <Link to="/dashboard/websites" className={`flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors ${isRTL ? 'flex-row-reverse' : ''}`}>
                  <ArrowLeft size={16} className={isRTL ? 'rotate-180' : ''} />
                  <span className="hidden sm:inline">{t('builder.back')}</span>
                </Link>
                <Separator orientation="vertical" className="h-6" />
                 <div className={isRTL ? 'text-end' : ''}>
                   <h1 className="font-semibold text-foreground">{websiteName}</h1>
                   <p className="text-xs text-muted-foreground">{currentSections.length} {t('builder.sections')}</p>
                 </div>
                <Separator orientation="vertical" className="h-6" />
                {/* Page Selector */}
                <Select value={currentPage} onValueChange={(value) => handlePageChange(value as PageView)}>
                  <SelectTrigger className="w-36 h-8">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {pageOptions.map(option => (
                      <SelectItem key={option.value} value={option.value}>
                        <div className={`flex items-center gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
                          <option.icon size={14} />
                          <span>{option.label}</span>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className={`flex items-center gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
                <div className="flex items-center bg-muted rounded-lg p-1">
                  <Button variant={selectedDevice === 'desktop' ? 'default' : 'ghost'} size="sm" onClick={() => setSelectedDevice('desktop')} className="h-8 px-3">
                    <Monitor size={16} />
                  </Button>
                  <Button variant={selectedDevice === 'mobile' ? 'default' : 'ghost'} size="sm" onClick={() => setSelectedDevice('mobile')} className="h-8 px-3">
                    <Smartphone size={16} />
                  </Button>
                </div>
                <Separator orientation="vertical" className="h-6" />
                <Button 
                  variant="ghost" 
                  size="sm" 
                  onClick={handleUndo}
                  disabled={historyIndex <= 0}
                  title={isRTL ? 'تراجع' : 'Undo'}
                >
                  <Undo size={16} />
                </Button>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  onClick={handleRedo}
                  disabled={historyIndex >= history.length - 1}
                  title={isRTL ? 'إعادة' : 'Redo'}
                >
                  <Redo size={16} />
                </Button>
                <Button variant="outline" size="sm" onClick={handleSave}>
                  <Save size={16} className={isRTL ? 'ms-2' : 'me-2'} />{t('builder.save')}
                </Button>
                <Button variant="outline" size="sm" onClick={() => setIsPreviewMode(!isPreviewMode)}>
                  <Eye size={16} className={isRTL ? 'ms-2' : 'me-2'} />{t('builder.preview')}
                </Button>
                <Button size="sm" className="bg-primary hover:bg-primary/90 text-primary-foreground" onClick={handlePublish}>
                  <Globe size={16} className={isRTL ? 'ms-2' : 'me-2'} />{t('builder.publish')}
                </Button>
              </div>
            </div>
          </header>

          <div className={`flex-1 flex ${isRTL ? 'flex-row-reverse' : ''}`}>
            {!isPreviewMode && (
              <div className={`w-72 ${isRTL ? 'border-l' : 'border-r'} border-border bg-card/50 backdrop-blur-sm p-4`}>
                {isFixedLayoutPage(currentPage) ? (
                  <>
                    <div className="flex gap-1 mb-4 bg-muted rounded-lg p-1">
                      <Button variant="default" size="sm" className="flex-1">
                        <Palette size={16} className={isRTL ? 'ms-2' : 'me-2'} />{t('builder.style')}
                      </Button>
                    </div>
                    <StyleEditor theme={theme} onUpdate={setTheme} />
                    <div className="mt-4 p-3 bg-muted/50 rounded-lg">
                      <p className={`text-xs text-muted-foreground text-center`}>
                        {t('builder.fixedLayout')}
                      </p>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="flex gap-1 mb-4 bg-muted rounded-lg p-1">
                      <Button variant={selectedTool === 'layout' ? 'default' : 'ghost'} size="sm" onClick={() => setSelectedTool('layout')} className="flex-1">
                        <Layout size={16} className={isRTL ? 'ms-2' : 'me-2'} />{t('builder.sectionsTab')}
                      </Button>
                      <Button variant={selectedTool === 'style' ? 'default' : 'ghost'} size="sm" onClick={() => setSelectedTool('style')} className="flex-1">
                        <Palette size={16} className={isRTL ? 'ms-2' : 'me-2'} />{t('builder.style')}
                      </Button>
                    </div>
                    {selectedTool === 'layout' && <SectionsList onAddSection={addSection} currentPage={currentPage} />}
                    {selectedTool === 'style' && <StyleEditor theme={theme} onUpdate={setTheme} />}
                  </>
                )}
              </div>
            )}

            <BuilderCanvas
              sections={displaySections}
              selectedSectionId={selectedSectionId}
              onSelectSection={setSelectedSectionId}
              onDeleteSection={deleteSection}
              onMoveSection={moveSection}
              isPreview={isPreviewMode}
              deviceWidth={selectedDevice}
              theme={theme}
              isFixedLayout={isFixedLayoutPage(currentPage)}
            />

            {!isPreviewMode && (
              <div className={`w-80 ${isRTL ? 'border-r' : 'border-l'} border-border bg-card/50 backdrop-blur-sm p-4`}>
                <div className={`flex items-center gap-2 mb-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
                  <Settings size={16} />
                  <h3 className="font-medium text-foreground">{t('builder.properties')}</h3>
                </div>
                {selectedSection ? (
                  <>
                    <p className={`text-sm text-muted-foreground mb-4 ${isRTL ? 'text-end' : ''}`}>
                      {t('builder.editing')}: {sectionMetadata[selectedSection.type].name}
                    </p>
                    <PropertyEditor section={selectedSection} onUpdate={updateSectionProps} />
                  </>
                ) : (
                  <div className="text-center text-muted-foreground py-8">
                    <Layout size={24} className="mx-auto mb-2 opacity-50" />
                    <p className="text-sm">{t('builder.selectSection')}</p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </SidebarProvider>
  );
};

export default WebsiteBuilder;
