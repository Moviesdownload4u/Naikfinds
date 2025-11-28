import React, { useState, useMemo, useEffect } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { ProductCard } from './components/ProductCard';
import { PRODUCTS } from './constants';
import { Search } from 'lucide-react';
import { Product } from './types';

const App: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBloggerPosts = async () => {
      try {
        // Attempt to fetch from local origin. This works if deployed on Blogger.
        // If in development (localhost), this endpoint won't exist, so it will throw or 404.
        const response = await fetch('/feeds/posts/default?alt=json&max-results=500');
        if (!response.ok) throw new Error('Feed not found');
        
        const data = await response.json();
        const entries = data.feed.entry || [];

        const mappedProducts: Product[] = entries.map((entry: any) => {
          const content = entry.content ? entry.content.$t : (entry.summary ? entry.summary.$t : '');
          
          // Helper to parse HTML content
          const div = document.createElement('div');
          div.innerHTML = content;
          
          // 1. Extract Image (First <img> tag)
          let imgSrc = 'https://via.placeholder.com/400';
          const imgTag = div.querySelector('img');
          if (imgTag) {
            imgSrc = imgTag.src;
          } else if (entry.media$thumbnail) {
            imgSrc = entry.media$thumbnail.url.replace('s72-c', 's600'); 
          }

          // 2. Extract Link (First <a> tag)
          const aTag = div.querySelector('a');
          const productLink = aTag ? aTag.href : '#';
          
          // 3. Extract Title (Check for .product-name class first, fallback to Post Title)
          let title = entry.title.$t;
          const nameTag = div.querySelector('.product-name');
          if (nameTag && nameTag.textContent?.trim()) {
              title = nameTag.textContent.trim();
          }

          // 4. Extract Badge from Labels
          const categories = entry.category ? entry.category.map((c: any) => c.term) : [];
          let badge: 'Amazon' | 'Official Website' | 'Black Friday' | undefined = undefined;
          
          if (categories.some((c: string) => c.toLowerCase().includes('amazon'))) badge = 'Amazon';
          else if (categories.some((c: string) => c.toLowerCase().includes('official'))) badge = 'Official Website';
          else if (categories.some((c: string) => c.toLowerCase().includes('black friday'))) badge = 'Black Friday';

          return {
            id: entry.id.$t,
            title: title,
            image: imgSrc,
            link: productLink,
            badge: badge
          };
        });

        setProducts(mappedProducts);
      } catch (error) {
        console.warn("Could not fetch Blogger feed (expected in dev mode), using mock data.");
        setProducts(PRODUCTS);
      } finally {
        setLoading(false);
      }
    };

    fetchBloggerPosts();
  }, []);

  const filteredProducts = useMemo(() => {
    return products.filter(product => 
      product.title.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery, products]);

  return (
    <div className="min-h-screen bg-[#1a1b1f] text-white font-sans selection:bg-[#00aaff] selection:text-white pb-10">
      
      {/* Top Accent Bar */}
      <div className="h-1.5 w-full bg-[#00aaff] fixed top-0 z-50 shadow-[0_0_15px_rgba(0,170,255,0.5)]" />
      
      <div className="container mx-auto max-w-5xl px-4 sm:px-6 pt-6">
        
        {/* Header Section */}
        <Header />

        {/* Search Section */}
        <div className="mb-10 flex flex-col items-center w-full sticky top-4 z-40 bg-[#1a1b1f]/90 backdrop-blur-md py-4 rounded-3xl">
            <h2 className="text-2xl font-display mb-5 text-center tracking-wide font-medium text-white">
                All products in videos
            </h2>
            <div className="relative w-full max-w-xl group">
                <input 
                    type="text" 
                    placeholder="Search..." 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-6 pr-12 py-4 rounded-2xl bg-white text-gray-800 placeholder-gray-400 outline-none focus:ring-4 focus:ring-[#00aaff]/30 transition-shadow text-lg shadow-lg"
                />
                <div className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-[#00aaff] transition-colors">
                    <Search size={24} />
                </div>
            </div>
        </div>

        {/* Product Grid */}
        <main className="mb-16">
          {loading ? (
             <div className="flex justify-center py-20">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#00aaff]"></div>
             </div>
          ) : filteredProducts.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-gray-800/30 rounded-3xl border border-gray-700/50">
                <p className="text-gray-400 text-xl font-display">No products found matching "{searchQuery}"</p>
            </div>
          )}
        </main>

        {/* Footer */}
        <Footer />
        
      </div>
    </div>
  );
};

export default App;