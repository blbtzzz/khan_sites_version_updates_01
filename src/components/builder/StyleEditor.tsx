import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Palette, Type, Layout, Globe } from 'lucide-react';
import { ThemeSettings, LanguageSetting } from '@/types/builder';
import { useLanguage } from '@/contexts/LanguageContext';

interface Props {
  theme: ThemeSettings;
  onUpdate: (theme: ThemeSettings) => void;
}

const colorPresets = [
  { name: 'Khan Navy', primary: '#172451', secondary: '#D1E7FE' },
  { name: 'Bronze', primary: '#A47B48', secondary: '#F0E7D5' },
  { name: 'Blue', primary: '#3B82F6', secondary: '#60A5FA' },
  { name: 'Green', primary: '#10B981', secondary: '#34D399' },
  { name: 'Purple', primary: '#8B5CF6', secondary: '#A78BFA' },
  { name: 'Teal', primary: '#14B8A6', secondary: '#2DD4BF' },
  { name: 'Indigo', primary: '#6366F1', secondary: '#818CF8' },
  { name: 'Slate', primary: '#475569', secondary: '#94A3B8' },
];

const fontOptions = [
  { value: 'Inter', label: 'Inter' },
  { value: 'Poppins', label: 'Poppins' },
  { value: 'Roboto', label: 'Roboto' },
  { value: 'Open Sans', label: 'Open Sans' },
  { value: 'Montserrat', label: 'Montserrat' },
  { value: 'Playfair Display', label: 'Playfair Display' },
  { value: 'Cairo', label: 'Cairo (Arabic)' },
  { value: 'Tajawal', label: 'Tajawal (Arabic)' },
];

const StyleEditor = ({ theme, onUpdate }: Props) => {
  const { t, isRTL } = useLanguage();
  
  const updateTheme = (key: keyof ThemeSettings, value: string) => {
    onUpdate({ ...theme, [key]: value });
  };

  const radiusOptions = [
    { value: '0', label: t('style.none') },
    { value: '0.25rem', label: t('style.small') },
    { value: '0.5rem', label: t('style.medium') },
    { value: '0.75rem', label: t('style.large') },
    { value: '1rem', label: t('style.extraLarge') },
    { value: '9999px', label: t('style.full') },
  ];

  const languageOptions = [
    { value: 'en', label: t('style.englishOnly') },
    { value: 'ar', label: t('style.arabicOnly') },
    { value: 'both', label: t('style.bothWithToggle') },
  ];

  return (
    <ScrollArea className="h-[calc(100vh-200px)]">
      <div className={`${isRTL ? 'pl-4' : 'pr-4'} space-y-6`}>
        {/* Language Settings */}
        <div>
          <Label className={`flex items-center gap-2 mb-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
            <Globe size={16} />
            {t('style.websiteLanguage')}
          </Label>
          <Select 
            value={theme.language || 'en'} 
            onValueChange={(value) => updateTheme('language', value as LanguageSetting)}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {languageOptions.map((lang) => (
                <SelectItem key={lang.value} value={lang.value}>
                  {lang.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <p className={`text-xs text-muted-foreground mt-2 ${isRTL ? 'text-end' : 'text-start'}`}>
            {theme.language === 'ar' 
              ? t('style.rtlLayout')
              : theme.language === 'both'
              ? t('style.bothLayout')
              : t('style.ltrLayout')}
          </p>
        </div>

        <Separator />

        {/* Color Presets */}
        <div>
          <Label className={`flex items-center gap-2 mb-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
            <Palette size={16} />
            {t('style.quickPresets')}
          </Label>
          <div className="grid grid-cols-4 gap-2">
            {colorPresets.map((preset) => (
              <button
                key={preset.name}
                onClick={() => {
                  onUpdate({ ...theme, primaryColor: preset.primary });
                }}
                className="group relative aspect-square rounded-lg overflow-hidden border-2 border-border hover:border-primary transition-colors"
                title={preset.name}
              >
                <div 
                  className="absolute inset-0" 
                  style={{ backgroundColor: preset.primary }}
                />
              </button>
            ))}
          </div>
        </div>

        <Separator />

        {/* Primary Colors */}
        <div>
          <Label className={`flex items-center gap-2 mb-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
            <Palette size={16} />
            {t('style.brandColors')}
          </Label>
          <div className="space-y-3">
            <div className={`flex items-center gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
              <div 
                className="w-10 h-10 rounded-lg border border-border shrink-0"
                style={{ backgroundColor: theme.primaryColor }}
              />
              <div className="flex-1">
                <Label className={`text-xs text-muted-foreground mb-1 block ${isRTL ? 'text-end' : 'text-start'}`}>{t('style.primary')}</Label>
                <Input
                  type="color"
                  value={theme.primaryColor}
                  onChange={(e) => updateTheme('primaryColor', e.target.value)}
                  className="h-8 p-1 cursor-pointer"
                />
              </div>
            </div>
            <div className={`flex items-center gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
              <div 
                className="w-10 h-10 rounded-lg border border-border shrink-0"
                style={{ backgroundColor: theme.secondaryColor }}
              />
              <div className="flex-1">
                <Label className={`text-xs text-muted-foreground mb-1 block ${isRTL ? 'text-end' : 'text-start'}`}>{t('style.secondary')}</Label>
                <Input
                  type="color"
                  value={theme.secondaryColor}
                  onChange={(e) => updateTheme('secondaryColor', e.target.value)}
                  className="h-8 p-1 cursor-pointer"
                />
              </div>
            </div>
            <div className={`flex items-center gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
              <div 
                className="w-10 h-10 rounded-lg border border-border shrink-0"
                style={{ backgroundColor: theme.accentColor }}
              />
              <div className="flex-1">
                <Label className={`text-xs text-muted-foreground mb-1 block ${isRTL ? 'text-end' : 'text-start'}`}>{t('style.accent')}</Label>
                <Input
                  type="color"
                  value={theme.accentColor}
                  onChange={(e) => updateTheme('accentColor', e.target.value)}
                  className="h-8 p-1 cursor-pointer"
                />
              </div>
            </div>
          </div>
        </div>

        <Separator />

        {/* Background & Text */}
        <div>
          <Label className={`flex items-center gap-2 mb-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
            <Layout size={16} />
            {t('style.backgroundText')}
          </Label>
          <div className="space-y-3">
            <div className={`flex items-center gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
              <div 
                className="w-10 h-10 rounded-lg border border-border shrink-0"
                style={{ backgroundColor: theme.backgroundColor }}
              />
              <div className="flex-1">
                <Label className={`text-xs text-muted-foreground mb-1 block ${isRTL ? 'text-end' : 'text-start'}`}>{t('style.background')}</Label>
                <Input
                  type="color"
                  value={theme.backgroundColor}
                  onChange={(e) => updateTheme('backgroundColor', e.target.value)}
                  className="h-8 p-1 cursor-pointer"
                />
              </div>
            </div>
            <div className={`flex items-center gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
              <div 
                className="w-10 h-10 rounded-lg border border-border shrink-0"
                style={{ backgroundColor: theme.textColor }}
              />
              <div className="flex-1">
                <Label className={`text-xs text-muted-foreground mb-1 block ${isRTL ? 'text-end' : 'text-start'}`}>{t('style.textColor')}</Label>
                <Input
                  type="color"
                  value={theme.textColor}
                  onChange={(e) => updateTheme('textColor', e.target.value)}
                  className="h-8 p-1 cursor-pointer"
                />
              </div>
            </div>
          </div>
        </div>

        <Separator />

        {/* Typography */}
        <div>
          <Label className={`flex items-center gap-2 mb-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
            <Type size={16} />
            {t('style.typography')}
          </Label>
          <div className="space-y-3">
            <div>
              <Label className={`text-xs text-muted-foreground mb-1 block ${isRTL ? 'text-end' : 'text-start'}`}>{t('style.fontFamily')}</Label>
              <Select value={theme.font} onValueChange={(value) => updateTheme('font', value)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {fontOptions.map((font) => (
                    <SelectItem key={font.value} value={font.value}>
                      <span style={{ fontFamily: font.value }}>{font.label}</span>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        <Separator />

        {/* Border Radius */}
        <div>
          <Label className={`flex items-center gap-2 mb-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
            <Layout size={16} />
            {t('style.borderRadius')}
          </Label>
          <Select value={theme.borderRadius} onValueChange={(value) => updateTheme('borderRadius', value)}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {radiusOptions.map((radius) => (
                <SelectItem key={radius.value} value={radius.value}>
                  {radius.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <div className="mt-3 flex gap-2">
            {radiusOptions.slice(0, 4).map((radius) => (
              <button
                key={radius.value}
                onClick={() => updateTheme('borderRadius', radius.value)}
                className={`flex-1 h-8 border-2 transition-colors ${
                  theme.borderRadius === radius.value 
                    ? 'border-primary bg-primary/10' 
                    : 'border-border hover:border-primary/50'
                }`}
                style={{ borderRadius: radius.value }}
              />
            ))}
          </div>
        </div>

        {/* Preview */}
        <Separator />
        <div>
          <Label className="mb-3 block">{t('style.preview')}</Label>
          <div 
            className="p-4 rounded-lg border border-border"
            style={{ 
              backgroundColor: theme.backgroundColor,
              borderRadius: theme.borderRadius,
              fontFamily: theme.font,
              direction: theme.language === 'ar' ? 'rtl' : 'ltr'
            }}
          >
            <h3 
              className="font-bold text-lg mb-2"
              style={{ color: theme.primaryColor }}
            >
              {theme.language === 'ar' ? t('style.sampleHeading') : 'Sample Heading'}
            </h3>
            <p 
              className="text-sm mb-3"
              style={{ color: theme.textColor }}
            >
              {theme.language === 'ar' 
                ? t('style.sampleText')
                : 'This is how your text will look with the selected colors and font.'}
            </p>
            <div className={`flex gap-2 ${theme.language === 'ar' ? 'flex-row-reverse' : ''}`}>
              <button
                className="px-4 py-2 text-white text-sm font-medium"
                style={{ 
                  backgroundColor: theme.primaryColor,
                  borderRadius: theme.borderRadius
                }}
              >
                {theme.language === 'ar' ? t('style.primaryButton') : 'Primary Button'}
              </button>
              <button
                className="px-4 py-2 text-sm font-medium border"
                style={{ 
                  backgroundColor: 'transparent',
                  borderColor: theme.secondaryColor,
                  color: theme.secondaryColor,
                  borderRadius: theme.borderRadius
                }}
              >
                {theme.language === 'ar' ? t('style.secondaryButton') : 'Secondary'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </ScrollArea>
  );
};

export default StyleEditor;