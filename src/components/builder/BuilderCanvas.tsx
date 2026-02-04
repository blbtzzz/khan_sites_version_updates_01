import { SectionData, SectionType, ThemeSettings, defaultTheme, sectionMetadata } from '@/types/builder';
import { Button } from '@/components/ui/button';
import SectionRenderer from './SectionRenderer';
import { Trash2, GripVertical, ChevronUp, ChevronDown } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

interface Props {
  sections: SectionData[];
  selectedSectionId: string | null;
  onSelectSection: (id: string) => void;
  onDeleteSection: (id: string) => void;
  onMoveSection: (id: string, direction: 'up' | 'down') => void;
  isPreview: boolean;
  deviceWidth: 'desktop' | 'mobile';
  theme?: ThemeSettings;
  isFixedLayout?: boolean;
}

// Translation key mapping for section types
const sectionTranslationKeys: Record<SectionType, string> = {
  header: 'section.header',
  hero: 'section.hero',
  features: 'section.features',
  products: 'section.products',
  'products-small': 'section.productsSmall',
  testimonials: 'section.testimonials',
  cta: 'section.cta',
  contact: 'section.contact',
  gallery: 'section.gallery',
  text: 'section.text',
  footer: 'section.footer'
};

const BuilderCanvas = ({
  sections,
  selectedSectionId,
  onSelectSection,
  onDeleteSection,
  onMoveSection,
  isPreview,
  deviceWidth,
  theme = defaultTheme,
  isFixedLayout = false
}: Props) => {
  const { t, isRTL } = useLanguage();
  const sortedSections = [...sections].sort((a, b) => a.order - b.order);

  // Separate header, footer, and content sections
  const headerSection = sortedSections.find(s => s.type === 'header');
  const footerSection = sortedSections.find(s => s.type === 'footer');
  const contentSections = sortedSections.filter(s => s.type !== 'header' && s.type !== 'footer');

  const renderSectionWrapper = (section: SectionData, index: number, totalSections: SectionData[]) => (
    <div
      key={section.id}
      className={`relative group ${
        selectedSectionId === section.id && !isPreview
          ? 'ring-2 ring-primary ring-offset-2'
          : ''
      }`}
      onClick={() => !isPreview && onSelectSection(section.id)}
    >
      {/* Section Controls - Only show for non-fixed layouts */}
      {!isPreview && !isFixedLayout && (
        <div className={`absolute top-2 ${isRTL ? 'right-2' : 'left-2'} z-10 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity`}>
          <Button
            size="sm"
            variant="secondary"
            className="h-8 w-8 p-0 bg-background shadow-md"
            onClick={(e) => {
              e.stopPropagation();
              onMoveSection(section.id, 'up');
            }}
            disabled={index === 0}
          >
            <ChevronUp size={16} />
          </Button>
          <Button
            size="sm"
            variant="secondary"
            className="h-8 w-8 p-0 bg-background shadow-md"
            onClick={(e) => {
              e.stopPropagation();
              onMoveSection(section.id, 'down');
            }}
            disabled={index === totalSections.length - 1}
          >
            <ChevronDown size={16} />
          </Button>
        </div>
      )}

      {/* Delete Button - Only show for non-fixed layouts */}
      {!isPreview && !isFixedLayout && (
        <div className={`absolute top-2 ${isRTL ? 'left-2' : 'right-2'} z-10 opacity-0 group-hover:opacity-100 transition-opacity`}>
          <Button
            size="sm"
            variant="destructive"
            className="h-8 w-8 p-0 shadow-md"
            onClick={(e) => {
              e.stopPropagation();
              onDeleteSection(section.id);
            }}
          >
            <Trash2 size={16} />
          </Button>
        </div>
      )}

      {/* Section Label */}
      {!isPreview && (
        <div className="absolute top-2 left-1/2 -translate-x-1/2 z-10 opacity-0 group-hover:opacity-100 transition-opacity">
          <span 
            className="px-2 py-1 text-xs font-medium rounded shadow-md"
            style={{ backgroundColor: theme.primaryColor, color: '#fff' }}
          >
            {t(sectionTranslationKeys[section.type]) || sectionMetadata[section.type]?.name || section.type}
          </span>
        </div>
      )}

      {/* Render the actual section */}
      <SectionRenderer section={section} isPreview={isPreview} theme={theme} deviceWidth={deviceWidth} />
    </div>
  );

  return (
    <div className="flex-1 bg-muted/20 p-4 md:p-6 overflow-auto">
      <div 
        className={`mx-auto shadow-medium rounded-lg min-h-[800px] overflow-hidden flex flex-col ${
          deviceWidth === 'desktop' ? 'max-w-6xl' : 'max-w-sm'
        } transition-all duration-300`}
        style={{ 
          backgroundColor: theme.backgroundColor,
          fontFamily: theme.font,
          borderRadius: theme.borderRadius
        }}
      >
        {sortedSections.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-[600px] text-center p-8">
            <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mb-4">
              <GripVertical className="w-8 h-8 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-semibold mb-2" style={{ color: theme.textColor }}>
              {isRTL ? 'ابدأ ببناء موقعك' : 'Start Building Your Website'}
            </h3>
            <p className="max-w-md text-sm md:text-base" style={{ color: theme.textColor, opacity: 0.7 }}>
              {isRTL 
                ? 'انقر على الأقسام من الشريط الجانبي لإضافتها إلى موقعك. يمكن تعديل كل قسم باستخدام لوحة الخصائص.'
                : 'Click on sections from the left sidebar to add them to your website. Each section can be edited using the properties panel on the right.'}
            </p>
          </div>
        ) : (
          <>
            {/* Sticky Header */}
            {headerSection && (
              <div className="sticky top-0 z-20">
                {renderSectionWrapper(headerSection, 0, sortedSections)}
              </div>
            )}

            {/* Main Content */}
            <div className="flex-1">
              {contentSections.map((section, index) => 
                renderSectionWrapper(section, index, contentSections)
              )}
            </div>

            {/* Sticky Footer */}
            {footerSection && (
              <div className="sticky bottom-0 z-20 mt-auto">
                {renderSectionWrapper(footerSection, sortedSections.length - 1, sortedSections)}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default BuilderCanvas;