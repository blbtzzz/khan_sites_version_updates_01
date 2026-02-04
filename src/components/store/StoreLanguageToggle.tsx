import { Button } from '@/components/ui/button';
import { Globe } from 'lucide-react';
import { ThemeSettings } from '@/types/builder';

interface Props {
  currentLanguage: 'en' | 'ar';
  onToggle: () => void;
  theme: ThemeSettings;
}

const StoreLanguageToggle = ({ currentLanguage, onToggle, theme }: Props) => {
  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={onToggle}
      className="flex items-center gap-1.5 px-2"
      style={{ color: theme.textColor }}
    >
      <Globe size={16} />
      <span className="text-xs font-medium">
        {currentLanguage === 'en' ? 'عربي' : 'EN'}
      </span>
    </Button>
  );
};

export default StoreLanguageToggle;
