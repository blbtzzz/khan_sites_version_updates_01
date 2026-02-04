import { useState, useEffect, useMemo } from 'react';
import { ThemeSettings, SectionData, defaultTheme, PageView } from '@/types/builder';
import { useUserSettings } from '@/hooks/useUserSettings';
import { useUserStorage, STORAGE_KEYS } from '@/hooks/useUserStorage';

interface WebsiteData {
  id: string;
  name: string;
  sections: SectionData[];
  productsSections?: SectionData[];
  aboutSections?: SectionData[];
  contactSections?: SectionData[];
  theme: ThemeSettings;
  createdAt: string;
  updatedAt: string;
}

export const useStoreTheme = (currentPage: PageView = 'home') => {
  const [websiteData, setWebsiteData] = useState<WebsiteData | null>(null);
  const { settings } = useUserSettings();
  const { getItem, isReady: storageReady, userId } = useUserStorage();

  useEffect(() => {
    if (!storageReady) return;
    
    const savedData = getItem<WebsiteData>(STORAGE_KEYS.WEBSITE_DRAFT);
    if (savedData) {
      setWebsiteData(savedData);
    }
  }, [storageReady, userId, getItem]);

  const theme = useMemo(() => websiteData?.theme || defaultTheme, [websiteData]);
  // Prioritize user settings store name, then website draft name, then default
  const storeName = useMemo(() => settings.storeName || websiteData?.name || 'My Store', [settings.storeName, websiteData]);

  // Get home sections for header/footer (they are global)
  const homeSections = useMemo(() => websiteData?.sections || [], [websiteData]);

  // Get page-specific sections based on currentPage
  const pageSections = useMemo(() => {
    switch (currentPage) {
      case 'products':
        return websiteData?.productsSections || [];
      case 'about':
        return websiteData?.aboutSections || [];
      case 'contact':
        return websiteData?.contactSections || [];
      default:
        return homeSections;
    }
  }, [currentPage, websiteData, homeSections]);

  // Header and footer are always from home sections (global)
  const headerSection = useMemo(() => 
    homeSections.find(s => s.type === 'header'), 
    [homeSections]
  );

  const footerSection = useMemo(() => 
    homeSections.find(s => s.type === 'footer'), 
    [homeSections]
  );

  const heroSection = useMemo(() => 
    homeSections.find(s => s.type === 'hero'), 
    [homeSections]
  );

  // Content sections for the current page (excludes header/footer as they're handled separately)
  const sections = useMemo(() => 
    homeSections.filter(s => s.type !== 'header' && s.type !== 'footer'),
    [homeSections]
  );

  // Page-specific content sections (excludes header/footer)
  const contentSections = useMemo(() => 
    pageSections.filter(s => s.type !== 'header' && s.type !== 'footer'),
    [pageSections]
  );

  const themeStyles = useMemo(() => ({
    '--store-primary': theme.primaryColor,
    '--store-secondary': theme.secondaryColor,
    '--store-accent': theme.accentColor,
    '--store-bg': theme.backgroundColor,
    '--store-text': theme.textColor,
    '--store-radius': theme.borderRadius,
  } as React.CSSProperties), [theme]);

  return {
    theme,
    sections,
    storeName,
    headerSection,
    heroSection,
    footerSection,
    themeStyles,
    websiteData,
    homeSections,
    pageSections: contentSections,
  };
};
