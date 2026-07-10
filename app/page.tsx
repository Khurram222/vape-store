import HeroBanner from './components/HeroBanner';
import PromoBanners from './components/PromoBanners';
import TrendingSection from './components/TrendingSection';
import { client, urlFor } from './lib/sanity';

async function getProducts() {
  try {
    const query = `*[_type == "product"]{
      _id,
      name,
      price,
      description,
      image,
      stock,
      slug,
      rating,
      reviews
    }`;
    return await client.fetch(query, {}, { timeout: 5000 });
  } catch (error) {
    console.error("Sanity Products Fetch Error:", error);
    return [];
  }
}

async function getHeroBanners() {
  try {
    const query = `*[_type == "heroBanner"]{
      _id,
      altText,
      "imageUrl": image.asset->url
    }`;
    return await client.fetch(query, {}, { timeout: 5000 });
  } catch (error) {
    console.error("Sanity Banners Fetch Error:", error);
    return [];
  }
}

async function getTrendingProducts() {
  try {
    const query = `*[_type == "trending"]{
      _id,
      title,
      subtitle,
      price,
      description,
      image,
      slug
    }`;
    return await client.fetch(query, {}, { timeout: 5000 });
  } catch (error) {
    console.error("Sanity Trending Fetch Error:", error);
    return [];
  }
}

export default async function Home() {
  const products = await getProducts();
  const heroBannersData = await getHeroBanners();
  const trendingProducts = await getTrendingProducts();

  return (
    <div className="w-full max-w-7xl mx-auto px-3 sm:px-4 py-4 sm:py-6">

      <HeroBanner banners={heroBannersData} />
      
      <PromoBanners />
      
      <TrendingSection products={trendingProducts} />

      {/* New Arrivals - Responsive Grid */}
      <section className="mt-6 sm:mt-8 md:mt-10">
  <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-800  pl-3 sm:pl-4 mb-4 sm:mb-6">
     New Arrivals
  </h2>
  
  {products?.length === 0 ? (
    <p className="text-gray-500 text-sm sm:text-base">No products yet. Add some in the admin panel or check connection.</p>
  ) : (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4 md:gap-5">
      {products?.map((product: any) => (
        // 🚀 UPAR WALE TRENDING CARD KA STRUCTURE (lekin variables neechy waly code ke)
        <div
          key={product._id}
          className="flex flex-col items-center text-center group/card cursor-pointer"
        >
          {/* Image - Square with hover zoom */}
          <div className="w-full aspect-square flex items-center justify-center p-2 sm:p-3 bg-white transition-transform duration-300 group-hover/card:scale-105">
            {product.image && (
              <img 
                src={urlFor(product.image).width(300).url()} 
                alt={product.name}
                className="max-h-full max-w-full object-contain mix-blend-multiply"
                draggable="false"
              />
            )}
          </div>

          {/* Title - Line clamp 2 */}
          <h3 className="text-[11px] xs:text-[12px] sm:text-[13px] text-gray-800 font-medium line-clamp-2 min-h-[32px] sm:min-h-[36px] px-1 tracking-tight leading-snug hover:text-[#A80F16] transition-colors">
            {product.name}
          </h3>

          {/* Price */}
          <p className="text-[12px] sm:text-[14px] font-bold text-black mt-1 sm:mt-1.5">
            ${product.price}
          </p>

          {/* Rating Stars + Reviews */}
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
  )}
</section>

    </div>
  );
}