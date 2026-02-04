import { useState, useEffect } from 'react';
import { SidebarProvider } from '@/components/ui/sidebar';
import { AppSidebar } from '@/components/AppSidebar';
import { DashboardHeader } from '@/components/DashboardHeader';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { 
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { 
  Search, 
  Plus, 
  Filter, 
  Edit, 
  Trash2, 
  Eye, 
  Upload,
  Package,
  AlertTriangle,
  Grid3X3,
  List,
  ImagePlus,
  X,
  Loader2
} from 'lucide-react';
import { useProducts, Product } from '@/hooks/useProducts';
import { useLanguage } from '@/contexts/LanguageContext';

const Products = () => {
  const { isRTL } = useLanguage();
  const {
    products,
    loading,
    addProduct,
    updateProduct,
    deleteProduct,
    getProductStatus,
    getCategories,
  } = useProducts();

  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('table');
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [filterOpen, setFilterOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [viewProductDialogOpen, setViewProductDialogOpen] = useState(false);
  const [editProductDialogOpen, setEditProductDialogOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [newProduct, setNewProduct] = useState({
    name: '',
    price: '',
    stock: '',
    category: '',
    description: '',
    image_url: ''
  });
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  // Calculate stats from actual data
  const totalProducts = products.length;
  const lowStockCount = products.filter(p => p.stock <= 5 && p.stock > 0).length;
  const outOfStockCount = products.filter(p => p.stock === 0).length;

  const stats = [
    {
      label: isRTL ? 'إجمالي المنتجات' : 'Total Products',
      value: totalProducts.toString(),
      change: null, // No growth percentage for total products
      icon: Package,
      positive: true
    },
    {
      label: isRTL ? 'منخفض/نفد المخزون' : 'Low/Out of Stock',
      value: (lowStockCount + outOfStockCount).toString(),
      change: lowStockCount + outOfStockCount > 0 ? (isRTL ? 'يحتاج اهتمام' : 'Needs attention') : (isRTL ? 'كل شيء جيد' : 'All good'),
      icon: AlertTriangle,
      positive: lowStockCount + outOfStockCount === 0
    }
  ];

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64 = reader.result as string;
        setImagePreview(base64);
        setNewProduct(prev => ({ ...prev, image_url: base64 }));
      };
      reader.readAsDataURL(file);
    }
  };

  const clearImagePreview = () => {
    setImagePreview(null);
    setNewProduct(prev => ({ ...prev, image_url: '' }));
  };

  const categories = ['all', ...getCategories().filter(c => c !== 'All')];

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (product.category || '').toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleAddProduct = async () => {
    if (!newProduct.name || !newProduct.price) {
      return;
    }

    setIsSubmitting(true);
    const result = await addProduct({
      name: newProduct.name,
      price: parseFloat(newProduct.price) || 0,
      stock: parseInt(newProduct.stock) || 0,
      category: newProduct.category || undefined,
      description: newProduct.description || undefined,
      image_url: newProduct.image_url || undefined,
    });

    if (result) {
      setNewProduct({ name: '', price: '', stock: '', category: '', description: '', image_url: '' });
      setImagePreview(null);
      setIsDialogOpen(false);
    }
    setIsSubmitting(false);
  };

  const handleViewProduct = (product: Product) => {
    setSelectedProduct(product);
    setViewProductDialogOpen(true);
  };

  const handleEditProduct = (product: Product) => {
    setEditingProduct({ ...product });
    setEditProductDialogOpen(true);
  };

  const handleSaveEdit = async () => {
    if (!editingProduct) return;
    
    setIsSubmitting(true);
    await updateProduct(editingProduct.id, {
      name: editingProduct.name,
      price: editingProduct.price,
      stock: editingProduct.stock,
      category: editingProduct.category || undefined,
      description: editingProduct.description || undefined,
      image_url: editingProduct.image_url || undefined,
    });
    
    setEditProductDialogOpen(false);
    setEditingProduct(null);
    setIsSubmitting(false);
  };

  const handleDeleteProduct = async (productId: string, productName: string) => {
    await deleteProduct(productId);
  };

  const handleFilter = () => {
    setFilterOpen(!filterOpen);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'In Stock': 
      case 'متوفر': return 'bg-success/10 text-success';
      case 'Low Stock': 
      case 'مخزون منخفض': return 'bg-warning/10 text-warning';
      case 'Out of Stock': 
      case 'نفد المخزون': return 'bg-destructive/10 text-destructive';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const getLocalizedStatus = (status: string) => {
    if (!isRTL) return status;
    switch (status) {
      case 'In Stock': return 'متوفر';
      case 'Low Stock': return 'مخزون منخفض';
      case 'Out of Stock': return 'نفد المخزون';
      default: return status;
    }
  };

  if (loading) {
    return (
      <SidebarProvider>
        <div className="min-h-screen flex w-full bg-background">
          <AppSidebar />
          <div className="flex-1">
            <DashboardHeader />
            <main className="p-6 flex items-center justify-center min-h-[400px]">
              <Loader2 className="w-8 h-8 animate-spin text-primary" />
            </main>
          </div>
        </div>
      </SidebarProvider>
    );
  }

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-background">
        <AppSidebar />
        <div className="flex-1">
          <DashboardHeader />
          
          <main className="p-6">
            {/* Header */}
            <div className={`flex justify-between items-center mb-8 ${isRTL ? 'flex-row-reverse' : ''}`}>
              <div className={isRTL ? 'text-end' : 'text-start'}>
                <h1 className="text-2xl font-bold text-foreground mb-2">{isRTL ? 'المنتجات' : 'Products'}</h1>
                <p className="text-muted-foreground">{isRTL ? 'إدارة مخزون منتجاتك' : 'Manage your product inventory'}</p>
              </div>
              
              <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                <DialogTrigger asChild>
                  <Button size="sm" className="bg-accent hover:bg-accent/90 text-primary font-medium">
                    <Plus className={`w-4 h-4 ${isRTL ? 'ms-2' : 'me-2'}`} />
                    {isRTL ? 'إضافة منتج' : 'Add Product'}
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl">
                  <DialogHeader>
                    <DialogTitle>{isRTL ? 'إضافة منتج جديد' : 'Add New Product'}</DialogTitle>
                  </DialogHeader>
                  <div className="grid gap-4 py-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="productName">{isRTL ? 'اسم المنتج *' : 'Product Name *'}</Label>
                        <Input 
                          id="productName" 
                          placeholder={isRTL ? 'أدخل اسم المنتج' : 'Enter product name'} 
                          value={newProduct.name}
                          onChange={(e) => setNewProduct({...newProduct, name: e.target.value})}
                        />
                      </div>
                      <div>
                        <Label htmlFor="category">{isRTL ? 'الفئة' : 'Category'}</Label>
                        <select 
                          id="category" 
                          className="w-full p-2 border border-border rounded-lg bg-background"
                          value={newProduct.category}
                          onChange={(e) => setNewProduct({...newProduct, category: e.target.value})}
                        >
                          <option value="">{isRTL ? 'اختر الفئة' : 'Select category'}</option>
                          <option value="Fruits">{isRTL ? 'فواكه' : 'Fruits'}</option>
                          <option value="Vegetables">{isRTL ? 'خضروات' : 'Vegetables'}</option>
                          <option value="Grains">{isRTL ? 'حبوب' : 'Grains'}</option>
                          <option value="Food">{isRTL ? 'طعام' : 'Food'}</option>
                          <option value="Clothing">{isRTL ? 'ملابس' : 'Clothing'}</option>
                          <option value="Electronics">{isRTL ? 'إلكترونيات' : 'Electronics'}</option>
                          <option value="Home">{isRTL ? 'منزل' : 'Home'}</option>
                          <option value="Accessories">{isRTL ? 'إكسسوارات' : 'Accessories'}</option>
                        </select>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="price">{isRTL ? 'السعر (ج.م) *' : 'Price (EGP) *'}</Label>
                        <Input 
                          id="price" 
                          type="number" 
                          placeholder="0.00" 
                          value={newProduct.price}
                          onChange={(e) => setNewProduct({...newProduct, price: e.target.value})}
                        />
                      </div>
                      <div>
                        <Label htmlFor="stock">{isRTL ? 'كمية المخزون' : 'Stock Quantity'}</Label>
                        <Input 
                          id="stock" 
                          type="number" 
                          placeholder="0" 
                          value={newProduct.stock}
                          onChange={(e) => setNewProduct({...newProduct, stock: e.target.value})}
                        />
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="description">{isRTL ? 'الوصف' : 'Description'}</Label>
                      <Textarea 
                        id="description" 
                        placeholder={isRTL ? 'وصف المنتج' : 'Product description'} 
                        value={newProduct.description}
                        onChange={(e) => setNewProduct({...newProduct, description: e.target.value})}
                      />
                    </div>
                    <div>
                      <Label>{isRTL ? 'صورة المنتج' : 'Product Image'}</Label>
                      {imagePreview ? (
                        <div className="relative w-32 h-32 border border-border rounded-lg overflow-hidden">
                          <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                          <button
                            type="button"
                            onClick={clearImagePreview}
                            className={`absolute top-1 ${isRTL ? 'left-1' : 'right-1'} bg-destructive text-destructive-foreground rounded-full p-1 hover:opacity-80`}
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      ) : (
                        <label className="border-2 border-dashed border-border rounded-lg p-8 text-center cursor-pointer hover:border-primary/50 transition-colors block">
                          <input
                            type="file"
                            accept="image/*"
                            onChange={handleImageUpload}
                            className="hidden"
                          />
                          <Upload className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                          <p className="text-sm text-muted-foreground">
                            {isRTL ? 'انقر لرفع صورة' : 'Click to upload an image'}
                          </p>
                        </label>
                      )}
                    </div>
                  </div>
                  <div className={`flex gap-2 ${isRTL ? 'justify-start' : 'justify-end'}`}>
                    <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                      {isRTL ? 'إلغاء' : 'Cancel'}
                    </Button>
                    <Button 
                      onClick={handleAddProduct} 
                      className="bg-accent hover:bg-accent/90 text-primary font-medium"
                      disabled={isSubmitting}
                    >
                      {isSubmitting && <Loader2 className={`w-4 h-4 ${isRTL ? 'ms-2' : 'me-2'} animate-spin`} />}
                      {isRTL ? 'إضافة المنتج' : 'Add Product'}
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
            </div>

            {/* Stats */}
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              {stats.map((stat, index) => (
                <Card key={index}>
                  <CardContent className="p-6">
                    <div className={`flex items-center justify-between ${isRTL ? 'flex-row-reverse' : ''}`}>
                      <div className="w-12 h-12 bg-accent/15 rounded-lg flex items-center justify-center border border-accent/30">
                        <stat.icon className="w-6 h-6 text-accent" />
                      </div>
                      <div className={`flex-1 ${isRTL ? 'text-start me-4' : 'text-start ms-4'}`}>
                        <p className="text-muted-foreground text-sm mb-1">{stat.label}</p>
                        <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                        {stat.change && (
                          <p className={`text-sm ${stat.positive ? 'text-success' : 'text-warning'}`}>
                            {stat.change}
                          </p>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Filters and Controls */}
            <Card className="mb-6">
              <CardHeader className="pb-4">
                <div className={`flex flex-col lg:flex-row gap-4 justify-between ${isRTL ? 'lg:flex-row-reverse' : ''}`}>
                  <div className={`flex gap-4 flex-1 ${isRTL ? 'flex-row-reverse' : ''}`}>
                    <div className="relative flex-1 max-w-sm">
                      <Search className={`absolute ${isRTL ? 'right-3' : 'left-3'} top-1/2 transform -translate-y-1/2 text-muted-foreground`} size={16} />
                      <Input
                        placeholder={isRTL ? 'بحث عن منتجات...' : 'Search products...'}
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className={isRTL ? 'pr-10' : 'pl-10'}
                      />
                    </div>
                    <Button variant="outline" size="sm" onClick={handleFilter}>
                      <Filter size={16} className={isRTL ? 'ms-2' : 'me-2'} />
                      {isRTL ? 'تصفية' : 'Filter'}
                    </Button>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <div className="flex bg-muted rounded-lg p-1">
                      <Button
                        variant={viewMode === 'table' ? 'default' : 'ghost'}
                        size="sm"
                        onClick={() => setViewMode('table')}
                        className="h-8 px-3"
                      >
                        <List size={16} />
                      </Button>
                      <Button
                        variant={viewMode === 'grid' ? 'default' : 'ghost'}
                        size="sm"
                        onClick={() => setViewMode('grid')}
                        className="h-8 px-3"
                      >
                        <Grid3X3 size={16} />
                      </Button>
                    </div>
                  </div>
                </div>
                {filterOpen && (
                  <div className={`flex gap-2 flex-wrap mt-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
                    {categories.map((cat) => (
                      <Button
                        key={cat}
                        variant={selectedCategory === cat ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => setSelectedCategory(cat)}
                      >
                        {cat === 'all' ? (isRTL ? 'جميع الفئات' : 'All Categories') : cat}
                      </Button>
                    ))}
                  </div>
                )}
              </CardHeader>
            </Card>

            {/* Products Display */}
            <Card>
              <CardContent className="p-0">
                {viewMode === 'table' ? (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead className={isRTL ? 'text-end' : 'text-start'}>{isRTL ? 'المنتج' : 'Product'}</TableHead>
                        <TableHead className={isRTL ? 'text-end' : 'text-start'}>{isRTL ? 'الفئة' : 'Category'}</TableHead>
                        <TableHead className={isRTL ? 'text-end' : 'text-start'}>{isRTL ? 'السعر' : 'Price'}</TableHead>
                        <TableHead className={isRTL ? 'text-end' : 'text-start'}>{isRTL ? 'المخزون' : 'Stock'}</TableHead>
                        <TableHead className={isRTL ? 'text-end' : 'text-start'}>{isRTL ? 'المبيعات' : 'Sales'}</TableHead>
                        <TableHead className={isRTL ? 'text-end' : 'text-start'}>{isRTL ? 'المشاهدات' : 'Views'}</TableHead>
                        <TableHead className={isRTL ? 'text-end' : 'text-start'}>{isRTL ? 'نسبة التحويل' : 'Conversion'}</TableHead>
                        <TableHead className={isRTL ? 'text-end' : 'text-start'}>{isRTL ? 'الحالة' : 'Status'}</TableHead>
                        <TableHead className={isRTL ? 'text-start' : 'text-end'}>{isRTL ? 'الإجراءات' : 'Actions'}</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredProducts.map((product) => {
                        const status = getProductStatus(product.stock);
                        return (
                          <TableRow key={product.id}>
                            <TableCell>
                              <div className={`flex items-center gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
                                <div className="w-10 h-10 bg-muted rounded-lg flex items-center justify-center overflow-hidden">
                                  {product.image_url ? (
                                    <img src={product.image_url} alt={product.name} className="w-full h-full object-cover" />
                                  ) : (
                                    <Package size={16} className="text-muted-foreground" />
                                  )}
                                </div>
                                <div className={isRTL ? 'text-end' : 'text-start'}>
                                  <p className="font-medium text-foreground">{product.name}</p>
                                  <p className="text-sm text-muted-foreground line-clamp-1">
                                    {product.description || (isRTL ? 'بدون وصف' : 'No description')}
                                  </p>
                                </div>
                              </div>
                            </TableCell>
                            <TableCell className={isRTL ? 'text-end' : 'text-start'}>{product.category || (isRTL ? 'غير مصنف' : 'Uncategorized')}</TableCell>
                            <TableCell className={`font-medium ${isRTL ? 'text-end' : 'text-start'}`}>{isRTL ? `${product.price.toFixed(2)} ج.م` : `EGP ${product.price.toFixed(2)}`}</TableCell>
                            <TableCell className={isRTL ? 'text-end' : 'text-start'}>{product.stock}</TableCell>
                            <TableCell className={isRTL ? 'text-end' : 'text-start'}>
                              <span className="font-medium text-foreground">{product.sales_count || 0}</span>
                            </TableCell>
                            <TableCell className={isRTL ? 'text-end' : 'text-start'}>
                              <span className="text-muted-foreground">{product.views_count || 0}</span>
                            </TableCell>
                            <TableCell className={isRTL ? 'text-end' : 'text-start'}>
                              <Badge variant="outline" className="font-medium">
                                {product.views_count > 0 
                                  ? `${((product.sales_count / product.views_count) * 100).toFixed(1)}%`
                                  : '0%'}
                              </Badge>
                            </TableCell>
                            <TableCell className={isRTL ? 'text-end' : 'text-start'}>
                              <Badge className={`${getStatusColor(status)} border-0`}>
                                {getLocalizedStatus(status)}
                              </Badge>
                            </TableCell>
                            <TableCell className={isRTL ? 'text-start' : 'text-end'}>
                              <div className={`flex gap-1 ${isRTL ? 'justify-start' : 'justify-end'}`}>
                                <Button variant="ghost" size="sm" onClick={() => handleViewProduct(product)}>
                                  <Eye size={16} />
                                </Button>
                                <Button variant="ghost" size="sm" onClick={() => handleEditProduct(product)}>
                                  <Edit size={16} />
                                </Button>
                                <Button 
                                  variant="ghost" 
                                  size="sm" 
                                  className="text-destructive hover:text-destructive" 
                                  onClick={() => handleDeleteProduct(product.id, product.name)}
                                >
                                  <Trash2 size={16} />
                                </Button>
                              </div>
                            </TableCell>
                          </TableRow>
                        );
                      })}
                    </TableBody>
                  </Table>
                ) : (
                  <div className="p-6">
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                      {filteredProducts.map((product) => {
                        const status = getProductStatus(product.stock);
                        return (
                          <Card key={product.id} className="overflow-hidden">
                            <div className="aspect-square bg-muted flex items-center justify-center relative overflow-hidden">
                              {product.image_url ? (
                                <img src={product.image_url} alt={product.name} className="w-full h-full object-cover" />
                              ) : (
                                <Package size={32} className="text-muted-foreground" />
                              )}
                              <Badge className={`absolute top-2 right-2 ${getStatusColor(status)} border-0`}>
                                {status}
                              </Badge>
                            </div>
                            <CardContent className="p-4">
                              <h3 className="font-semibold text-foreground mb-1 line-clamp-1">
                                {product.name}
                              </h3>
                              <p className="text-sm text-muted-foreground mb-2 line-clamp-2">
                                {product.description || 'No description'}
                              </p>
                              <div className="flex justify-between items-center mb-3">
                                <span className="text-lg font-bold text-foreground">
                                  EGP {product.price.toFixed(2)}
                                </span>
                                <span className="text-sm text-muted-foreground">
                                  Stock: {product.stock}
                                </span>
                              </div>
                              <div className="flex gap-1">
                                <Button variant="outline" size="sm" className="flex-1" onClick={() => handleEditProduct(product)}>
                                  <Edit size={14} className="mr-1" />
                                  Edit
                                </Button>
                                <Button variant="ghost" size="sm" onClick={() => handleViewProduct(product)}>
                                  <Eye size={14} />
                                </Button>
                                <Button 
                                  variant="ghost" 
                                  size="sm" 
                                  className="text-destructive hover:text-destructive" 
                                  onClick={() => handleDeleteProduct(product.id, product.name)}
                                >
                                  <Trash2 size={14} />
                                </Button>
                              </div>
                            </CardContent>
                          </Card>
                        );
                      })}
                    </div>
                  </div>
                )}

                {filteredProducts.length === 0 && (
                  <div className="text-center py-12">
                    <Package className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-foreground mb-2">No products found</h3>
                    <p className="text-muted-foreground mb-4">
                      {searchQuery ? 'Try adjusting your search' : 'Start by adding your first product'}
                    </p>
                    <Button 
                      onClick={() => setIsDialogOpen(true)}
                      className="bg-gradient-secondary hover:opacity-90"
                    >
                      <Plus className="w-4 h-4 mr-2" />
                      Add Product
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </main>
        </div>
      </div>

      {/* View Product Dialog */}
      <Dialog open={viewProductDialogOpen} onOpenChange={setViewProductDialogOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Product Details</DialogTitle>
          </DialogHeader>
          {selectedProduct && (
            <div className="space-y-4">
              <div className="aspect-video bg-muted rounded-lg flex items-center justify-center overflow-hidden">
                {selectedProduct.image_url ? (
                  <img src={selectedProduct.image_url} alt={selectedProduct.name} className="w-full h-full object-cover" />
                ) : (
                  <Package size={48} className="text-muted-foreground" />
                )}
              </div>
              <div>
                <h3 className="text-xl font-semibold text-foreground">{selectedProduct.name}</h3>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Price</p>
                  <p className="font-semibold text-foreground">EGP {selectedProduct.price.toFixed(2)}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Stock</p>
                  <p className="font-semibold text-foreground">{selectedProduct.stock} units</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Category</p>
                  <p className="font-semibold text-foreground">{selectedProduct.category || 'Uncategorized'}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Status</p>
                  <Badge className={`${getStatusColor(getProductStatus(selectedProduct.stock))} border-0`}>
                    {getProductStatus(selectedProduct.stock)}
                  </Badge>
                </div>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Description</p>
                <p className="text-foreground">{selectedProduct.description || 'No description available'}</p>
              </div>
              <div className="flex gap-2 pt-4">
                <Button 
                  className="flex-1" 
                  onClick={() => {
                    setViewProductDialogOpen(false);
                    handleEditProduct(selectedProduct);
                  }}
                >
                  <Edit size={16} className="mr-2" />
                  Edit Product
                </Button>
                <Button variant="outline" onClick={() => setViewProductDialogOpen(false)}>
                  Close
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Edit Product Dialog */}
      <Dialog open={editProductDialogOpen} onOpenChange={setEditProductDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Edit Product</DialogTitle>
          </DialogHeader>
          {editingProduct && (
            <div className="grid gap-4 py-4">
              {/* Image Upload */}
              <div>
                <Label>Product Image</Label>
                <div className="flex items-start gap-4 mt-2">
                  <div className="w-24 h-24 bg-muted rounded-lg flex items-center justify-center overflow-hidden relative">
                    {editingProduct.image_url ? (
                      <>
                        <img 
                          src={editingProduct.image_url} 
                          alt={editingProduct.name}
                          className="w-full h-full object-cover"
                        />
                        <button
                          type="button"
                          onClick={() => setEditingProduct({...editingProduct, image_url: null})}
                          className="absolute top-1 right-1 w-5 h-5 bg-destructive/90 rounded-full flex items-center justify-center hover:bg-destructive"
                        >
                          <X className="w-3 h-3 text-destructive-foreground" />
                        </button>
                      </>
                    ) : (
                      <Package size={32} className="text-muted-foreground" />
                    )}
                  </div>
                  <div className="flex-1">
                    <label 
                      htmlFor="editImage" 
                      className="flex flex-col items-center justify-center w-full h-24 border-2 border-dashed border-border rounded-lg cursor-pointer hover:bg-muted/50 transition-colors"
                    >
                      <ImagePlus className="w-6 h-6 text-muted-foreground mb-1" />
                      <span className="text-sm text-muted-foreground">Click to upload image</span>
                      <span className="text-xs text-muted-foreground">PNG, JPG up to 5MB</span>
                    </label>
                    <input 
                      id="editImage" 
                      type="file" 
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          if (file.size > 5 * 1024 * 1024) {
                            return;
                          }
                          const reader = new FileReader();
                          reader.onloadend = () => {
                            setEditingProduct({...editingProduct, image_url: reader.result as string});
                          };
                          reader.readAsDataURL(file);
                        }
                      }}
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="editName">Product Name</Label>
                  <Input 
                    id="editName" 
                    value={editingProduct.name}
                    onChange={(e) => setEditingProduct({...editingProduct, name: e.target.value})}
                  />
                </div>
                <div>
                  <Label htmlFor="editCategory">Category</Label>
                  <select 
                    id="editCategory" 
                    className="w-full p-2 border border-border rounded-lg bg-background"
                    value={editingProduct.category || ''}
                    onChange={(e) => setEditingProduct({...editingProduct, category: e.target.value})}
                  >
                    <option value="">Select category</option>
                    <option value="Fruits">Fruits</option>
                    <option value="Vegetables">Vegetables</option>
                    <option value="Grains">Grains</option>
                    <option value="Food">Food</option>
                    <option value="Clothing">Clothing</option>
                    <option value="Electronics">Electronics</option>
                    <option value="Home">Home</option>
                    <option value="Accessories">Accessories</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="editPrice">Price (EGP)</Label>
                  <Input 
                    id="editPrice" 
                    type="number" 
                    value={editingProduct.price}
                    onChange={(e) => setEditingProduct({...editingProduct, price: parseFloat(e.target.value) || 0})}
                  />
                </div>
                <div>
                  <Label htmlFor="editStock">Stock Quantity</Label>
                  <Input 
                    id="editStock" 
                    type="number" 
                    value={editingProduct.stock}
                    onChange={(e) => setEditingProduct({...editingProduct, stock: parseInt(e.target.value) || 0})}
                  />
                </div>
              </div>
              <div>
                <Label htmlFor="editDescription">Description</Label>
                <Textarea 
                  id="editDescription" 
                  value={editingProduct.description || ''}
                  onChange={(e) => setEditingProduct({...editingProduct, description: e.target.value})}
                />
              </div>
              <div className="flex gap-2 justify-end pt-4">
                <Button variant="outline" onClick={() => setEditProductDialogOpen(false)}>
                  Cancel
                </Button>
                <Button 
                  onClick={handleSaveEdit} 
                  className="bg-gradient-secondary hover:opacity-90"
                  disabled={isSubmitting}
                >
                  {isSubmitting && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                  Save Changes
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </SidebarProvider>
  );
};

export default Products;
