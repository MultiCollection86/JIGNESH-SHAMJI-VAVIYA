
import React from 'react';
import { Product, StoryConfig } from '../types';

interface StoryPreviewProps {
  product: Product;
  config: StoryConfig;
  caption: string;
}

export const StoryPreview: React.FC<StoryPreviewProps> = ({ product, config, caption }) => {
  return (
    <div 
      id="story-capture-area"
      className="relative w-full aspect-[9/16] rounded-[2.5rem] overflow-hidden shadow-2xl flex flex-col border-[8px] border-white/10"
      style={{ background: config.background, color: config.textColor }}
    >
      {/* Dynamic Background */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center transition-all duration-700 scale-110"
        style={{ backgroundImage: `url(${product.imageUrl})`, filter: 'blur(30px) brightness(0.6)' }}
      />
      
      {/* Decorative Gradient Overlay */}
      <div className="absolute inset-0 z-0 bg-gradient-to-t from-black via-transparent to-black/30" />

      <div className="relative z-10 flex flex-col h-full p-6 sm:p-8">
        {/* Header Branding */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/30">
              <i className="fa-solid fa-shop text-[10px] text-white"></i>
            </div>
            <span className="text-[10px] font-bold tracking-widest uppercase opacity-80">Official Store</span>
          </div>
          <div className="text-[10px] font-bold opacity-50">#SHOPTHELOOK</div>
        </div>

        {/* Product Image Card - Floating Effect */}
        <div className="flex-1 flex items-center justify-center my-4">
          <div className="w-full relative group">
            <div className="absolute -inset-4 bg-white/10 blur-xl rounded-full opacity-50 group-hover:opacity-100 transition-opacity"></div>
            <div className="relative bg-white rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.3)] overflow-hidden transform transition-transform duration-500 hover:scale-[1.02]">
              <img 
                src={product.imageUrl} 
                alt={product.name} 
                className="w-full object-cover aspect-[4/5]"
              />
              {config.showPrice && (
                <div 
                  className="absolute bottom-4 right-4 px-4 py-2 rounded-2xl shadow-lg backdrop-blur-md font-black text-xl border border-white/20"
                  style={{ backgroundColor: config.accentColor + 'cc', color: '#fff' }}
                >
                  {product.price}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Caption & Info */}
        <div className="space-y-4 mb-6">
          <h2 className="text-3xl font-black leading-none uppercase tracking-tighter">
            {product.name}
          </h2>
          <div className="h-0.5 w-12 bg-white/40 rounded-full" />
          <p className="text-sm font-medium leading-relaxed opacity-90 line-clamp-3 bg-white/5 p-4 rounded-2xl border border-white/10 backdrop-blur-sm">
            {caption}
          </p>
        </div>

        {/* Instagram-style Link Sticker */}
        <div className="mt-auto flex flex-col items-center gap-4">
          <div 
            className="flex items-center gap-2 px-6 py-3 rounded-2xl font-bold shadow-xl transform rotate-[-1deg] animate-bounce-slow"
            style={{ backgroundColor: 'white', color: '#000' }}
          >
            <i className="fa-solid fa-link text-blue-500"></i>
            <span className="text-sm uppercase tracking-wide">Tap to Shop</span>
          </div>
          <p className="text-[10px] opacity-40 uppercase tracking-[0.2em] font-bold">
            {product.link.replace('https://', '')}
          </p>
        </div>
      </div>
    </div>
  );
};
