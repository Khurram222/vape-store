'use client';

import { useState } from 'react';

const MOCK_PRODUCTS = {
  liquids: [
    { id: 1, name: 'Juice Head Salts - Menthol Tobacco', price: '$13.99', originalPrice: '$19.99', rating: '4.8', img: 'https://images.unsplash.com/photo-1555664424-778a1e5e1b48?q=80&w=300&auto=format&fit=crop' },
    { id: 2, name: 'Four Seasons E-Liquid - Menthol', price: '$14.99', originalPrice: '$21.00', rating: '4.9', img: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?q=80&w=300&auto=format&fit=crop' },
    { id: 3, name: 'Pod Monster - Lychee Strawberry', price: '$12.50', originalPrice: '$17.99', rating: '4.7', img: 'https://images.unsplash.com/photo-1527018601619-a508a2be00cd?q=80&w=300&auto=format&fit=crop' },
    { id: 4, name: 'Naked 100 - Lava Flow', price: '$15.99', originalPrice: '$22.99', rating: '5.0', img: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?q=80&w=300&auto=format&fit=crop' },
  ],
  vapes: [
    { id: 1, name: 'Caliburn G3-Lite Pod System', price: '$19.99', originalPrice: '$29.99', rating: '4.9', img: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=300&auto=format&fit=crop' },
    { id: 2, name: 'Voopoo Argus G2 Kit', price: '$27.99', originalPrice: '$39.99', rating: '4.8', img: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=300&auto=format&fit=crop' },
    { id: 3, name: 'GeekVape Aegis Solo 3', price: '$45.00', originalPrice: '$59.99', rating: '5.0', img: 'https://images.unsplash.com/photo-1573148195900-7845dcb9b127?q=80&w=300&auto=format&fit=crop' },
    { id: 4, name: 'Vaporesso XROS 4 Mini', price: '$21.99', originalPrice: '$32.00', rating: '4.6', img: 'https://images.unsplash.com/photo-1511556532299-8f662fc26c06?q=80&w=300&auto=format&fit=crop' },
  ]
};

export default function PromoBanners() {
  const [activeCategory, setActiveCategory] = useState<'liquids' | 'vapes' | null>(null);

  return (
    <section className="max-w-7xl mx-auto px-3 sm:px-4 py-6 sm:py-8 font-montserrat">
      
      {/* 2-Column Banner Grid - Mobile pe 1 column */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 mb-6 sm:mb-10">
        
        {/* Banner 1: Premium E-Liquids */}
        <div className={`group relative overflow-hidden rounded-sm bg-gradient-to-r from-[#00ffcf] via-[#e2f3ec] to-[#cbece0] min-h-[160px] sm:min-h-[200px] md:min-h-[240px] flex items-center p-4 sm:p-6 md:p-10 border transition-all duration-300 ${activeCategory === 'liquids' ? 'border-[#A80F16] ring-1 ring-[#A80F16]' : 'border-gray-100'}`}>
          
          <div 
            className="absolute inset-0 bg-no-repeat bg-right-bottom "                                                              
            style={{ 
              backgroundImage: `url('/assets/e-liquid.avif')`,
              backgroundSize: 'cover',
            }}
          />

          <div className="w-3/4 sm:w-2/3 md:w-1/2 z-10 flex flex-col items-start relative">
            <h2 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-black text-black tracking-tight leading-tight uppercase mb-2 sm:mb-4 drop-shadow-sm bg-white">
              Premium <br className="hidden xs:block" />E-Liquids
            </h2>
            <button 
              onClick={() => setActiveCategory(activeCategory === 'liquids' ? null : 'liquids')}
              className={`text-[10px] sm:text-xs font-bold uppercase tracking-widest px-3 sm:px-4 md:px-5 py-2 sm:py-3 border transition-all duration-300 shadow-sm text-center ${
                activeCategory === 'liquids' 
                  ? 'bg-black text-white border-black' 
                  : 'bg-white text-black border-gray-200 hover:bg-black hover:text-white'
              }`}
            >
              {activeCategory === 'liquids' ? 'Hide Products' : 'Shop Now'}
            </button>
          </div>
        </div>

        {/* Banner 2: Best Vape of 2026 */}
        <div className={`group relative overflow-hidden min-h-[160px] sm:min-h-[200px] md:min-h-[240px] flex items-center p-4 sm:p-6 md:p-10 border transition-all duration-300 ${activeCategory === 'vapes' ? 'border-[#A80F16] ring-1 ring-[#A80F16]' : 'border-gray-100'}`}>
          
          <div 
            className="absolute inset-0 bg-no-repeat bg-right-bottom "
            style={{ 
              backgroundImage: `url('/assets/shop-now.avif')`,
              backgroundSize: 'cover',
            }}
          />

          <div className="w-3/4 sm:w-2/3 md:w-1/2 z-10 flex flex-col items-start relative">
            <h2 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-black text-black tracking-tight leading-tight uppercase mb-2 sm:mb-4 drop-shadow-sm bg-white">
              Best Vape <br className="hidden xs:block" />of 2026
            </h2>
            <button 
              onClick={() => setActiveCategory(activeCategory === 'vapes' ? null : 'vapes')}
              className={`text-[10px] sm:text-xs font-bold uppercase tracking-widest px-3 sm:px-4 md:px-5 py-2 sm:py-3 border transition-all duration-300 shadow-sm text-center ${
                activeCategory === 'vapes' 
                  ? 'bg-black text-white border-black' 
                  : 'bg-white text-black border-gray-200 hover:bg-black hover:text-white'
              }`}
            >
              {activeCategory === 'vapes' ? 'Hide Products' : 'Shop Now'}
            </button>
          </div>
        </div>
      </div>

      {/* Dynamic Products Dropdown - Responsive Grid */}
      {activeCategory && (
        <div className="border-t border-gray-200 pt-4 sm:pt-6 md:pt-8 transition-all duration-500">
          <div className="flex flex-col xs:flex-row justify-between items-start xs:items-center gap-2 mb-4 sm:mb-6">
            <h3 className="text-base sm:text-lg md:text-xl font-bold tracking-wider text-black uppercase">
              Trending {activeCategory === 'liquids' ? 'E-Liquids' : 'Vape Systems'}
            </h3>
            <span className="text-[10px] sm:text-xs font-medium text-gray-500 uppercase tracking-widest">
              4 Items Found
            </span>
          </div>

          {/* Product Grid - Mobile pe 2 columns */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
            {MOCK_PRODUCTS[activeCategory].map((product) => (
              <div 
                key={product.id} 
                className="group bg-white border border-gray-100 rounded-sm p-2 sm:p-3 flex flex-col justify-between hover:shadow-xl hover:border-gray-200 transition-all duration-300"
              >
                <div className="w-full h-32 xs:h-36 sm:h-40 md:h-48 overflow-hidden rounded-sm bg-gray-50 flex items-center justify-center relative mb-2 sm:mb-3">
                  <img 
                    src={product.img} 
                    alt={product.name}
                    className="h-full w-full object-cover group-hover:scale-105 transition-all duration-500"
                  />
                  <span className="absolute top-1 left-1 sm:top-2 sm:left-2 bg-[#A80F16] text-white text-[7px] sm:text-[9px] font-bold px-1 sm:px-1.5 py-0.5 uppercase tracking-wide">
                    Sale
                  </span>
                </div>

                <div className="flex flex-col flex-grow text-center sm:text-left">
                  <div className="flex items-center justify-center sm:justify-start gap-0.5 sm:gap-1 mb-0.5 sm:mb-1">
                    <span className="text-yellow-400 text-[10px] sm:text-xs">★</span>
                    <span className="text-[10px] sm:text-[11px] font-semibold text-gray-600">{product.rating}</span>
                  </div>
                  
                  <h4 className="text-[11px] xs:text-[12px] sm:text-[13px] font-semibold text-gray-800 line-clamp-2 min-h-[30px] sm:min-h-[38px] hover:text-[#A80F16] cursor-pointer transition-colors mb-1 sm:mb-2">
                    {product.name}
                  </h4>

                  <div className="flex items-center justify-center sm:justify-start gap-1 sm:gap-2 mt-auto">
                    <span className="text-[12px] sm:text-[14px] font-bold text-[#A80F16]">{product.price}</span>
                    <span className="text-[9px] sm:text-[11px] text-gray-400 line-through font-medium">{product.originalPrice}</span>
                  </div>
                </div>

                <button className="w-full mt-2 sm:mt-3 bg-black text-white text-[8px] sm:text-[10px] font-bold uppercase tracking-wider py-1.5 sm:py-2 opacity-0 group-hover:opacity-100 transition-all duration-300 hidden xs:block">
                  Add to Cart
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}