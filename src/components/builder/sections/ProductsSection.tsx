import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ProductsSectionProps, ThemeSettings, defaultTheme } from '@/types/builder';
import { ShoppingCart, Search } from 'lucide-react';
import { Input } from '@/components/ui/input';

interface Props {
  props: ProductsSectionProps;
  theme?: ThemeSettings;
  deviceWidth?: 'desktop' | 'mobile';
}

const ProductsSection = ({ props, theme = defaultTheme, deviceWidth }: Props) => {
  const isMobilePreview = deviceWidth === 'mobile';
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = props.categories || ['All'];
  const gridSize = props.gridSize || 'large';
  
  const filteredProducts = props.products.filter(product => {
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Grid styles based on size
  const getGridStyle = () => {
    if (isMobilePreview) {
      return { gridTemplateColumns: 'repeat(2, 1fr)' };
    }
    if (gridSize === 'small') {
      return { gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))' };
    }
    return { gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))' };
  };

  return (
    <section 
      className={isMobilePreview ? 'w-full py-6 px-3' : 'w-full py-6 sm:py-8 md:py-16 px-3 sm:px-4 md:px-6'}
      style={{ backgroundColor: theme.backgroundColor }}
    >
      <div className="max-w-6xl mx-auto">
        <h2 
          className={isMobilePreview ? 'text-lg font-bold text-center mb-4' : 'text-lg sm:text-xl md:text-3xl font-bold text-center mb-4 sm:mb-6 md:mb-8'}
          style={{ color: theme.textColor }}
        >
          {props.title}
        </h2>

        {/* Search and Filter Bar */}
        <div className={isMobilePreview ? 'flex flex-col gap-3 mb-4' : 'flex flex-col gap-3 sm:gap-4 mb-4 sm:mb-6 md:mb-8'}>
          {/* Search Input */}
          <div className="relative max-w-md mx-auto w-full">
            <Search 
              className={`absolute left-3 top-1/2 -translate-y-1/2 ${isMobilePreview ? 'w-3 h-3' : 'w-3 h-3 sm:w-4 sm:h-4'}`}
              style={{ color: theme.textColor, opacity: 0.5 }}
            />
            <Input
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={isMobilePreview ? 'pl-8 text-xs h-8' : 'pl-8 sm:pl-10 text-xs sm:text-sm md:text-base h-8 sm:h-9 md:h-10'}
              style={{ 
                backgroundColor: `${theme.textColor}05`,
                borderColor: `${theme.textColor}20`,
                color: theme.textColor,
                borderRadius: theme.borderRadius
              }}
            />
          </div>

          {/* Category Filters */}
          <div className={isMobilePreview ? 'flex flex-wrap justify-center gap-1.5' : 'flex flex-wrap justify-center gap-1.5 sm:gap-2'}>
            {categories.map((category) => (
              <Button
                key={category}
                size="sm"
                variant={selectedCategory === category ? 'default' : 'outline'}
                onClick={() => setSelectedCategory(category)}
                className={isMobilePreview ? 'text-[10px] px-2 py-0.5 h-6' : 'text-[10px] sm:text-xs md:text-sm px-2 sm:px-3 md:px-4 py-0.5 sm:py-1 md:py-2 h-6 sm:h-7 md:h-9'}
                style={{
                  backgroundColor: selectedCategory === category ? theme.primaryColor : 'transparent',
                  borderColor: theme.primaryColor,
                  color: selectedCategory === category ? '#fff' : theme.primaryColor,
                  borderRadius: theme.borderRadius
                }}
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
        
        {/* Products Grid */}
        <div 
          className={isMobilePreview ? 'grid gap-3' : 'grid gap-4 sm:gap-5 md:gap-6'}
          style={getGridStyle()}
        >
          {filteredProducts.map((product, index) => (
            <Card 
              key={index} 
              className="overflow-hidden group border h-full"
              style={{ 
                backgroundColor: theme.backgroundColor,
                borderColor: `${theme.textColor}20`,
                borderRadius: theme.borderRadius
              }}
            >
              <div 
                className={gridSize === 'small' ? 'aspect-square' : 'aspect-[4/3]'}
                style={{ backgroundColor: `${theme.textColor}10` }}
              >
                {product.image ? (
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <ShoppingCart 
                      className={gridSize === 'small' ? 'w-8 h-8' : 'w-10 h-10 md:w-12 md:h-12'}
                      style={{ color: theme.textColor, opacity: 0.4 }}
                    />
                  </div>
                )}
              </div>
              <CardContent className={gridSize === 'small' ? 'p-2 sm:p-3' : 'p-3 sm:p-4'}>
                <h3 
                  className={gridSize === 'small' 
                    ? 'font-semibold text-xs sm:text-sm mb-1 truncate' 
                    : 'font-semibold text-sm sm:text-base md:text-lg mb-1 sm:mb-2 truncate'
                  }
                  style={{ color: theme.textColor }}
                >
                  {product.name}
                </h3>
                <p 
                  className={gridSize === 'small' 
                    ? 'text-[10px] sm:text-xs mb-2 line-clamp-1' 
                    : 'text-xs sm:text-sm mb-2 sm:mb-3 line-clamp-2'
                  }
                  style={{ color: theme.textColor, opacity: 0.7 }}
                >
                  {product.description}
                </p>
                <div className="flex flex-col gap-2">
                  <span 
                    className={gridSize === 'small' 
                      ? 'font-bold text-sm' 
                      : 'font-bold text-base sm:text-lg md:text-xl'
                    }
                    style={{ color: theme.primaryColor }}
                  >
                    {product.price}
                  </span>
                  <Button 
                    size="sm" 
                    variant="outline"
                    className={gridSize === 'small' 
                      ? 'text-xs w-full h-7' 
                      : 'text-xs sm:text-sm w-full h-8 sm:h-9'
                    }
                    style={{ 
                      borderColor: theme.primaryColor,
                      color: theme.primaryColor,
                      borderRadius: theme.borderRadius
                    }}
                  >
                    <ShoppingCart className={gridSize === 'small' ? 'w-3 h-3 mr-1' : 'w-3.5 h-3.5 sm:w-4 sm:h-4 mr-1.5'} />
                    Add to Cart
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className={isMobilePreview ? 'text-center py-8' : 'text-center py-8 sm:py-12'}>
            <ShoppingCart 
              className={isMobilePreview ? 'w-8 h-8 mx-auto mb-3' : 'w-8 sm:w-12 h-8 sm:h-12 mx-auto mb-3 sm:mb-4'}
              style={{ color: theme.textColor, opacity: 0.3 }}
            />
            <p className={isMobilePreview ? 'text-xs' : 'text-xs sm:text-sm'} style={{ color: theme.textColor, opacity: 0.6 }}>
              No products found
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default ProductsSection;