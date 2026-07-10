'use client';

import { useState, useEffect } from 'react';

interface Banner {
  _id: string;
  imageUrl: string; 
  altText: string;
  link?: string;
}

export default function HeroBanner({ banners }: { banners: Banner[] }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === banners.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? banners.length - 1 : prev - 1));
  };

  useEffect(() => {
    if (!banners || banners.length <= 1) return;
    const interval = setInterval(nextSlide, 5000);
    return () => clearInterval(interval);
  }, [currentIndex, banners]);

  if (!banners || banners.length === 0) return null;

  return (
    <div className="w-full relative select-none">
      
      {/* Top Promo Bar - Mobile Responsive */}
      <div className="bg-[#A80F16] text-white text-[10px] xs:text-xs sm:text-sm font-bold text-center py-2 px-3 sm:py-2.5 flex justify-between items-center cursor-pointer hover:bg-[#8a0c12] transition-colors">
        <span 
          className="text-base sm:text-lg md:text-xl font-light cursor-pointer select-none px-1" 
          onClick={(e) => { e.stopPropagation(); prevSlide(); }}
        >
          ‹
        </span>
        <span className="tracking-wider uppercase font-semibold leading-tight px-1">
          20% Off Vape Kits & Pod Systems
        </span>
        <span 
          className="text-base sm:text-lg md:text-xl font-light cursor-pointer select-none px-1" 
          onClick={(e) => { e.stopPropagation(); nextSlide(); }}
        >
          ›
        </span>
      </div>

      {/* Main Image Slider - Responsive Height */}
      <div className="relative w-full h-[180px] xs:h-[200px] sm:h-[300px] md:h-[420px] lg:h-[520px] overflow-hidden group bg-white">
        
        {/* Images - Fade Transition */}
        {banners.map((banner, index) => (
          <div 
            key={banner._id} 
            className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
              index === currentIndex 
                ? 'opacity-100 z-10' 
                : 'opacity-0 z-0 pointer-events-none'
            }`}
          >
            <img 
              src={banner.imageUrl} 
              alt={banner.altText} 
              className="w-full h-full" 
            />
          </div>
        ))}

        {/* Navigation Arrows - Mobile pe hamesha visible, desktop pe hover pe */}
        <button 
          onClick={prevSlide} 
          className="absolute left-1 sm:left-2 md:left-4 top-1/2 -translate-y-1/2 z-20 bg-white/70 hover:bg-white text-black w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 flex items-center justify-center rounded-full shadow-md transition-all duration-300 hover:scale-110"
          aria-label="Previous Slide"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
          </svg>
        </button>

        <button 
          onClick={nextSlide} 
          className="absolute right-1 sm:right-2 md:right-4 top-1/2 -translate-y-1/2 z-20 bg-white/70 hover:bg-white text-black w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 flex items-center justify-center rounded-full shadow-md transition-all duration-300 hover:scale-110"
          aria-label="Next Slide"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
          </svg>
        </button>

        {/* Dots - Mobile pe chhote, desktop pe normal */}
        <div className="absolute bottom-2 sm:bottom-3 md:bottom-5 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1.5 sm:gap-2">
          {banners.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`h-1.5 sm:h-2 rounded-full transition-all duration-500 ${
                index === currentIndex 
                  ? 'bg-black w-4 sm:w-6 md:w-7 shadow-sm' 
                  : 'bg-black/40 hover:bg-black/60 w-1.5 sm:w-2'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}