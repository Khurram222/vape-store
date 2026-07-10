'use client';

import { useRef } from 'react';
import { urlFor } from '../lib/sanity';

interface Product {
  _id: string;
  title: string;
  price: number;
  rating?: number;
  reviews?: number;
  image: any;
}

interface TrendingSectionProps {
  products: Product[];
}

export default function TrendingSection({ products }: TrendingSectionProps) {
  const sliderRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (sliderRef.current) {
      const { scrollLeft, clientWidth } = sliderRef.current;
      const scrollTo = direction === 'left' ? scrollLeft - clientWidth / 2 : scrollLeft + clientWidth / 2;
      sliderRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  if (!products || products.length === 0) return null;

  return (
    <section className="max-w-7xl mx-auto px-3 sm:px-4 py-8 sm:py-12 font-montserrat relative group">
      
      <div className="text-center mb-6 sm:mb-8">
        <h2 className="text-lg sm:text-xl md:text-2xl font-bold tracking-[0.15em] text-black uppercase">
          Trending
        </h2>
      </div>

      {/* Scroll Arrows - Desktop only, mobile pe hide */}
      <button 
        onClick={() => scroll('left')}
        className="absolute left-1 sm:left-2 top-[55%] -translate-y-1/2 z-20 w-8 h-8 sm:w-10 sm:h-10 bg-white border border-gray-200 rounded-full flex items-center justify-center text-gray-600 shadow-md hover:bg-gray-50 transition-all opacity-0 group-hover:opacity-100 hidden md:flex"
      >
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4 sm:w-5 sm:h-5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
        </svg>
      </button>

      {/* Slider Container - Touch friendly */}
      <div 
        ref={sliderRef}
        className="flex overflow-x-auto gap-3 sm:gap-4 md:gap-3 scroll-smooth no-scrollbar pb-3 sm:pb-4 select-none snap-x snap-mandatory"
        style={{ scrollbarWidth: 'none' }}
      >
        <style>{`
          .no-scrollbar::-webkit-scrollbar { display: none; }
        `}</style>

        {products.map((product) => (
          <div 
            key={product._id}
            className="flex-shrink-0 w-[calc(50%-6px)] xs:w-[calc(33.33%-8px)] sm:w-[calc(25%-12px)] lg:w-[calc(16.666%-10px)] flex flex-col items-center text-center group/card cursor-pointer snap-start"
          >
            <div className="w-full aspect-square flex items-center justify-center p-2 sm:p-3 bg-white transition-transform duration-300 group-hover/card:scale-105">
              <img 
                src={urlFor(product.image).url()} 
                alt={product.title}
                className="max-h-full max-w-full object-contain mix-blend-multiply"
                draggable="false"
              />
            </div>

            <h3 className="text-[11px] xs:text-[12px] sm:text-[13px] text-gray-800 font-medium line-clamp-2 min-h-[32px] sm:min-h-[36px] px-1 tracking-tight leading-snug hover:text-[#A80F16] transition-colors">
              {product.title}
            </h3>

            <p className="text-[12px] sm:text-[14px] font-bold text-black mt-1 sm:mt-1.5">
              ${product.price}
            </p>

            <div className="flex items-center justify-center gap-0.5 sm:gap-1 mt-1 sm:mt-2 flex-wrap">
              <div className="flex items-center gap-0.5 text-black text-[9px] sm:text-[11px]">
                {[...Array(5)].map((_, index) => (
                  <span 
                    key={index} 
                    className={index < (product.rating || 5) ? "text-black" : "text-gray-200"}
                  >
                    ★
                  </span>
                ))}
              </div>
              <span className="text-[9px] sm:text-[11px] text-gray-500 font-medium pl-0.5 sm:pl-1">
                {product.reviews || 0} Reviews
              </span>
            </div>
          </div>
        ))}
      </div>

      <button 
        onClick={() => scroll('right')}
        className="absolute right-1 sm:right-2 top-[55%] -translate-y-1/2 z-20 w-8 h-8 sm:w-10 sm:h-10 bg-white border border-gray-200 rounded-full flex items-center justify-center text-gray-600 shadow-md hover:bg-gray-50 transition-all opacity-0 group-hover:opacity-100 hidden md:flex"
      >
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4 sm:w-5 sm:h-5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
        </svg>
      </button>
    </section>
  );
}