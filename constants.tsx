
import { Product } from './types';

export const MOCK_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Premium Leather Backpack',
    price: '$89.00',
    regularPrice: '$120.00',
    imageUrl: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=800&auto=format&fit=crop',
    link: 'https://example.com/product/backpack',
    description: 'A handcrafted leather backpack designed for daily commuters and travelers alike.'
  },
  {
    id: '2',
    name: 'Wireless Noise Cancelling Headphones',
    price: '$249.00',
    imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=800&auto=format&fit=crop',
    link: 'https://example.com/product/headphones',
    description: 'Experience pure sound with our latest noise-cancelling technology.'
  },
  {
    id: '3',
    name: 'Minimalist Wall Clock',
    price: '$45.00',
    imageUrl: 'https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?q=80&w=800&auto=format&fit=crop',
    link: 'https://example.com/product/clock',
    description: 'Sleek design meets functionality in this modern minimalist timepiece.'
  }
];

export const SOCIAL_PLATFORMS = [
  { 
    name: 'WhatsApp', 
    icon: 'fa-whatsapp', 
    color: 'bg-[#25D366]', 
    baseUrl: 'https://wa.me/?text=',
    type: 'direct'
  },
  { 
    name: 'Instagram', 
    icon: 'fa-instagram', 
    color: 'bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7]', 
    baseUrl: '',
    type: 'copy',
    description: 'Copy for Story Link'
  },
  { 
    name: 'Facebook', 
    icon: 'fa-facebook', 
    color: 'bg-[#1877F2]', 
    baseUrl: 'https://www.facebook.com/sharer/sharer.php?u=',
    type: 'direct'
  },
  { 
    name: 'Messenger', 
    icon: 'fa-facebook-messenger', 
    color: 'bg-[#00B2FF]', 
    baseUrl: 'https://www.facebook.com/dialog/send?link=',
    type: 'direct'
  }
];
