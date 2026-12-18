export type FilterCategory =
  | 'all'
  | 'men'
  | 'women'
  | 'winter'
  | 'puffer'
  | 'suede'
  | 'casual'
  | 'new';

export type FeaturedTab = 'newest' | 'bestseller' | 'sale' | 'special';

export type CollectionViewMode = 'grid' | 'rack';

export type JacketSize = 'S' | 'M' | 'L' | 'XL';

export type PaymentStatus = 'Successful' | 'Pending' | 'Failed' | 'Cancelled';

export interface Product {
  id: string;
  brand: string;
  name: string;
  faName: string;
  price: number;
  originalPrice: number | null;
  colorName: string;
  colorHex: string;
  image: string;
  categories: Exclude<FilterCategory, 'all'>[];
  featured: FeaturedTab[];
  specs: string;
  desc: string;
}

export interface CartItem {
  id: string;
  name: string;
  faName: string;
  price: number;
  image: string;
  size: JacketSize;
  qty: number;
}

export interface OrderRecord {
  orderId: string;
  date: string;
  total: number;
  status: PaymentStatus;
  itemsCount: number;
}
