
import React, { useState, useEffect, useCallback } from 'react';
import { Product, StoryConfig } from './types';
import { MOCK_PRODUCTS, SOCIAL_PLATFORMS } from './constants';
import { generateSocialCaption } from './services/geminiService';
import { StoryPreview } from './components/StoryPreview';
import { ProductSelector } from './components/ProductSelector';
import { AdminPanel } from './components/AdminPanel';

const App: React.FC = () => {
  const [products, setProducts] = useState<Product[]>(MOCK_PRODUCTS);
  const [selectedProduct, setSelectedProduct] = useState<Product>(MOCK_PRODUCTS[0]);
  const [isAdminMode, setIsAdminMode] = useState(false);
  const [caption, setCaption] = useState<string>('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [copyStatus, setCopyStatus] = useState<string | null>(null);
  const [storyConfig, setStoryConfig] = useState<StoryConfig>({
    background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
    textColor: '#ffffff',
    accentColor: '#3b82f6',
    showPrice: true,
  });

  const updateCaption = useCallback(async () => {
    setIsGenerating(true);
    const text = await generateSocialCaption(selectedProduct);
    setCaption(text);
    setIsGenerating(false);
  }, [selectedProduct]);

  useEffect(() => {
    updateCaption();
  }, [updateCaption]);

  const handleShare = (platform: typeof SOCIAL_PLATFORMS[0]) => {
    if (platform.type === 'copy') {
      navigator.clipboard.writeText(selectedProduct.link);
      setCopyStatus('Link Copied!');
      setTimeout(() => setCopyStatus(null), 2000);
      return;
    }

    const shareText = encodeURIComponent(`${caption}\n\nShop here: ${selectedProduct.link}`);
    window.open(`${platform.baseUrl}${shareText}`, '_blank');
  };

  const handleUpdateProduct = (updatedProduct: Product) => {
    const newProducts = products.map(p => p.id === updatedProduct.id ? updatedProduct : p);
    setProducts(newProducts);
    if (selectedProduct.id === updatedProduct.id) {
      setSelectedProduct(updatedProduct);
    }
  };

  const handleAddProduct = () => {
    const newId = Math.random().toString(36).substr(2, 9);
    const newProduct: Product = {
      id: newId,
      name: 'New Product',
      price: '$0.00',
      imageUrl: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=800&auto=format&fit=crop',
      link: 'https://example.com',
      description: 'New product description'
    };
    setProducts([...products, newProduct]);
    setSelectedProduct(newProduct);
  };

  const handleDeleteProduct = (id: string) => {
    if (products.length <= 1) return;
    const newProducts = products.filter(p => p.id !== id);
    setProducts(newProducts);
    if (selectedProduct.id === id) {
      setSelectedProduct(newProducts[0]);
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 pb-20 sm:pb-12">
      {/* Toast Notification */}
      {copyStatus && (
        <div className="fixed top-24 left-1/2 -translate-x-1/2 z-[100] bg-gray-900 text-white px-6 py-3 rounded-full shadow-2xl flex items-center gap-3 animate-bounce">
          <i className="fa-solid fa-circle-check text-green-400"></i>
          <span className="font-bold text-sm">{copyStatus}</span>
        </div>
      )}

      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-indigo-600 to-violet-700 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-indigo-200">
              <i className="fa-solid fa-shop text-xl"></i>
            </div>
            <div>
              <h1 className="text-xl font-black text-slate-800 tracking-tight">WooStory</h1>
              <p className="text-[10px] text-indigo-500 font-bold uppercase tracking-widest">Store Power-Up</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsAdminMode(!isAdminMode)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-2xl font-bold text-sm transition-all shadow-md active:scale-95 ${
                isAdminMode ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              <i className={`fa-solid ${isAdminMode ? 'fa-check-circle' : 'fa-cog'}`}></i>
              {isAdminMode ? 'Exit Admin' : 'Admin Panel'}
            </button>
            
            {!isAdminMode && (
              <button 
                onClick={updateCaption}
                disabled={isGenerating}
                className="hidden sm:flex items-center gap-2 bg-slate-900 text-white px-5 py-2.5 rounded-2xl font-bold text-sm hover:bg-slate-800 transition-all shadow-md active:scale-95 disabled:opacity-50"
              >
                <i className="fa-solid fa-wand-magic-sparkles text-indigo-400"></i>
                {isGenerating ? 'AI Magic...' : 'New Caption'}
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 mt-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Controls Column (Hidden in Admin Mode or swapped) */}
          <div className="lg:col-span-4 flex flex-col gap-6 order-2 lg:order-1">
            {isAdminMode ? (
              <AdminPanel 
                products={products} 
                onUpdate={handleUpdateProduct} 
                onAdd={handleAddProduct}
                onDelete={handleDeleteProduct}
                selectedId={selectedProduct.id}
                onSelect={setSelectedProduct}
              />
            ) : (
              <>
                <ProductSelector 
                  products={products}
                  selectedId={selectedProduct.id} 
                  onSelect={setSelectedProduct} 
                />

                {/* Platform Sharing */}
                <div className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-xl shadow-slate-200/50">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="font-bold text-slate-800 uppercase tracking-widest text-xs">Share Now</h3>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    {SOCIAL_PLATFORMS.map((platform) => (
                      <button
                        key={platform.name}
                        onClick={() => handleShare(platform)}
                        className={`${platform.color} group relative text-white h-24 rounded-2xl flex flex-col items-center justify-center gap-2 hover:scale-[1.02] transition-all shadow-lg overflow-hidden active:scale-95`}
                      >
                        <i className={`fa-brands ${platform.icon} text-3xl`}></i>
                        <span className="text-[10px] font-black uppercase tracking-widest">{platform.name}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Customization */}
                <div className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-xl shadow-slate-200/50">
                  <h3 className="font-bold text-slate-800 uppercase tracking-widest text-xs mb-6">Visuals</h3>
                  <div className="space-y-6">
                    <div>
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-3">Brand Accent</label>
                      <div className="flex flex-wrap gap-3">
                        {['#3b82f6', '#ec4899', '#10b981', '#f59e0b', '#8b5cf6', '#000000'].map(color => (
                          <button 
                            key={color}
                            onClick={() => setStoryConfig(prev => ({ ...prev, accentColor: color }))}
                            className={`w-10 h-10 rounded-full border-4 transition-all ${storyConfig.accentColor === color ? 'border-indigo-100 scale-110 shadow-lg' : 'border-transparent'}`}
                            style={{ backgroundColor: color }}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Story Preview Column */}
          <div className="lg:col-span-5 flex flex-col items-center order-1 lg:order-2">
            <div className="w-full max-w-[400px] sticky top-28">
              <div className="mb-6 flex items-center justify-between px-4">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></div>
                  <h2 className="text-sm font-black text-slate-400 uppercase tracking-[0.2em]">Live Preview</h2>
                </div>
              </div>
              <StoryPreview 
                product={selectedProduct} 
                config={storyConfig} 
                caption={caption} 
              />
            </div>
          </div>

          {/* AI Output Column */}
          <div className="lg:col-span-3 flex flex-col gap-6 order-3">
             <div className="bg-gradient-to-br from-indigo-900 to-slate-900 p-8 rounded-[2.5rem] text-white shadow-2xl relative overflow-hidden group">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-8 h-8 bg-indigo-500 rounded-lg flex items-center justify-center">
                  <i className="fa-solid fa-brain text-xs"></i>
                </div>
                <h3 className="font-bold uppercase tracking-widest text-xs text-indigo-300">AI Copy</h3>
              </div>

              <div className="bg-white/5 backdrop-blur-xl rounded-3xl p-6 border border-white/10 min-h-[160px]">
                {isGenerating ? (
                   <div className="flex flex-col items-center justify-center h-24 gap-3">
                     <i className="fa-solid fa-circle-notch fa-spin text-3xl text-indigo-400"></i>
                     <span className="text-[10px] font-black tracking-widest uppercase text-indigo-200">Writing...</span>
                   </div>
                ) : (
                  <p className="text-sm font-medium leading-relaxed italic text-indigo-50">
                    "{caption}"
                  </p>
                )}
              </div>

              <div className="mt-6 flex flex-col gap-3">
                <button 
                  onClick={() => {
                    navigator.clipboard.writeText(caption);
                    setCopyStatus('Caption Copied!');
                    setTimeout(() => setCopyStatus(null), 2000);
                  }}
                  className="w-full bg-white text-indigo-900 py-3 rounded-2xl font-black text-[10px] tracking-widest uppercase hover:bg-indigo-50 transition-all shadow-lg"
                >
                  COPY TEXT
                </button>
                <button 
                  onClick={updateCaption}
                  className="w-full bg-indigo-500/20 text-indigo-100 py-3 rounded-2xl font-black text-[10px] tracking-widest uppercase border border-indigo-400/30 hover:bg-indigo-500/30 transition-all"
                >
                  RE-WRITE
                </button>
              </div>
            </div>

            <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-xl shadow-slate-200/50">
              <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-6">Product Stats</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-slate-500">Price</span>
                  <span className="font-bold text-indigo-600">{selectedProduct.price}</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-slate-500">ID</span>
                  <span className="font-mono text-[10px] uppercase text-slate-400">#{selectedProduct.id.slice(0, 6)}</span>
                </div>
              </div>
            </div>
          </div>
          
        </div>
      </main>
    </div>
  );
};

export default App;
