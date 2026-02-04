import { useNavigate } from 'react-router-dom';
import { useStoreTheme } from '@/hooks/useStoreTheme';
import { renderStoreSections } from '@/components/store/StoreSectionRenderer';
import StoreLayout from '@/components/store/StoreLayout';

const Store = () => {
  const navigate = useNavigate();
  const { theme, sections } = useStoreTheme();

  return (
    <StoreLayout>
      {/* Render all builder sections for home page */}
      {renderStoreSections(sections, theme)}
    </StoreLayout>
  );
};

export default Store;
