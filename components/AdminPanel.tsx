
import React, { useRef, useState } from 'react';
import { Product } from '../types';

interface AdminPanelProps {
  products: Product[];
  selectedId: string;
  onUpdate: (product: Product) => void;
  onAdd: () => void;
  onDelete: (id: string) => void;
  onSelect: (product: Product) => void;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({ 
  products, 
  selectedId, 
  onUpdate, 
  onAdd, 
  onDelete,
  onSelect
}) => {
  const currentProduct = products.find(p => p.id === selectedId) || products[0];
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isUploading, setIsUploading] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    onUpdate({ ...currentProduct, [name]: value });
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = reader.result as string;
      onUpdate({ ...currentProduct, imageUrl: base64String });
      setIsUploading(false);
    };
    reader.readAsDataURL(file);
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="flex flex-col gap-6 animate-in slide-in-from-left duration-500">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-black text-slate-800 uppercase tracking-tighter flex items-center gap-2">
          <i className="fa-solid fa-tools text-indigo-500"></i>
          Inventory Admin
        </h3>
        <button 
          onClick={onAdd}
          className="bg-indigo-600 text-white w-10 h-10 rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-all"
          title="Add New Product"
        >
          <i className="fa-solid fa-plus"></i>
        </button>
      </div>

      <div className="grid grid-cols-1 gap-3 max-h-[250px] overflow-y-auto pr-2 custom-scrollbar">
        {products.map((p) => (
          <div 
            key={p.id}
            onClick={() => onSelect(p)}
            className={`flex items-center gap-3 p-3 rounded-2xl border transition-all cursor-pointer group ${
              selectedId === p.id 
              ? 'border-indigo-500 bg-indigo-50 ring-2 ring-indigo-500/10' 
              : 'border-slate-100 bg-white hover:border-slate-200'
            }`}
          >
            <img src={p.imageUrl} className="w-12 h-12 rounded-xl object-cover border border-slate-100" alt={p.name} />
            <div className="flex-1 min-w-0">
              <div className="font-bold text-slate-800 text-sm truncate">{p.name}</div>
              <div className="text-indigo-600 font-bold text-xs">{p.price}</div>
            </div>
            <button 
              onClick={(e) => { e.stopPropagation(); onDelete(p.id); }}
              className="opacity-0 group-hover:opacity-100 p-2 text-red-400 hover:text-red-600 transition-all"
            >
              <i className="fa-solid fa-trash-can text-sm"></i>
            </button>
          </div>
        ))}
      </div>

      <div className="bg-white p-6 rounded-[2.5rem] border border-slate-100 shadow-xl shadow-slate-200/50 space-y-5">
        <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center justify-between">
          <span>Edit Details</span>
          {isUploading && <span className="text-indigo-500 flex items-center gap-1"><i className="fa-solid fa-spinner fa-spin"></i> Uploading...</span>}
        </h4>
        
        <div className="space-y-4">
          {/* Image Upload Section */}
          <div className="flex flex-col items-center gap-3 p-4 bg-slate-50 rounded-3xl border-2 border-dashed border-slate-200">
            <div className="relative group">
              <img 
                src={currentProduct.imageUrl} 
                className="w-24 h-24 rounded-2xl object-cover shadow-md border-2 border-white"
                alt="Preview" 
              />
              <button 
                onClick={triggerFileInput}
                className="absolute inset-0 bg-black/40 rounded-2xl flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity text-white"
              >
                <i className="fa-solid fa-camera"></i>
              </button>
            </div>
            <input 
              type="file" 
              ref={fileInputRef} 
              className="hidden" 
              accept="image/*" 
              onChange={handleImageUpload}
            />
            <button 
              onClick={triggerFileInput}
              className="text-[10px] font-black text-indigo-600 uppercase tracking-widest hover:text-indigo-700"
            >
              Change Product Image
            </button>
          </div>

          <div>
            <label className="text-[10px] font-bold text-slate-400 uppercase mb-1 block">Title</label>
            <input 
              name="name"
              value={currentProduct.name}
              onChange={handleInputChange}
              placeholder="e.g. Trendy Summer Shoes"
              className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-2.5 text-sm font-bold focus:ring-2 ring-indigo-500/20 outline-none transition-all"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-[10px] font-bold text-slate-400 uppercase mb-1 block">Price</label>
              <input 
                name="price"
                value={currentProduct.price}
                onChange={handleInputChange}
                placeholder="$29.99"
                className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-2.5 text-sm font-bold focus:ring-2 ring-indigo-500/20 outline-none transition-all"
              />
            </div>
            <div>
              <label className="text-[10px] font-bold text-slate-400 uppercase mb-1 block">Regular</label>
              <input 
                name="regularPrice"
                value={currentProduct.regularPrice || ''}
                onChange={handleInputChange}
                placeholder="$49.99"
                className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-2.5 text-sm font-bold focus:ring-2 ring-indigo-500/20 outline-none transition-all"
              />
            </div>
          </div>

          <div>
            <label className="text-[10px] font-bold text-slate-400 uppercase mb-1 block">Store Link</label>
            <input 
              name="link"
              value={currentProduct.link}
              onChange={handleInputChange}
              className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-2.5 text-xs font-mono focus:ring-2 ring-indigo-500/20 outline-none transition-all"
            />
          </div>

          <div>
            <label className="text-[10px] font-bold text-slate-400 uppercase mb-1 block">Description (for AI)</label>
            <textarea 
              name="description"
              value={currentProduct.description}
              onChange={handleInputChange}
              rows={2}
              className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-2.5 text-xs font-medium focus:ring-2 ring-indigo-500/20 outline-none transition-all resize-none"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
