export type EyewearCategory = 'todos' | 'grau' | 'solar' | 'clipon' | 'esportivo' | 'infantil' | 'retro';

export interface EyewearProduct {
  id: string;
  name: string;
  category: 'grau' | 'solar' | 'clipon' | 'esportivo' | 'infantil' | 'retro';
  categoryLabel: string;
  material: string;
  shape: string;
  gender: 'Unissex' | 'Masculino' | 'Feminino' | 'Infantil';
  price: number;
  originalPrice?: number;
  rating: number;
  reviewsCount: number;
  image: string;
  secondaryImage?: string;
  badge?: string;
  description: string;
  dimensions: {
    lensWidth: number; // mm
    bridgeWidth: number; // mm
    templeLength: number; // mm
  };
  colorsAvailable: { name: string; hex: string }[];
  lensOptions: string[];
  shopeeUrl: string;
  mlUrl: string;
  whatsappText: string;
}

export interface LensColor {
  id: string;
  name: string;
  tintName: string;
  colorHex: string;
  gradientClass: string;
  transmission: string;
  bestFor: string;
  description: string;
  uvProtection: string;
  popularFor: string[];
  icon: string;
}

export interface RepairService {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  estimatedTime: string;
  priceRange: string;
  icon: string;
  highlight: string;
  included: string[];
}

export interface CustomerReview {
  id: string;
  name: string;
  city: string;
  rating: number;
  date: string;
  verifiedPlatform: 'Shopee' | 'Mercado Livre' | 'WhatsApp / Loja';
  comment: string;
  itemPurchased: string;
  avatar: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'compras' | 'lentes' | 'reparo' | 'envio';
}
