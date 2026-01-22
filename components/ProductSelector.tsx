
import React from 'react';
import { Product } from '../types';

interface ProductSelectorProps {
  products: Product[];
  onSelect: (product: Product) => void;
  selectedId: string;
}

export const ProductSelector: React.FC<ProductSelectorProps> = ({ products, onSelect, selectedId }) => {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-black text-slate-400 uppercase tracking-[0.2em] flex items-center gap-2">
          Select Product
        </h3>
        <span className="text-[10px] font-bold text-indigo-500">{products.length} Items</span>
      </div>
      <div className="grid grid-cols-1 gap-3 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
        {products.map((p) => (
          <button
            key={p.id}
            onClick={() => onSelect(p)}
            className={`flex items-center gap-4 p-4 rounded-3xl border transition-all text-left group ${
              selectedId === p.id 
              ? 'border-indigo-500 bg-indigo-50 ring-4 ring-indigo-500/5' 
              : 'border-slate-100 bg-white hover:border-slate-200'
            }`}
          >
            <div className="relative">
              <img src={p.imageUrl} className="w-16 h-16 rounded-2xl object-cover shadow-sm group-hover:scale-105 transition-transform" alt={p.name} />
              {selectedId === p.id && (
                <div className="absolute -top-1 -right-1 w-5 h-5 bg-indigo-600 text-white rounded-full flex items-center justify-center border-2 border-white">
                  <i className="fa-solid fa-check text-[8px]"></i>
                </div>
              )}
            </div>
            <div className="flex-1 min-w-0">
              <div className="font-bold text-slate-800 line-clamp-1">{p.name}</div>
              <div className="text-indigo-600 font-black flex items-center gap-2">
                {p.price}
                {p.regularPrice && <span className="text-[10px] line-through text-slate-300 font-medium">{p.regularPrice}</span>}
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};
