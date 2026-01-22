
export interface Product {
  id: string;
  name: string;
  price: string;
  regularPrice?: string;
  imageUrl: string;
  link: string;
  description: string;
}

export interface StoryConfig {
  background: string;
  textColor: string;
  accentColor: string;
  showPrice: boolean;
}
