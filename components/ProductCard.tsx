import React from 'react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <a 
      href={product.link}
      className="group relative flex flex-col items-center bg-white rounded-[2rem] p-4 transition-all duration-300 hover:scale-[1.02] hover:shadow-xl active:scale-95 cursor-pointer no-underline h-full"
    >
      {/* Badge */}
      {product.badge && (
        <div className="absolute top-4 left-0 w-full flex justify-center z-10 px-2 pointer-events-none">
           <span 
            className={`
              px-3 py-1 text-[10px] font-bold text-white uppercase tracking-wider rounded-md shadow-md whitespace-nowrap
              ${product.badge === 'Amazon' ? 'bg-[#FF9900]' : ''}
              ${product.badge === 'Official Website' ? 'bg-red-500' : ''}
              ${product.badge === 'Black Friday' ? 'bg-red-600' : ''}
            `}
          >
            {product.badge === 'Black Friday' ? 'BLACK FRIDAY Code: JUSTICEBUYS' : product.badge}
          </span>
        </div>
      )}

      {/* Image Container */}
      <div className="w-full aspect-square mb-2 overflow-hidden rounded-xl flex items-center justify-center pt-4">
        <img 
          src={product.image} 
          alt={product.title}
          className="w-full h-full object-contain mix-blend-multiply group-hover:scale-110 transition-transform duration-500 ease-out"
          loading="lazy"
        />
      </div>

      {/* Title */}
      <div className="mt-auto w-full">
        <h3 className="text-gray-800 font-bold text-[11px] sm:text-xs text-center leading-tight font-sans px-1 pb-1">
          {product.title}
        </h3>
      </div>
    </a>
  );
};