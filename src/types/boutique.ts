export type ShopCategory =
  | "Women's Clothing"
  | "Men's Clothing"
  | 'T-shirts'
  | 'Dresses'
  | 'Jeans and Trousers'
  | 'Shorts'
  | 'Hoodies'
  | "Children's Clothing"
  | 'Thrift Collections'
  | 'Wholesale Packages';

export type HomepageShowcaseTab = 'Featured' | 'New Arrivals' | 'Best Sellers';

export type PageView = 'home' | 'shop' | 'wholesale' | 'about' | 'gallery' | 'contact';

export interface Product {
  id: string;
  name: string;
  category: ShopCategory;
  highlight?: HomepageShowcaseTab;
  image: string;
  imagePosition?: string;
  priceDisplay: string;
  sizes: string[];
  description: string;
  availabilityNote: string;
  isWholesale?: boolean;
}

export interface WholesalePackage {
  id: string;
  title: string;
  audience: string;
  image: string;
  description: string;
  quantityInfo: string;
  quantityTiers: string[];
  priceDisplay: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  theme: 'Clothing Collections' | 'Packaging' | 'Customer Orders' | 'Store Activities';
  caption: string;
  image: string;
  imagePosition?: string;
}

export interface CartItem {
  cartKey: string;
  productId: string;
  name: string;
  category: ShopCategory;
  image: string;
  size: string;
  quantity: number;
  quotedUnitPrice: number | null;
}

export interface BusinessContact {
  businessName: string;
  brandName: string;
  location: string;
  whatsappPrimary: string;
  whatsappSecondary: string;
  whatsappPrimaryIntl: string;
  whatsappSecondaryIntl: string;
  instagramHandle: string;
  instagramUrl: string;
  telegramPhone: string;
  telegramPhoneUrl: string;
  telegramChannelLabel: string;
  telegramChannelUrl: string;
}
